# Make your hero video (about 10 minutes)

The cinematic look comes from a short clip of you walking into a spotlight, playing behind your name.
Claude can't make this clip, but any image-to-video AI tool can (for example Kling, Veo, Runway or Higgsfield).
The site works without it: you get a code-made spotlight instead.

## Step 1: a studio portrait from your photo (optional, but it gives better video)

Use any AI image tool that keeps your face (upload one clear, front-facing photo), with this prompt:

```
Turn this photo into a cinematic studio portrait. Keep the same face, identity and skin tone.
Smart dark outfit. The person stands on a black stage under one warm overhead spotlight, with light haze
and floating dust in the beam. Place the person in the right third of the frame; the left two thirds stay dark.
Warm tungsten light, gold tones, 35mm film look, soft film grain. Wide 16:9 frame. No text, no logos.
```

## Step 2: turn it into a video

Upload the portrait (or your original photo) to an image-to-video tool and use:

```
Slow cinematic push-in. The person walks slowly forward out of darkness into a single warm overhead
spotlight on a black stage, then stops and looks at the camera with a slight confident smile.
Light haze and dust drift in the beam. The person stays in the right third of the frame; the left side stays dark.
Warm gold tones, shallow depth of field, 35mm film look, subtle grain. Smooth, steady camera. No text.
5 to 8 seconds, 16:9, 1080p.
```

Tips:
- Export at the highest resolution offered (1080p or more). The video fills the whole screen, so a 720p clip looks soft.
- In Gemini or Flow, turn off the visible watermark in settings (Media Watermark) before you generate or download.
- Generate 2 or 3 takes and keep the one where the face looks most like you.
- The site plays the clip once and holds the last frame, so end on a good pose (looking at the camera, smiling).
- Send the file to Claude: "Add this as my hero video". It trims any black bars, compresses it, puts it in `public/hero.mp4` and rebuilds.
- The still from step 1 is useful too: send it as your hero image (shown if the video can't play) and About photo.
