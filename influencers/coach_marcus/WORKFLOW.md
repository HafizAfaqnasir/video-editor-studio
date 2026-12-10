# Coach Marcus, 48: poora influencer workflow

Source: `Salman Khan_AI-Characters-Personas-and-Scripts.pdf` (character, voice, motion, 10 scripts),
ComfyUI Master Guide (local models), ai-influencer-director skill (phases + QC).
Character data: [character.json](character.json). Is file mein saare prompts, scenes aur scripts hain.

```
Phase 0  Bible (character.json)             ✔ ready
Phase 1  Master portrait   ComfyUI (local)  → QC → coach_marcus_master.png
Phase 2  Angle + body sheet ComfyUI (local)  → QC
Phase 3  10 scene images   ComfyUI (local)  → 3 scenes ka QC pass hona zaroori
Phase 4  Video + voice     HeyGen (PDF route), ya Flow / paid ComfyUI API nodes
Phase 5  Edit              hamari pipeline: captions, hook, music
Phase 6  Post              roz 1 video, AI label, koi medical claim nahi
```

## Models (local, free, CPU)
| Kaam | Model | Speed (andaza, CPU) |
|---|---|---|
| Master portrait | FLUX.2 Klein 4B (4 steps) ya Z-Image Turbo (8 steps, sab se zyada real) | ek image mein kai minute |
| Sheets + scenes (face lock) | FLUX.2 Klein 4B, reference edit ("image 1") | ek image mein kai minute |
| Background hatana | BiRefNet | 1 minute se kam |
| Upscale | RealESRGAN x4 | 1-3 minute |

## ComfyUI mein (haath se)
Sidebar → Workflows → **Influencer - Coach Marcus**:
- `01_master_portrait_flux2`, `01b_master_portrait_zimage`: Run dabayein. Seed (RandomNoise / KSampler) badal kar 4 takes banayein.
- `02_angle_sheet`, `03_body_sheet`, `04_scene_*`: LoadImage node mein approved master upload karein, phir Run.
- Pehla test 576x1024 par karein (jaldi banta hai). Final 768x1344 par.

## Claude se (command / MCP)
```powershell
cd F:\video-editor
.venv\Scripts\python.exe tools\comfy_influencer.py run coach_marcus master --n 4 --fast
.venv\Scripts\python.exe tools\comfy_influencer.py run coach_marcus master --model z_image_turbo --n 2 --fast
.venv\Scripts\python.exe tools\comfy_influencer.py run coach_marcus angles --master work\influencer_coach_marcus\master\<best>.png
.venv\Scripts\python.exe tools\comfy_influencer.py run coach_marcus body   --master <master.png>
.venv\Scripts\python.exe tools\comfy_influencer.py run coach_marcus scene home_gym --master <master.png>
.venv\Scripts\python.exe tools\comfy_influencer.py run coach_marcus scene all --master <master.png>
```
Outputs `work\influencer_coach_marcus\<phase>\` mein aate hain. Prompt badla ho to `build coach_marcus` dobara chalayein.

## QC (har phase ke baad)
- **Master:** dono aankhen sharp hon aur un mein light ki chamak ho. Skin mein pores nazar aayein (plastic jaisi na ho). Kanpatiyon par grey baal, stubble, aur left wrist par steel ki watch dikhe. Koi celebrity jaisa na lage. Koi text ya logo na ho.
- **Sheet:** chaaron panels mein ek hi chehra ho, profile mein grey temples dikhein, aur kapde ek jaise hon.
- **Scenes:** master ke saath rakh kar milayein: aankhon ka shape, naak, jaw, aur grey temples. Agar chehra badal jaye to seed badlein ya prompt mein "keep face identical to image 1" pehle likhein.

## Video + voice (Phase 4: PDF ka route = HeyGen)
1. HeyGen → Create Avatar → photo: `scene_home_gym` wali image (ya `character.json` ka `heygen_avatar` prompt).
2. Voice prompt (PDF): `bible.voice`. Motion prompt: `bible.motion`.
3. Har video mein ek script, aur script ke hisaab se scene (neeche table).
4. Credits kharch hote hain, is liye har render se pehle haan karein. Local video CPU par nahi chalta.

| # | Script | Scene image |
|---|---|---|
| 1 | Best shape at 48 | home_gym |
| 2 | Gut: one more plant | kitchen_water |
| 3 | Heart: walk after dinner | dinner_walk |
| 4 | Stamina: go slower | tennis_court |
| 5 | Strength: twice a week | lifting |
| 6 | The testosterone question | home_gym |
| 7 | Sleep is training | bedroom_sleep |
| 8 | What money taught me | office_calendar |
| 9 | Miss one, never two | running_shoes |
| 10 | Start where you are | street_start |

## Free voice: Kokoro (local, Apache-2.0)
HeyGen ki jagah free awaaz. Isse honth nahi hilte, is liye ise scene images, zoom motion aur captions wali reels ke liye use karein.
```powershell
$K="F:\video-editor\repos\contentskills\.tools\venv-voice\Scripts\python.exe"
& $K tools\kokoro_tts.py --samples coach_marcus --voices "am_michael;am_onyx;am_fenrir;am_eric;am_michael:0.6,am_onyx:0.4"
& $K tools\kokoro_tts.py --character coach_marcus --script 1
& $K tools\kokoro_tts.py --character coach_marcus --script all
```
- Samples `work\influencer_coach_marcus\voice\samples\` mein bante hain. Jo awaaz pasand aaye, use `character.json` ke `bible.kokoro_voice` mein likh dein.
- Speed 0.95 hai, taake awaaz calm aur steady lage. 20-35 second ke liye 0.9 se 1.05 ke beech rakhein.
- Phir `audio-polish` chalayein (loudnorm, limiter), aur music ko voice se lagbhag 10 dB neeche rakhein.

## Edit (Phase 5)
- Length 20-35 s. Pehli bold line hook hai, jo pehle 2 second mein screen par aaye.
- Word-pop captions (`graphics`), halka music, voice music se taqreeban 10 dB upar (`background-music`).
- 9:16 vertical reels ke liye `cs-make-video` ya hamari `edit-video` pipeline.
- End mein ek chhota action ho (jaise "Start tomorrow. Ten minutes."), sales pitch nahi.

## Posting rules (PDF + compliance)
- Bio aur har post par "AI-generated character" label.
- Koi medical diagnosis, treatment ya guaranteed result nahi. Testosterone, heart aur gut wali videos mein "talk to your doctor" zaroor ho.
- Sirf English. Har character ki roz 1 video.
- Product (30-day habit workbook) baad mein, jab audience ban jaye.
