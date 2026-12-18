# Instructions for the AI agent

The user wants a cinematic portfolio website. (If they only asked you to install this skill, follow
"If the user asks you to install this skill" in `README.md` instead.) You will copy the template in
`TOOL/template`, fill in their details, add their photo and video, run it, and help them put it live.

`TOOL` means the folder this file is in. On Windows use `python` and `copy`/`xcopy` where needed.
Never make up facts about the user: no invented jobs, dates, numbers, clients or skills.

## 1. Collect their details (one message)

If the user already attached a resume, LinkedIn text or an old portfolio, read it first and take
everything you can from it. Then ask, in one short message, only for what is still missing:

- Name, and 2 or 3 roles (for example "Full Stack Developer · UI/UX · Data Science").
- A 3-line headline for the hero (default: `I BUILD` / `DIGITAL` / `EXPERIENCES`; keep each line short).
- One or two sentences about them, and 2 or 3 short facts for the About section.
- 2 to 6 projects: title, one line on what it does, tech used, link, year, and an image if they have one.
- Skills, grouped (Languages, Frontend, Backend, Tools...).
- Experience or education: period, role, place, one line each.
- Contact: email (optional) and links (GitHub, LinkedIn, Instagram, YouTube...).
- A photo of themselves (optional but recommended) and a resume PDF (optional).
- A hero video (optional). If they don't have one, tell them about `TOOL/prompts/hero-video.md` in step 6.

If they say "just use what you have", continue with what you have. Leave out sections they have
nothing for: an empty `projects`, `skills` or `experience` list hides that section and its menu link.

## 2. Copy the template

Copy `TOOL/template` to a new folder in the user's current directory, named `<first-name>-portfolio`
(lowercase). Don't copy `node_modules`, `dist`, `.vercel` or `.env*` files if they exist.

## 3. Fill in the content

Everything on the page comes from `src/portfolio.json` in the new folder. Replace all of it with the
user's details (the example belongs to the template's author). Field notes:

- `brand`: short name for the top-left corner, like `ALEX.`
- `headline`: 2 or 3 short lines; the first is silver, the others gold.
- `tagline`: two short lines shown next to the signature (bottom right of the hero).
- `signature`: first name, shown in script.
- `media`: paths under `public/`, like `/photo.jpg`. Leave `""` (or remove the optional ones) if none.
  - `heroVideo`: the walk-in clip. It starts when the letterbox opens, plays once and holds its last frame.
    Set `heroVideoLoop: true` only if the clip loops seamlessly.
  - `heroPoster`: the clip's first frame, shown while it loads.
  - `heroImage`: a wide 16:9 still for the hero (for example the AI stage portrait), used when there is no video.
  - `photo`: a portrait for the About section. `resume`: a PDF.
  - With no video and no hero image, the hero draws a spotlight in code (with the photo in it, or their initial).
- Projects without an `image` get a gold film-poster card with their number, which looks intentional.

Then:
- Delete the template author's media from the new folder's `public/` (`hero.mp4`, `hero-poster.jpg`,
  `hero.jpg`, `photo.jpg`), and clear those `media` fields, before adding the user's own.
- Put the photo in `public/photo.jpg` (convert to JPG if needed, max 1600 px on the long side).
- Put the resume in `public/resume.pdf`.
- If they gave a wide AI stage portrait, save it as `public/hero.jpg` and also crop a 4:5 portrait of the
  person from it for `public/photo.jpg` if they have no other photo.
- If they gave a video (needs ffmpeg; if it's missing, copy the file as is and skip the poster):
  - Check for black bars baked into the clip: `ffmpeg -i <video> -vf cropdetect -f null - 2>&1 | grep crop=`.
    If there are bars, add `crop=<full width>:<height without bars>:0:<top bar>` to the filter below.
  - `ffmpeg -i <video> -an -vf "format=yuv420p" -c:v libx264 -crf 22 -preset slow -movflags +faststart public/hero.mp4`
    (add `scale=-2:1080,` before `format` if it's bigger than 1080p). Keep it under about 5 MB.
  - Poster: `ffmpeg -i public/hero.mp4 -frames:v 1 -q:v 3 public/hero-poster.jpg`
  - It fills the hero, centred on the right part of the frame, behind a dark fade on the left.
  - If the clip has a visible AI-tool watermark, tell the user to turn it off in the tool's own setting (Gemini
    and Flow have a Media Watermark setting) and export again, at 1080p if offered. A sharper source is also
    the only real fix for a blurry hero: the site shows the video full-screen.
- In `public/favicon.svg`, change the letter `B` to the user's first initial.
- Don't change the components unless the user asks for a design change. Colours and fonts are at the
  top of `src/styles.css`.

## 4. Build and run

```
cd <folder>
npm install
npm run build
```

Fix every error, then run `npm run dev` and give the user the local link. Check the page loads, the intro
plays, and every section shows their content. Without a video and photo, the hero shows a spotlight
with their initial; with a photo, the photo stands in the spotlight.

## 5. Put it live on Vercel

1. Make it a git repository and commit (`git init`, `git add .`, `git commit -m "My portfolio"`).
2. Ask the user if they want it on GitHub. If yes and the `gh` CLI is signed in, create a repository and push
   (`gh repo create <name> --public --source . --push`). Otherwise, tell them to create one on github.com and push.
3. Deploy: either `npx vercel --prod` in the folder (the user signs in to Vercel when it asks; you never type
   their password), or tell them to open vercel.com, "Add New → Project", import the GitHub repository and
   click Deploy. Vercel detects Vite by itself.
4. Give them the live link.

## 6. The hero video (the "cinematic" part)

If they have no hero video yet, show them `TOOL/prompts/hero-video.md`: they turn their photo into a
short spotlight clip with any image-to-video AI tool, send you the file, and you do step 3 for the video,
rebuild and redeploy. You can't generate the video yourself.

## 7. Tell the user

Keep it short: the local link, the live link (if deployed), where to edit content (`src/portfolio.json`),
and the hero-video tip if they don't have one yet.
