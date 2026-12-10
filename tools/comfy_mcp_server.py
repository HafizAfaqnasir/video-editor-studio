"""Local ComfyUI MCP server (stdio, Python standard library only).

Lets Claude drive the ComfyUI running at COMFY_URL (default http://127.0.0.1:8188):
status, models, node info, queue any API-format workflow, upload references,
and two ready-made FLUX.2 Klein 4B tools (text-to-image, reference edit / face lock).

Registered in F:\\video-editor\\.mcp.json as server "comfyui".
"""
import json
import os
import sys
import time
import uuid
import urllib.error
import urllib.parse
import urllib.request

COMFY_URL = os.environ.get("COMFY_URL", "http://127.0.0.1:8188").rstrip("/")
COMFY_ROOT = os.environ.get("COMFY_ROOT", r"F:\ComfyUI\ComfyUI (1)\ComfyUI")
DEFAULT_SAVE = os.environ.get("COMFY_SAVE_DIR", r"F:\video-editor\work\comfy")
UNET = os.environ.get("COMFY_UNET", "flux-2-klein-4b-fp8.safetensors")
CLIP = os.environ.get("COMFY_CLIP", "qwen_3_4b_fp8_mixed.safetensors")
VAE = os.environ.get("COMFY_VAE", "flux2-vae.safetensors")
CLIENT_ID = str(uuid.uuid4())


# ---------------------------------------------------------------- HTTP helpers
def _req(path, data=None, headers=None, method=None, timeout=60):
    req = urllib.request.Request(COMFY_URL + path, data=data, headers=headers or {}, method=method)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read()


def get_json(path, timeout=60):
    return json.loads(_req(path, timeout=timeout) or b"null")


def post_json(path, obj, timeout=60):
    body = json.dumps(obj).encode("utf-8")
    raw = _req(path, body, {"Content-Type": "application/json"}, "POST", timeout)
    return json.loads(raw) if raw else None


def upload_image(path, overwrite=True):
    name = os.path.basename(path)
    boundary = "----comfymcp" + uuid.uuid4().hex
    with open(path, "rb") as f:
        content = f.read()
    parts = []
    parts.append(f'--{boundary}\r\nContent-Disposition: form-data; name="image"; filename="{name}"\r\n'
                 f"Content-Type: application/octet-stream\r\n\r\n".encode() + content + b"\r\n")
    parts.append(f'--{boundary}\r\nContent-Disposition: form-data; name="overwrite"\r\n\r\n'
                 f'{"true" if overwrite else "false"}\r\n'.encode())
    body = b"".join(parts) + f"--{boundary}--\r\n".encode()
    raw = _req("/upload/image", body, {"Content-Type": f"multipart/form-data; boundary={boundary}"}, "POST", 120)
    res = json.loads(raw)
    return (res.get("subfolder") + "/" if res.get("subfolder") else "") + res["name"]


def queue(workflow):
    res = post_json("/prompt", {"prompt": workflow, "client_id": CLIENT_ID})
    return res["prompt_id"]


def wait_for(prompt_id, timeout):
    start = time.time()
    while time.time() - start < timeout:
        hist = get_json(f"/history/{prompt_id}")
        if hist and prompt_id in hist:
            return hist[prompt_id]
        time.sleep(2)
    return None


def collect_outputs(entry, save_to):
    files = []
    if save_to:
        os.makedirs(save_to, exist_ok=True)
    for node_id, out in (entry.get("outputs") or {}).items():
        for kind in ("images", "gifs", "videos", "audio"):
            for item in out.get(kind, []) or []:
                if item.get("type") != "output":
                    continue
                q = urllib.parse.urlencode({"filename": item["filename"], "subfolder": item.get("subfolder", ""),
                                            "type": item["type"]})
                rec = {"node": node_id, "filename": item["filename"], "subfolder": item.get("subfolder", "")}
                if save_to:
                    dest = os.path.join(save_to, item["filename"])
                    with open(dest, "wb") as f:
                        f.write(_req("/view?" + q, timeout=120))
                    rec["saved"] = dest
                files.append(rec)
    return files


