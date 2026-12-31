# My happy pet

A gentle virtual pet for young children. Choose a cat or a dog, then feed, brush, walk, hug and play with it. The pet never gets sick or sad.

It is a plain web page with no build step, accounts, ads or tracking. Progress is saved only in the browser on each device.

## Changing the game

`main` is what people play, so nothing goes there directly. Each change gets its own branch and pull request, and merging publishes it. When a file people download changes, raise the version in `version.js` and `CHANGELOG.md`, or players won't get it. Players see what's new and install it when they tap **Update now**.

`npm ci`, then `npm run checks` for the quick checks, or `npm test` for everything. [docs/testing.md](docs/testing.md) explains them, and [docs/how-it-works.md](docs/how-it-works.md) says what is saved and what is sent.

The recorded voices are kept on the phone apart from the app, so an update doesn’t download them again. If a voice file changes, also raise `VOICE_NO` in `sw.js`.

## Feedback

The speech bubble on every screen, and Feedback on Pause, send stars and comments to the private App Feedback script, whose address is in `version.js`.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The screens and their looks |
| `game.js` | The pets, games, saving, rooms and backups |
| `menus.css`, `names.js` | The colors of the menus, and the names from the kit that the game uses |
| `kit.js`, `kit.css`, `back.js`, `back.css`, `snapshot.js` | The shared kit: help, feedback, updates, sharing, read aloud, the Back button and the picture for feedback. The same in every app that has it |
| `version.js` | Version number, what's-new notes and web addresses |
| `saves.js` | Warns when saving fails, and keeps a copy of a damaged save. The same in every app that has it |
| `vote.js`, `vote.css` | Vote on ideas. The list comes from the App Feedback script. The same in every app that has it |
| `sw.js` | Offline play and updates |
| `voice-*.json` | Recorded voice, one file per pet name |
| `working.js`, `working.css` | Covers the screen while something is saved or sent, then says how it ended. The same in every app that has it |
| `CLAUDE.md`, `.claude/`, `.github/`, `docs/`, `scripts/`, `tests/` | Rules, checks, tests and guides. Never downloaded by players |
| `manifest.webmanifest`, `icon-*.png` | Home screen name and icon |
| `qr.svg` | The code people scan to open the game |
| `fredoka-*` | The Fredoka font and its license |

## Credits

Made by Jim Perry and Claude, an AI made by Anthropic. The voice was made with Kokoro, an open text-to-speech model. With thanks also to the makers of the Fredoka font (SIL Open Font License).
