# For Stiva

Open this folder in Antigravity. Use Node 20 or later. No dependency installation needed.

1. Copy the song into music/letter.mp3. Keep the original recording intact.
2. Run npm start in this folder. The build should print "Letter song: embedded".
3. Open http://127.0.0.1:4173/ for the unlocked preview. Use the chapter menu to open Your letter, then break the seal. The song starts here, fades to 40% over four seconds and stops on leaving the letter. This does not change system volume.
4. After edits, run npm run build again. Share only dist/index.html or deploy only dist over HTTPS. The countdown unlocks at 00:00 GMT on 29 December 2026 in Derby using the device clock. It is a surprise, not access control.

The initial files have no audio. The six tapes include Spotify search links. Optional music/tape-1.mp3 through music/tape-6.mp3 replace those links for the corresponding tapes. music/voice.mp3 adds a separate voice note after the letter. Embedded recordings increase file size. Only distribute recordings you may share.

## Editing

- src/letter.txt contains Aman's message. Leave blank lines between paragraphs.
- src/config.json holds the five lily notes, six tapes and song picks.
- src/structure.html, src/look.css and src/show.js control the main experience. The birthday animation, lily and cassette artwork have separate source files.
- exports/Stiva-Preview.html skips the countdown. exports/Stiva-Gift.html matches dist/index.html. exports/Stiva-Studio.html is the private editor. Studio edits affect only its exported copy. The source remains unchanged.
- Mobile chat previews may disable JavaScript. Use a browser. The optional microphone requires permission and a secure context. Tapping the candle also works.
