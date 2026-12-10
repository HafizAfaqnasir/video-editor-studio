"""AI influencer workflows for ComfyUI (FLUX.2 Klein 4B + Z-Image Turbo, local CPU).

  build <slug>                     write API + UI workflows for influencers/<slug>/character.json
  run <slug> master [--model flux2_klein|z_image_turbo] [--n 4] [--fast]
  run <slug> angles|body --master <png>
  run <slug> scene <id|all> --master <png> [--ref2 <png>] [--fast]

Phases follow the ai-influencer-director skill: master portrait (Character DNA) -> QC ->
face-lock sheets -> scenes. Outputs: work/influencer_<slug>/<phase>/.
UI workflows appear in the ComfyUI sidebar under "Influencer - <name>".
"""
import argparse
import json
import os
import sys
import urllib.request

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import comfy_mcp_server as cm  # noqa: E402

ROOT = r"F:\video-editor"
UI_DIR = os.path.join(cm.COMFY_ROOT, "user", "default", "workflows")
WIDGET_TYPES = {"INT", "FLOAT", "STRING", "BOOLEAN", "COMBO"}


def load_char(slug):
    with open(os.path.join(ROOT, "influencers", slug, "character.json"), encoding="utf-8") as f:
        return json.load(f)


# ------------------------------------------------------------- graphs per phase
def master_graph(c, model="flux2_klein", fast=False, seed=None):
    s = c["settings"]
    w, h = (s["fast_portrait_w"], s["fast_portrait_h"]) if fast else (s["portrait_w"], s["portrait_h"])
    seed = s["seed_base"] if seed is None else seed
    prefix = f"{c['slug']}/master_{model}"
    if model == "z_image_turbo":
        return cm.zimage_graph(c["prompts"]["master_dna"], w, h, seed, 8, prefix)
    return cm.flux2_graph(c["prompts"]["master_dna"], w, h, seed, s["steps"], None, prefix)


def edit_graph(c, prompt, refs, w, h, prefix, seed=None):
    s = c["settings"]
    return cm.flux2_graph(prompt, w, h, s["seed_base"] if seed is None else seed, s["steps"], refs,
                          f"{c['slug']}/{prefix}")


def sheet_graph(c, kind, master_name):
    s = c["settings"]
    return edit_graph(c, c["prompts"]["angle_sheet" if kind == "angles" else "body_sheet"], [master_name],
                      s["sheet_w"], s["sheet_h"], kind)


def scene_graph(c, scene, master_name, ref2=None, fast=False):
    s = c["settings"]
    w, h = (s["fast_portrait_w"], s["fast_portrait_h"]) if fast else (s["portrait_w"], s["portrait_h"])
    refs = [master_name] + ([ref2] if ref2 else [])
    return edit_graph(c, scene["prompt"], refs, w, h, f"scene_{scene['id']}")


# ------------------------------------------------------------- API -> UI (litegraph) conversion
_INFO = {}


def node_info(cls):
    if cls not in _INFO:
        _INFO[cls] = cm.get_json("/object_info/" + cls)[cls]
    return _INFO[cls]


def _inputs_spec(info):
    out = []
    for group in ("required", "optional"):
        for name, spec in (info["input"].get(group) or {}).items():
            t = spec[0]
            opts = spec[1] if len(spec) > 1 and isinstance(spec[1], dict) else {}
            kind = "COMBO" if isinstance(t, list) else t
            out.append((name, kind, opts))
    return out


