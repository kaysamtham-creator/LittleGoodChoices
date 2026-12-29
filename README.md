# Little Good Choices: The Mystery of the Missing Colours

An interactive digital comic for children aged 7 to 12. Readers help Mia, Leo and their tiny forest friend Pip bring the colours back to Rainbowville, and learn about being a good person along the way.

**▶ Read it online: https://littlegoodchoices.onrender.com**


## The story

The story has 16 pages across six chapters:

1. The Problem
2. The Adventure Begins
3. Discovering the Clues
4. Interactive Exploration
5. The Truth Revealed
6. The Happy Ending

## Features

- **Choices that matter:** readers decide what the characters do, including which path to take. The cave and the garden each have their own scene, keepsake and ending line.
- **"What if...?" scenes:** a wrong choice shows what would happen, then the story goes back so readers can choose again.
- **Eight activities:** story questions, a "tap what is harming the garden" game and a colour pattern puzzle.
- **Eight value stars:** Kindness, Teamwork, Nature Care, Careful Thinking, Brave Explorer, Perseverance, Empathy and Good Heart.
- **"What did we learn?" screens:** each one sums up a lesson from the story.
- **Moving characters:** Mia, Leo, Pip and friends walk, hop, talk and change faces in time with the voice. On page 1 they wiggle when the mouse touches them.
- **Audio:** recorded narration and character voices, background music and sound effects.
- **Certificate:** readers finish as a Rainbowville Hero.

## How to play

| Control | What it does |
|---|---|
| **Start Adventure** | Begins the story |
| **Next / Back** | Turns the page |
| **▶ / ❚❚** | Plays or pauses the narration |
| **🔊 / 🔇** | Turns the background music on or off |
| **🏆** | Shows the value stars earned |
| **? How to play** | Opens the instructions |

Some browsers block sound until the page is touched. If there is no music, click or tap anywhere.

## Built with

HTML, CSS and JavaScript, with no frameworks or libraries to install.

## Run it on your computer

1. Download or clone this repository.
2. Open `index.html` in a modern browser.

With Node.js installed, you can also run:

```bash
npm test        # checks the story lines, pages and interactions
npm run build   # copies the website into dist/
```

The tests use a simulated page, so check layout and sound in a real browser.

## Project structure

| Path | Contents |
|---|---|
| `index.html` | All screens of the comic |
| `css/style.css` | Layout, colours and animations |
| `js/data.js` | Script lines, pages and quiz rules |
| `js/app.js` | Navigation, choices and feedback |
| `js/scene.js` | Moving characters: where they walk, their faces and timing |
| `js/audio.js` | Music, sound effects and narration |
| `js/recordings.js` | Links each script line to its recording |
| `assets/` | Images and audio |
| `scripts/` | Build and test scripts |
| `RECORDING_LIST.csv` | Voice line list |
| `STORY_UPDATE_NOTES.md` | Notes on the script and artwork |
