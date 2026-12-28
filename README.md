# The Mystery of the Missing Colours

An interactive comic with 16 pages, six plots and eight quizzes.

## Run locally

Open index.html in a modern browser. No dependencies are required.

With Node.js installed, run the following commands from the project folder.

    npm test
    npm run build

The build copies the static site to dist/. Open dist/index.html to use it.

## Story and interaction files

- js/data.js contains the 62 lines in script order, speaker names, page assignments and quiz rules.
- js/app.js controls the screens, feedback, navigation and interactions.
- js/audio.js handles music, sound effects, recordings and browser speech synthesis.
- RECORDING_LIST.csv lists the proposed filename, speaker and exact text for each voice line.
- STORY_UPDATE_NOTES.md documents artwork differences and script ambiguities.

## Voice recordings

js/recordings.js maps each script line ID to its recording in assets/audio/. Line 55 has been removed from the story.

## Checks

The test commands verify line counts, page assignments and interaction handlers, including both choices on page 10. The interaction tests use a simulated DOM and do not verify browser layout or audio output.