def run_workflow(workflow, wait=True, timeout=1800, save_to=DEFAULT_SAVE):
    pid = queue(workflow)
    if not wait:
        return {"prompt_id": pid, "status": "queued"}
    t0 = time.time()
    entry = wait_for(pid, timeout)
    if entry is None:
        return {"prompt_id": pid, "status": "still running after timeout; check later with comfy_get_result"}
    status = entry.get("status", {})
    out = {"prompt_id": pid, "status": status.get("status_str"), "seconds": round(time.time() - t0, 1),
           "outputs": collect_outputs(entry, save_to)}
    if status.get("status_str") == "error":
        out["messages"] = status.get("messages")
    return out


# ------------------------------------------------------ FLUX.2 Klein graphs
def flux2_graph(prompt, width, height, seed, steps, refs=None, prefix="comfy_mcp", batch=1):
    g = {
        "1": {"class_type": "UNETLoader", "inputs": {"unet_name": UNET, "weight_dtype": "default"}},
        "2": {"class_type": "CLIPLoader", "inputs": {"clip_name": CLIP, "type": "flux2", "device": "default"}},
        "3": {"class_type": "VAELoader", "inputs": {"vae_name": VAE}},
        "4": {"class_type": "CLIPTextEncode", "inputs": {"text": prompt, "clip": ["2", 0]}},
        "5": {"class_type": "ConditioningZeroOut", "inputs": {"conditioning": ["4", 0]}},
        "6": {"class_type": "EmptyFlux2LatentImage", "inputs": {"width": width, "height": height, "batch_size": batch}},
        "7": {"class_type": "Flux2Scheduler", "inputs": {"steps": steps, "width": width, "height": height}},
        "9": {"class_type": "KSamplerSelect", "inputs": {"sampler_name": "euler"}},
        "10": {"class_type": "RandomNoise", "inputs": {"noise_seed": seed}},
    }
    pos, neg = ["4", 0], ["5", 0]
    for i, ref in enumerate(refs or []):
        b = 100 + i * 10
        g[str(b)] = {"class_type": "LoadImage", "inputs": {"image": ref}}
        g[str(b + 1)] = {"class_type": "ImageScaleToTotalPixels",
                         "inputs": {"image": [str(b), 0], "upscale_method": "nearest-exact",
                                    "megapixels": 1.0, "resolution_steps": 1}}
        g[str(b + 2)] = {"class_type": "VAEEncode", "inputs": {"pixels": [str(b + 1), 0], "vae": ["3", 0]}}
        g[str(b + 3)] = {"class_type": "ReferenceLatent", "inputs": {"conditioning": pos, "latent": [str(b + 2), 0]}}
        g[str(b + 4)] = {"class_type": "ReferenceLatent", "inputs": {"conditioning": neg, "latent": [str(b + 2), 0]}}
        pos, neg = [str(b + 3), 0], [str(b + 4), 0]
    g["8"] = {"class_type": "CFGGuider", "inputs": {"model": ["1", 0], "positive": pos, "negative": neg, "cfg": 1.0}}
    g["11"] = {"class_type": "SamplerCustomAdvanced",
               "inputs": {"noise": ["10", 0], "guider": ["8", 0], "sampler": ["9", 0],
                          "sigmas": ["7", 0], "latent_image": ["6", 0]}}
    g["12"] = {"class_type": "VAEDecode", "inputs": {"samples": ["11", 0], "vae": ["3", 0]}}
    g["13"] = {"class_type": "SaveImage", "inputs": {"images": ["12", 0], "filename_prefix": prefix}}
    return g


ZIMAGE_UNET = os.environ.get("COMFY_ZIMAGE_UNET", "z_image_turbo_int8_convrot.safetensors")
ZIMAGE_VAE = os.environ.get("COMFY_ZIMAGE_VAE", "ae.safetensors")


def zimage_graph(prompt, width, height, seed, steps, prefix="zimage_t2i", batch=1):
    """Z-Image Turbo (Tongyi/Alibaba): photoreal text-to-image, 8 steps, cfg 1, res_multistep."""
    return {
        "1": {"class_type": "UNETLoader", "inputs": {"unet_name": ZIMAGE_UNET, "weight_dtype": "default"}},
        "2": {"class_type": "CLIPLoader", "inputs": {"clip_name": CLIP, "type": "lumina2", "device": "default"}},
        "3": {"class_type": "VAELoader", "inputs": {"vae_name": ZIMAGE_VAE}},
        "4": {"class_type": "CLIPTextEncode", "inputs": {"text": prompt, "clip": ["2", 0]}},
        "5": {"class_type": "ConditioningZeroOut", "inputs": {"conditioning": ["4", 0]}},
        "6": {"class_type": "EmptySD3LatentImage", "inputs": {"width": width, "height": height, "batch_size": batch}},
        "7": {"class_type": "ModelSamplingAuraFlow", "inputs": {"model": ["1", 0], "shift": 3}},
        "8": {"class_type": "KSampler", "inputs": {"model": ["7", 0], "positive": ["4", 0], "negative": ["5", 0],
                                                   "latent_image": ["6", 0], "seed": seed, "steps": steps, "cfg": 1.0,
                                                   "sampler_name": "res_multistep", "scheduler": "simple", "denoise": 1.0}},
        "9": {"class_type": "VAEDecode", "inputs": {"samples": ["8", 0], "vae": ["3", 0]}},
        "10": {"class_type": "SaveImage", "inputs": {"images": ["9", 0], "filename_prefix": prefix}},
    }


