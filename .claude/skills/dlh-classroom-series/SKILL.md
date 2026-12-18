---
name: "dlh-classroom-series"
description: "DLH Virtual Classroom series (ages 5-13): fraction lessons Video 2 and Video 3, teacher and student characters, live-online-class format, curriculum mapping and storyboard rules. Use for any DLH classroom or lesson video."
---

# DLH Virtual Classroom Series

Read `dlh-client-brief` first. This series teaches one curriculum topic per 2-minute video for ages 5–13. The client loved the fractions storyboard ("beautiful… it fits the second part of what we want to do"). Work step by step with the user in Roman Urdu; prompts in English.

Full history lives in the claude.ai chat "Skill creator" (2–28 Oct 2026). Search it for exact prompts, sheets and storyboard files when needed.

---

## 1. Curriculum source

- Client file: **`DLH_2026_Detailed_Curriculum_Syllabus_For_Teachers.xlsx`**, sheet **`DETAILED_CLASS_SYLLABUS`**. Always pick the topic from this sheet, by grade, unit and weeks, and say which row you used in the message to the client (not on the storyboard pages).
- Done so far:
  - **Video 2:** Grade 3, Unit 5, "Fractions as Numbers". Title "What Is a Fraction?"
  - **Video 3:** Grade 3, Unit 6 (row 34, Weeks 21–24), "Fraction Equivalence/Comparison". Title "Which Fraction Is Bigger?"
- Pick next topics in a logical sequence (same grade, next unit), or as the client asks (for example, Grade 1–2 addition).

## 2. Video 2: "What Is a Fraction?" (done)

- **Format:** photorealistic teacher in an **empty** modern elementary classroom with a blank whiteboard. No students in frame.
- **Teacher:** friendly African-American woman in her early 30s, warm deep-brown skin, natural black curly hair in a neat low bun, gold studs, navy blazer, lavender blouse, lime-green lapel pin (brand colours). Named Ms. Ella in the storyboard doc. Check the chat for the final name, because later work calls the teacher Ms. Ada.
- **Locked refs:** R1 teacher sheet, R2 classroom plate B (teaching position, blank board), R3 classroom plate A (3/4 establishing), R4 props sheet, R5 DLH logo (edit only).
- **Built on** 24 scenes from 5 locked start frames (F1 wide, F2 medium at board, F3 MCU with right-side panel, F4 close-up, F5 pointing at board).
- **Lesson flow:** logo sting → hook ("Have you ever shared a pizza?") → whole pizza cut into 4 → 1/4 → denominator (bottom = how many equal parts) → numerator (top = how many we have) → number line 0, 1/4, 2/4, 3/4, 1 → practice (2/6) → teaser ("Which is bigger: 1/2 or 1/4?") → enrollment CTA.
- **Edit:** a 4K edit was done in Python: whiteboard tracked and fraction graphics composited behind the teacher's hand, face restoration (GFPGAN/CodeFormer) locked to the sheet, procedural sound mix, end card.
- **Promo:** a "Spot the AI" Facebook post in English and Roman Urdu.

## 3. Video 3: "Which Fraction Is Bigger?" (storyboard approved style)

- **Format:** a **live online class**, matching DLH's real Zoom classes. Teacher **Ms. Ada** teaches from her home studio; students **Zara, Tobi and Liam** join from their own homes (kitchen, dining table, living-room study corner, **never bedrooms**) on a laptop or tablet with pencil and paper. Each student has signature colours and home clothes; use their locked sheets from the chat.
- **Two kinds of shots:**
  1. **Screen shots:** a "DLH Live Class" gallery (teacher big, students in small tiles), raise-hand icon, screen-share graphics (pizzas, fraction strips).
  2. **Physical shots:** a student at home in front of the laptop, writing in a notebook, holding paper up to the camera.
- **Teaching hook:** a real misconception. Tobi says 1/4 is bigger "because 4 is bigger than 2". Ms. Ada turns it into the class's "aha": same pizza, more pieces, smaller pieces. Liam asks about 2/4 vs 1/2, which leads to equivalent fractions. Zara answers the final check (1/3 vs 1/6).
- **Storyboard (14 panels, about 2:05):** title → class gallery welcome → Ms. Ada with two paper pizzas → Tobi's wrong answer → class reacts → screen share 1/2 vs 1/4 → Liam "Ohhh!" → pencil writes 1/2 → everyone holds up 1/2 → fraction strips rule ("bigger bottom number, smaller piece") → Liam raises hand → 1/2 and 2/4 line up (equivalent) → Zara answers 1/3 → goodbye, tiles leave, CTA.
- Each home location has planted fraction details (pizza drawings on the fridge, a quarter-marked clock, fraction strips).

## 4. Rules that apply to every classroom video

- **AI never draws UI, text, numbers or answers.** Generate webcam views and laptop screens **empty**. The Zoom-style UI, fractions, number lines and paper answers are added in the edit, so they stay sharp and correct.
- **Characters are reused across the series:** the same teacher and the same three students. New wardrobe only when the setting changes. This builds a recognizable DLH world and saves credits.
- **Kids-policy safety:** no bedrooms; keep students in shared family spaces; use neutral, school-like actions.
- **Pedagogy:** one concept per video, built from a real misconception or question, with a student question driving the next step, a quick "show me" check, a teaser for the next topic, and the enrollment CTA.
- **Math check before delivery:** verify every number and statement against the grade standard.
- **Storyboards:** PNG pages, ultra-visual, minimal text, "For approval · rough visuals, not final frames". Put the curriculum row and reasoning in the message.
- **Length:** about 2:00 (2-minute pricing at $100). Earlier specs said 5 minutes; current agreement is 2 minutes.
- **Voices:** ElevenLabs (paid plan) with a fixed voice per character. Lip-sync on talking shots; music low under dialogue.
- **End card:** DLH logo, "Enrollment is now open!", website, phone, tagline. Small logo watermark in the top-left corner, same as the rhymes series.

## 5. Production workflow (per episode)

1. Pick the topic from the Excel syllabus and tell the user which row.
2. Script: 2 minutes, teacher, students, misconception, aha, check, teaser.
3. Storyboard PNG for the client, then wait for approval.
4. Reuse locked character and location sheets; make only new props or locations.
5. Start frames and clips (Ingredients or Frames in Google Flow), with QC as in `dlh-kids-rhymes-production` section 6.
6. Voices, then edit: UI and graphics in post, sound mix to -14 LUFS, end card.
7. Draft to the client, then 3–4 revision rounds.