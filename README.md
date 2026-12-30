# My happy pet

A gentle virtual pet for young children. Choose a cat or a dog, then feed, brush, walk, hug and play with it. The pet never gets sick or sad.

It is a plain web page with no build step, accounts, ads or tracking. Progress is saved only in the browser on each device.

## Put it online

1. Upload every file here to the top level of a public repository named `my-happy-pet`.
2. In the repository, open **Settings > Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then `main` and `/ (root)`, and save.
3. After a minute or two the app is at `https://YOUR-NAME.github.io/my-happy-pet/`.

## Release an update

1. Replace the changed files.
2. In `version.js`, change `version` and add an entry at the top of `notes`.

People who have the app then see which version is ready and its one-line `main` note. If the version is not changed, they keep the old copy.

The recorded voices are kept on the phone apart from the app, so an update doesn’t download them again. If a voice file changes, also raise `VOICE_NO` in `sw.js`.

## Feedback

The grown-ups part (Help, then For grown-ups) sends stars and comments to the private App Feedback script, whose address is in `version.js`.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The screens and their looks |
| `game.js` | The pets, games, saving, rooms and backups |
| `kit.js`, `kit.css` | Parts shared with the other apps: help, feedback, updates, sharing, read aloud |
| `version.js` | Version number, what's-new notes and web addresses |
| `saves.js` | Warns when saving fails, and keeps a copy of a damaged save. The same in every app that has it |
| `vote.js`, `vote.css` | Vote on ideas. The list comes from the App Feedback script. The same in every app that has it |
| `sw.js` | Offline play and updates |
| `voice-*.json` | Recorded voice, one file per pet name |
| `manifest.webmanifest`, `icon-*.png` | Home screen name and icon |
| `qr.svg` | The code people scan to open the game |
| `fredoka-*` | The Fredoka font and its license |

## Credits

Made by Jim Perry and Claude, an AI made by Anthropic. The voice was made with Kokoro, an open text-to-speech model. With thanks also to the makers of the Fredoka font (SIL Open Font License).