def _ref_names(paths):
    names = []
    for p in paths or []:
        names.append(upload_image(p) if os.path.isfile(p) else p)  # local file -> upload; else already in ComfyUI input
    return names


# ---------------------------------------------------------------- tools
def t_status(_):
    stats = get_json("/system_stats")
    q = get_json("/queue")
    return {"comfy_url": COMFY_URL, "version": stats["system"]["comfyui_version"],
            "ram_free_gb": round(stats["system"]["ram_free"] / 1e9, 2),
            "devices": [d["name"] for d in stats.get("devices", [])],
            "queue_running": len(q.get("queue_running", [])), "queue_pending": len(q.get("queue_pending", []))}


def t_list_models(a):
    folder = a.get("folder")
    if not folder:
        return {"folders": get_json("/models")}
    return {"folder": folder, "models": get_json("/models/" + urllib.parse.quote(folder))}


def t_search_nodes(a):
    info = get_json("/object_info", timeout=120)
    q = (a.get("query") or "").lower()
    hits = [{"name": k, "display": v.get("display_name"), "category": v.get("category")}
            for k, v in info.items()
            if q in k.lower() or q in (v.get("display_name") or "").lower() or q in (v.get("category") or "").lower()]
    return {"count": len(hits), "nodes": hits[: int(a.get("limit", 60))]}


def t_node_info(a):
    return get_json("/object_info/" + urllib.parse.quote(a["node"]))


def t_run_workflow(a):
    wf = a.get("workflow")
    if isinstance(wf, str):
        with open(wf, "r", encoding="utf-8") as f:
            wf = json.load(f)
    if isinstance(wf, dict) and "nodes" in wf and "links" in wf:
        raise ValueError("This is a UI-format workflow. Pass the API format (File > Export (API)).")
    return run_workflow(wf, a.get("wait", True), a.get("timeout", 1800), a.get("save_to", DEFAULT_SAVE))


def t_generate(a):
    seed = a.get("seed", int(time.time()) % 10**9)
    w, h = a.get("width", 576), a.get("height", 1024)
    if a.get("model", "flux2_klein") == "z_image_turbo":
        g = zimage_graph(a["prompt"], w, h, seed, a.get("steps", 8), a.get("prefix", "zimage_t2i"), a.get("batch", 1))
    else:
        g = flux2_graph(a["prompt"], w, h, seed, a.get("steps", 4), None, a.get("prefix", "flux2_t2i"), a.get("batch", 1))
    return run_workflow(g, a.get("wait", True), a.get("timeout", 2400), a.get("save_to", DEFAULT_SAVE))


def t_remove_bg(a):
    img = _ref_names([a["image"]])[0]
    g = {
        "1": {"class_type": "LoadImage", "inputs": {"image": img}},
        "2": {"class_type": "LoadBackgroundRemovalModel", "inputs": {"bg_removal_name": "birefnet.safetensors"}},
        "3": {"class_type": "RemoveBackground", "inputs": {"bg_removal_model": ["2", 0], "image": ["1", 0]}},
        "4": {"class_type": "InvertMask", "inputs": {"mask": ["3", 0]}},
        "5": {"class_type": "JoinImageWithAlpha", "inputs": {"image": ["1", 0], "alpha": ["4", 0]}},
        "6": {"class_type": "SaveImage", "inputs": {"images": ["5", 0], "filename_prefix": a.get("prefix", "nobg")}},
    }
    return run_workflow(g, True, a.get("timeout", 900), a.get("save_to", DEFAULT_SAVE))