def api_to_ui(api, note=None):
    ids = sorted(api, key=int)
    # depth for layout
    depth = {}

    def d(i):
        if i not in depth:
            depth[i] = 0
            ups = [v[0] for v in api[i]["inputs"].values() if isinstance(v, list) and len(v) == 2 and isinstance(v[0], str)]
            depth[i] = 1 + max((d(u) for u in ups), default=-1)
        return depth[i]

    for i in ids:
        d(i)
    col_y = {}
    nodes, links, link_id = {}, [], 0
    for order, i in enumerate(sorted(ids, key=lambda x: (depth[x], int(x)))):
        n = api[i]
        info = node_info(n["class_type"])
        ins, wv = [], []
        for name, kind, opts in _inputs_spec(info):
            if kind in WIDGET_TYPES:
                if name in n["inputs"] and not isinstance(n["inputs"][name], list):
                    wv.append(n["inputs"][name])
                elif name in n["inputs"]:
                    pass  # widget converted to link: not used here
                else:
                    wv.append(opts.get("default"))
                if opts.get("control_after_generate"):
                    wv.append("fixed")
                if opts.get("image_upload"):
                    wv.append("image")
            else:
                ins.append({"name": name, "type": kind, "link": None})
        x = 40 + depth[i] * 360
        y = col_y.get(depth[i], 40)
        hgt = 60 + 26 * (len(ins) + len(wv)) + (140 if n["class_type"] in ("CLIPTextEncode", "SaveImage", "LoadImage") else 0)
        col_y[depth[i]] = y + hgt + 40
        nodes[i] = {"id": int(i), "type": n["class_type"], "pos": [x, y], "size": [320, hgt], "flags": {},
                    "order": order, "mode": 0, "inputs": ins,
                    "outputs": [{"name": nm, "type": t, "links": [], "slot_index": k}
                                for k, (t, nm) in enumerate(zip(info["output"], info["output_name"]))],
                    "properties": {"Node name for S&R": n["class_type"]}, "widgets_values": wv}
        if n["class_type"] == "CLIPTextEncode":
            nodes[i]["title"] = "PROMPT (edit me)"
        if n["class_type"] == "LoadImage":
            nodes[i]["title"] = "Reference image (load master here)"
    for i in ids:
        for name, v in api[i]["inputs"].items():
            if isinstance(v, list) and len(v) == 2 and isinstance(v[0], str):
                link_id += 1
                src, slot = v
                tgt_in = next(k for k, s in enumerate(nodes[i]["inputs"]) if s["name"] == name)
                t = nodes[i]["inputs"][tgt_in]["type"]
                nodes[i]["inputs"][tgt_in]["link"] = link_id
                nodes[src]["outputs"][slot]["links"].append(link_id)
                links.append([link_id, int(src), slot, int(i), tgt_in, t])
    node_list = list(nodes.values())
    if note:
        node_list.append({"id": 900, "type": "MarkdownNote", "pos": [40, -260], "size": [700, 220], "flags": {},
                          "order": len(node_list), "mode": 0, "inputs": [], "outputs": [],
                          "properties": {}, "widgets_values": [note], "title": "How to use"})
    return {"last_node_id": max(n["id"] for n in node_list), "last_link_id": link_id, "nodes": node_list,
            "links": links, "groups": [], "config": {}, "extra": {"ds": {"scale": 0.75, "offset": [0, 300]}},
            "version": 0.4}


