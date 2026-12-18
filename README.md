# Cinematic Portfolio

A film-style personal portfolio you can build with one prompt in Claude Code: a black stage, a gold spotlight,
a title-card intro that opens like a letterbox, your AI walk-in video, a cursor that works like a torch,
titles that rise letter by letter, a portrait that opens like a camera iris, a "now showing" ticker that
reacts to your scroll speed, film-strip project cards that stack like a deck, skills that roll like end credits,
a timeline drawn by a moving spark, and a contact headline your cursor lights up.

**Live example:** [balbir-portfolio-theta.vercel.app](https://balbir-portfolio-theta.vercel.app)

![Desktop preview](docs/preview-desktop.jpg)

Works on phones too. Put your own AI-made spotlight video behind your name for the full cinematic effect
(see [prompts/hero-video.md](prompts/hero-video.md)); without one, the site draws the spotlight in code.

## How to use

**Once:** open [Claude Code](https://claude.com/claude-code) and paste:

```
Install this skill: https://github.com/Yadavbalbir/cinematic-portfolio
```

**Then:** attach your resume (and a photo, if you like) and send:

```
Build my cinematic portfolio
```

Claude asks for anything it's missing (name, projects, links), builds the site, runs it on your computer,
and helps you put it live on Vercel. To change anything later, just ask, or edit `src/portfolio.json`.

**Without installing:** paste this instead:

```
Clone https://github.com/Yadavbalbir/cinematic-portfolio into .cinematic-portfolio and follow
.cinematic-portfolio/AGENTS.md to build my cinematic portfolio. My resume is attached.
```

## What's inside

| | |
|---|---|
| `template/` | The website: React, TypeScript, Vite, [Framer Motion](https://motion.dev) and [Lenis](https://lenis.darkroom.engineering) smooth scroll. No CSS framework. |
| `template/src/portfolio.json` | All the content. The example is the author's own portfolio. |
| `prompts/hero-video.md` | Prompts to turn your photo into the spotlight video. |
| `AGENTS.md` | The steps Claude follows. |

Run it by hand: `cd template && npm install && npm run dev`.

## If the user asks you to install this skill

(For the AI agent.) Clone this repository into the user's personal skills folder, then tell the user
it's installed and that they can now say "Build my cinematic portfolio":

- macOS / Linux: `git clone https://github.com/Yadavbalbir/cinematic-portfolio ~/.claude/skills/cinematic-portfolio`
- Windows: `git clone https://github.com/Yadavbalbir/cinematic-portfolio "%USERPROFILE%\.claude\skills\cinematic-portfolio"`

If the folder already exists, run `git pull` in it instead. Check that Node.js 20 or newer is installed
(`node -v`); if not, tell the user to install it from nodejs.org.

## Credits

Inspired by the cinematic portfolio trend. This is an original implementation, written from scratch.
MIT licensed: use it for your own portfolio, change anything.