def t_upscale(a):
    img = _ref_names([a["image"]])[0]
    g = {
        "1": {"class_type": "LoadImage", "inputs": {"image": img}},
        "2": {"class_type": "UpscaleModelLoader", "inputs": {"model_name": "RealESRGAN_x4plus.safetensors"}},
        "3": {"class_type": "ImageUpscaleWithModel", "inputs": {"upscale_model": ["2", 0], "image": ["1", 0]}},
    }
    last = ["3", 0]
    if int(a.get("scale", 2)) == 2:
        g["4"] = {"class_type": "ImageScaleBy", "inputs": {"image": ["3", 0], "upscale_method": "lanczos", "scale_by": 0.5}}
        last = ["4", 0]
    g["5"] = {"class_type": "SaveImage", "inputs": {"images": last, "filename_prefix": a.get("prefix", "upscaled")}}
    return run_workflow(g, True, a.get("timeout", 1800), a.get("save_to", DEFAULT_SAVE))


def t_edit(a):
    refs = _ref_names(a["reference_images"])
    g = flux2_graph(a["prompt"], a.get("width", 576), a.get("height", 1024), a.get("seed", int(time.time()) % 10**9),
                    a.get("steps", 4), refs, a.get("prefix", "flux2_edit"), a.get("batch", 1))
    return run_workflow(g, a.get("wait", True), a.get("timeout", 2400), a.get("save_to", DEFAULT_SAVE))


def t_upload(a):
    return {"comfy_name": upload_image(a["path"], a.get("overwrite", True))}


def t_get_result(a):
    hist = get_json(f"/history/{a['prompt_id']}")
    if not hist or a["prompt_id"] not in hist:
        return {"prompt_id": a["prompt_id"], "status": "not finished (or unknown id)"}
    e = hist[a["prompt_id"]]
    return {"prompt_id": a["prompt_id"], "status": e.get("status", {}).get("status_str"),
            "outputs": collect_outputs(e, a.get("save_to", DEFAULT_SAVE))}


def t_interrupt(a):
    _req("/interrupt", b"", method="POST")
    if a.get("clear_queue"):
        post_json("/queue", {"clear": True})
    return {"interrupted": True, "queue_cleared": bool(a.get("clear_queue"))}


def t_saved_workflows(a):
    d = os.path.join(COMFY_ROOT, "user", "default", "workflows")
    if a.get("name"):
        with open(os.path.join(d, a["name"]), "r", encoding="utf-8") as f:
            return json.load(f)
    return {"dir": d, "workflows": sorted(f for f in os.listdir(d) if f.endswith(".json")) if os.path.isdir(d) else []}


