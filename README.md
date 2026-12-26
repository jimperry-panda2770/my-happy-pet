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

People who have the app then see "An update is ready!" with those lines. If the version is not changed, they keep the old copy.

## Feedback

Help > For grown-ups > Send feedback opens a new issue in this repository, or shares the words through the phone's own apps. To use a Google Form instead, put its link in `feedback` in `version.js`.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The whole app |
| `version.js` | Version number and release notes |
| `sw.js` | Offline copy and updates |
| `manifest.webmanifest`, `icon-*.png` | Installing on a phone |
| `voice-*.json` | Recorded voice, one file per pet name |
| `fredoka-*` | The Fredoka font and its license |

The voice was made with Kokoro, an open text-to-speech model.
