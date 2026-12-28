# Little Good Choices - The Mystery of the Missing Colours

An interactive digital comic for children (ages 7-12). Kids read through the story with
read-aloud audio and make choices at 8 interaction points based on moral values
(kindness, teamwork, nature care, empathy...). Good choices earn **value stars**;
wrong choices are never punished - the child can always try again.

## How to run

No build tools needed. Two options:

1. Just open `index.html` in any modern browser (Chrome/Edge recommended).
   Everything (images, 97 audio files) is local - the site works fully offline.
   The two display fonts (Baloo 2 / Caveat) come from Google Fonts when online;
   without internet the site falls back to Comic Sans MS automatically.
2. Or serve the folder and open it locally:
   `python -m http.server` in this folder, then browse to `http://localhost:8000`.

## What's inside

```
index.html          one-page app: cover, story, question, moral + finale screens
css/style.css       Figma-aligned styling (blue cover / green story / yellow question / pink moral)
js/data.js          all story content: 16 pages, 6 chapters, 8 interactions, audio map, value stars
js/audio.js         background-music crossfading, SFX, sequential voice-line playback
js/app.js           screens, state, choice logic, gentle retry, certificate + confetti
assets/img/PAGE     16 comic page images (1200x800)
assets/img/CHARACTER 19 character pose images (Mia, Leo, Pip, Lumi, Mayor, Owl)
assets/img/OTHER    prop images (crystals, feather)
assets/img/BACKGROUND 4 background images
assets/audio        BGM / SFX / voice lines, organised per plot + global UI controls
```

## Storyline map (16 pages, 6 chapters)

| Pages | Chapter | Interactions |
|---|---|---|
| 1-3   | 1 The Problem | - |
| 4-6   | 2 The Adventure Begins | Q1 help Pip (kindness), Q2 fix the bridge (teamwork) |
| 7-9   | 3 Discovering the Clues | Q3 spot 3 garden problems (nature care), Q4 who left the feather (careful thinking) |
| 10-11 | 4 Choose Your Adventure | Q5 pick a path (brave explorer), Q6 colour puzzle (perseverance) |
| 12-14 | 5 The Truth Revealed | Q7 what do the children do when they hear Lumi's story (empathy) |
| 15-16 | 6 The Happy Ending | Q8 final moral reflection (good heart - "all of the above") |

After each chapter, the pink "What did we learn?" screen shows that chapter's moral.
Finishing all 8 interactions awards the **Rainbowville Hero** certificate with 8 value stars.

## Design notes

- Wrong answers play a gentle "boing" + the narrator's "try again" voice line, the scene
  shows the sad outcome, and the options reopen after a short pause - no punishment.
- The 8 value stars are remembered between visits (browser localStorage), so a child
  can finish the story over several sessions.
- Keyboard: Arrow Left/Right moves back/forward on the story and question screens.
- Header controls: mute, auto read-aloud toggle, "My value stars" badge, "How to play".