S = lambda props, req=(): {"type": "object", "properties": props, "required": list(req)}
GEN_PROPS = {
    "prompt": {"type": "string"},
    "width": {"type": "integer", "description": "default 576 (fast CPU test); 768 for final 9:16"},
    "height": {"type": "integer", "description": "default 1024; 1344 for final 9:16"},
    "seed": {"type": "integer"}, "steps": {"type": "integer", "description": "default 4 (distilled)"},
    "batch": {"type": "integer"}, "prefix": {"type": "string", "description": "output filename prefix"},
    "wait": {"type": "boolean", "description": "wait for the result (default true)"},
    "timeout": {"type": "integer", "description": "seconds to wait"},
    "save_to": {"type": "string", "description": r"copy outputs here (default F:\video-editor\work\comfy)"},
}
TOOLS = {
    "comfy_status": (t_status, "ComfyUI version, free RAM, device and queue length.", S({})),
    "comfy_list_models": (t_list_models, "List model folders, or the files in one folder (checkpoints, diffusion_models, text_encoders, vae, loras...).",
                          S({"folder": {"type": "string"}})),
    "comfy_search_nodes": (t_search_nodes, "Search installed node types by name/category.",
                           S({"query": {"type": "string"}, "limit": {"type": "integer"}}, ["query"])),
    "comfy_node_info": (t_node_info, "Full input/output spec of one node type.", S({"node": {"type": "string"}}, ["node"])),
    "comfy_run_workflow": (t_run_workflow, "Queue an API-format workflow (object or path to a .json) and optionally wait for the outputs.",
                           S({"workflow": {"type": ["object", "string"]}, "wait": {"type": "boolean"},
                              "timeout": {"type": "integer"}, "save_to": {"type": "string"}}, ["workflow"])),
    "comfy_generate_image": (t_generate, "Local text-to-image. model 'flux2_klein' (default, 4 steps) or 'z_image_turbo' (most photoreal, 8 steps). CPU: several minutes per image.",
                             S(dict(GEN_PROPS, model={"type": "string", "enum": ["flux2_klein", "z_image_turbo"]}), ["prompt"])),
    "comfy_remove_background": (t_remove_bg, "Remove the background (BiRefNet, local) -> transparent PNG.",
                                S({"image": {"type": "string"}, "prefix": {"type": "string"}, "save_to": {"type": "string"}}, ["image"])),
    "comfy_upscale_image": (t_upscale, "Upscale an image with RealESRGAN x4plus (scale 2 or 4).",
                            S({"image": {"type": "string"}, "scale": {"type": "integer", "enum": [2, 4]},
                               "prefix": {"type": "string"}, "save_to": {"type": "string"}}, ["image"])),
    "comfy_edit_image": (t_edit, "FLUX.2 Klein reference edit / face lock. reference_images = local paths (uploaded automatically) or names already in ComfyUI input; refer to them as 'image 1', 'image 2' in the prompt.",
                         S(dict(GEN_PROPS, reference_images={"type": "array", "items": {"type": "string"}}),
                           ["prompt", "reference_images"])),
    "comfy_upload_image": (t_upload, "Upload a local image into ComfyUI's input folder.",
                           S({"path": {"type": "string"}, "overwrite": {"type": "boolean"}}, ["path"])),
    "comfy_get_result": (t_get_result, "Status and output files of a queued prompt_id (downloads them to save_to).",
                         S({"prompt_id": {"type": "string"}, "save_to": {"type": "string"}}, ["prompt_id"])),
    "comfy_interrupt": (t_interrupt, "Stop the running job; clear_queue=true also empties the queue.",
                        S({"clear_queue": {"type": "boolean"}})),
    "comfy_saved_workflows": (t_saved_workflows, "List workflows saved in the ComfyUI sidebar, or read one by name.",
                              S({"name": {"type": "string"}})),
}


# ---------------------------------------------------------------- MCP stdio loop
def send(msg):
    sys.stdout.write(json.dumps(msg, ensure_ascii=False) + "\n")
    sys.stdout.flush()


def handle(msg):
    method, mid, params = msg.get("method"), msg.get("id"), msg.get("params") or {}
    if mid is None:
        return  # notification
    if method == "initialize":
        result = {"protocolVersion": params.get("protocolVersion", "2025-06-18"),
                  "capabilities": {"tools": {}},
                  "serverInfo": {"name": "comfyui-local", "version": "1.0.0"}}
    elif method == "ping":
        result = {}
    elif method == "tools/list":
        result = {"tools": [{"name": n, "description": d, "inputSchema": s} for n, (_, d, s) in TOOLS.items()]}
    elif method == "tools/call":
        name = params.get("name")
        if name not in TOOLS:
            return send({"jsonrpc": "2.0", "id": mid, "error": {"code": -32602, "message": f"unknown tool {name}"}})
        try:
            out = TOOLS[name][0](params.get("arguments") or {})
            result = {"content": [{"type": "text", "text": json.dumps(out, indent=1, ensure_ascii=False)}]}
        except urllib.error.HTTPError as e:
            body = e.read().decode("utf-8", "replace")[:4000]
            result = {"content": [{"type": "text", "text": f"ComfyUI HTTP {e.code}: {body}"}], "isError": True}
        except urllib.error.URLError as e:
            result = {"content": [{"type": "text", "text": f"Cannot reach ComfyUI at {COMFY_URL} ({e.reason}). Is it running?"}],
                      "isError": True}
        except Exception as e:  # noqa: BLE001
            result = {"content": [{"type": "text", "text": f"{type(e).__name__}: {e}"}], "isError": True}
    else:
        return send({"jsonrpc": "2.0", "id": mid, "error": {"code": -32601, "message": f"method not found: {method}"}})
    send({"jsonrpc": "2.0", "id": mid, "result": result})


def main():
    sys.stdout.reconfigure(encoding="utf-8", newline="\n")
    for line in sys.stdin.buffer:
        line = line.strip()
        if not line:
            continue
        try:
            handle(json.loads(line.decode("utf-8-sig")))
        except Exception as e:  # noqa: BLE001
            sys.stderr.write(f"comfy-mcp error: {e}\n")


if __name__ == "__main__":
    main()