# ------------------------------------------------------------- build
def build(slug):
    c = load_char(slug)
    name = c["bible"]["name"]
    api_dir = os.path.join(ROOT, "influencers", slug, "workflows")
    ui_dir = os.path.join(UI_DIR, f"Influencer - {name}")
    os.makedirs(api_dir, exist_ok=True)
    os.makedirs(ui_dir, exist_ok=True)
    master_png = f"{slug}_master.png"
    note_ref = (f"**Step 1:** put the approved master portrait in the LoadImage node "
                f"(upload `{master_png}`). Prompt refers to it as *image 1*. FLUX.2 Klein 4B, 4 steps, cfg 1. "
                "CPU: several minutes per image. Change the seed in RandomNoise for a new take.")
    jobs = [
        ("01_master_portrait_flux2", master_graph(c, "flux2_klein"),
         f"**Phase 1 - Character DNA ({name}).** Text-to-image, 768x1344. Run 4 seeds, pick the most real one, "
         "QC it (sharp eyes, pores, grey temples, watch visible, no celebrity look), save it as the master."),
        ("01b_master_portrait_zimage", master_graph(c, "z_image_turbo"),
         "**Phase 1 alt - Z-Image Turbo** (most photoreal, 8 steps). Same prompt; compare with the FLUX version."),
        ("02_angle_sheet", sheet_graph(c, "angles", master_png),
         "**Phase 2 - 4-angle face-lock sheet** (1344x768). " + note_ref),
        ("03_body_sheet", sheet_graph(c, "body", master_png), "**Phase 2 - body sheet** (1344x768). " + note_ref),
    ]
    for sc in c["scenes"]:
        jobs.append((f"04_scene_{sc['id']}", scene_graph(c, sc, master_png),
                     f"**Phase 3 - scene `{sc['id']}`.** " + note_ref +
                     " Optional: add a second LoadImage + ReferenceLatent pair for an outfit/product (image 2)."))
    for fname, api, note in jobs:
        with open(os.path.join(api_dir, fname + ".api.json"), "w", encoding="utf-8") as f:
            json.dump(api, f, indent=1, ensure_ascii=False)
        with open(os.path.join(ui_dir, fname + ".json"), "w", encoding="utf-8") as f:
            json.dump(api_to_ui(api, note), f, indent=1, ensure_ascii=False)
    print(f"{len(jobs)} workflows\n  API: {api_dir}\n  UI : {ui_dir}")


# ------------------------------------------------------------- run
def out_dir(slug, phase):
    return os.path.join(ROOT, "work", f"influencer_{slug}", phase)


def run(a):
    c = load_char(a.slug)
    phase = a.phase
    results = []
    if phase == "master":
        for k in range(a.n):
            g = master_graph(c, a.model, a.fast, c["settings"]["seed_base"] + k)
            print(f"master {a.model} seed {c['settings']['seed_base'] + k} ...", flush=True)
            results.append(cm.run_workflow(g, True, 3600, out_dir(a.slug, "master")))
            print(json.dumps(results[-1], indent=1), flush=True)
        return
    if not a.master:
        sys.exit("--master <png> is required for this phase")
    master = cm.upload_image(a.master)
    ref2 = cm.upload_image(a.ref2) if a.ref2 else None
    if phase in ("angles", "body"):
        graphs = [(phase, sheet_graph(c, phase, master))]
    else:
        want = None if a.target in (None, "all") else a.target.split(",")
        scenes = c["scenes"] if want is None else [s for w in want for s in c["scenes"] if s["id"] == w]
        if not scenes:
            sys.exit(f"unknown scene; choose from: {[s['id'] for s in c['scenes']]}")
        graphs = [(s["id"], scene_graph(c, s, master, ref2, a.fast)) for s in scenes]
    for label, g in graphs:
        print(f"{phase} {label} ...", flush=True)
        print(json.dumps(cm.run_workflow(g, True, 3600, out_dir(a.slug, phase)), indent=1), flush=True)


def main():
    p = argparse.ArgumentParser()
    sub = p.add_subparsers(dest="cmd", required=True)
    b = sub.add_parser("build")
    b.add_argument("slug")
    r = sub.add_parser("run")
    r.add_argument("slug")
    r.add_argument("phase", choices=["master", "angles", "body", "scene"])
    r.add_argument("target", nargs="?")
    r.add_argument("--model", default="flux2_klein", choices=["flux2_klein", "z_image_turbo"])
    r.add_argument("--n", type=int, default=4)
    r.add_argument("--fast", action="store_true", help="576x1024 instead of 768x1344")
    r.add_argument("--master")
    r.add_argument("--ref2")
    a = p.parse_args()
    if a.cmd == "build":
        build(a.slug)
    else:
        run(a)


if __name__ == "__main__":
    main()
