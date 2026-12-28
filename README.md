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

The existing voice recordings have not been verified against the new script and are not used for the updated lines. Browser speech synthesis is used when available. Voice availability varies by device.

To add a verified recording, place its file from RECORDING_LIST.csv in assets/audio/Script_Voice_Lines/ and add its numeric line ID to RECORDED_LINES in js/recordings.js. Rebuild the site after adding recordings. The original music and sound effects remain in assets/audio/.

## Checks

The test commands verify line counts, page assignments and interaction handlers, including both choices on page 10. The interaction tests use a simulated DOM and do not verify browser layout or audio output.
