# Changelog

What changed in each version, for developers. People playing the game see the notes in `version.js` instead.
The newest version is first, and must match `version` in `version.js`. The checks fail if it doesn't.

Use these headings when they apply: Added, Changed, Fixed, Removed, Security, **Saved data** (any change to what is stored, and how it is upgraded).

Versions up to 1.3.0 were copied from `version.js` when this file was started.

## [1.5.0] - 2027-01-01

### Added
- A read aloud button on every step of the walkthrough. It plays the recorded voice, also with the sound off, because someone asked for it.
- `npm run check:standards`, with this game's answers in `scripts/standards-here.json`. It only warns. The workflow and skills use it.

### Changed
- Shared kit **2.3.1**, from 2.2.1. The walkthrough stays the game's own, because it rings the real things on the screen.
- The bubble with messages about the pet shows the letter A with sound waves, not a speaker.

### Fixed
- Short messages and "Press back again to leave" covered buttons in the room, on Pause and while choosing a pet.

### Saved data
- No change.

## [1.4.2] - 2026-12-31

### Changed
- A picture for feedback that is taken from Pause leaves the Pause screen out, and shows the game behind it. Names stay covered. The details still say that the person was on Pause.

### Saved data
- No change.

## [1.4.1] - 2026-12-31

### Fixed
- A present that is waiting no longer lies over the Food buttons on small phones, or with a phone on its side.
- At 320 pixels wide, Pause no longer covers the hearts.
- The litter box or grass is at least 44 pixels tall.

### Saved data
- No change to what is stored. When the game opens, `mend()` checks the save on the device with the same rules as a backup. A part that makes no sense gets its starting value. Everything else stays as it was, also parts this version doesn't know. Before, a damaged part could leave the game stuck.

## [1.4.0] - 2026-12-30

### Added
- The phone's Back button, with `back.js`. It pauses the game, closes what is open, and goes back a step in a puzzle or the walkthrough. Leaving takes a second press.
- Feedback on every screen and on Pause, without the grown-ups question. Voting, sharing, backups and links still need it.
- Details with feedback: the screen, room, menus, text size, sound, and how often the pet asks. Shown first, and can be unticked. Never anything about the pets.
- An optional picture of the screen with feedback, with `snapshot.js`. A name someone typed is covered.
- System, Light and Dark for the menus, Pause and the walkthrough.

### Changed
- The game uses the shared kit 2.2.1, without changes. `names.js` lists what it uses, and `menus.css` holds the colors of the menus. `olderKit` is gone.
- Read aloud uses only voices stored on the phone, and hides when there are none. The recorded voice is the same.

### Fixed
- Help and Rooms and sound covered the ends of "Choose your pet" on the smallest phones.
- Room names ran past their tiles with the largest words.

### Saved data
- `my-happy-pet.look` has one more part, `mode`: `auto`, `light` or `dark`. Without it, the game uses System. Nothing else changed, and the older version can still read it.

## [1.3.0] - 2026-12-30

### Changed
- Vote on ideas, in the grown-ups part: give a thumbs up or a thumbs down to ideas for the game. You have only a few thumbs up, so pick the ones you want most.
- The same screen shows what’s planned and what’s already here. The list can change every Sunday.
- Votes send your thumbs and a random number for your phone, so each phone counts once. No name or email.
- For developers: rules, automatic checks and tests. No file that people download changed for this.

## [1.2.0] - 2026-12-29

### Changed
- Under Feedback, choose Comment when it isn’t an idea, a problem or a question.

## [1.1.4] - 2026-12-29

### Changed
- Updates no longer download all the voices again.
- A warning shows if your phone can’t save. Before, you weren’t told.
- If a save is ever damaged, a copy is put aside and a message tells you.
- The feedback screen and Help now say that feedback includes a random number for your phone. It always did, and it isn’t your name or email.

## [1.1.3] - 2026-12-26

### Changed
- Sending feedback and checking for updates show a message until they’re finished.
- A message covers the screen until it’s finished, so an extra tap can’t do anything by mistake. Then it tells you what happened.

## [1.1.2] - 2026-12-26

### Changed
- More of our apps is now its own choice under For grown-ups. It opens the list of all our apps.
- Credits is now called About this app. It still shows who made it.

## [1.1.1] - 2026-12-26

### Changed
- The read aloud button is now a letter A with sound waves, so it doesn’t look like a volume switch.

## [1.1.0] - 2026-12-26

### Changed
- Six rooms for your pet: Sunny, Garden, Seaside, Bedtime, Snow and Fantastic. Tap the gear to pick one.
- Grown-ups can send feedback with a star rating, right from the game. No account, name or email needed.
- Grown-ups can save a backup of both pets, their hearts and presents, and bring it back on any phone.
- Share the game with a link or a code to scan. This is in the grown-ups part.
- Help for grown-ups has a search box, four text sizes, high contrast and a button that reads it aloud.
- Credits, with a link to all of our apps.
- The update message is shorter, shows which version you have, and doesn’t interrupt play.

## [1.0.0] - 2026-12-25

### Changed
- My happy pet has its own home on the web.
- You can put it on your phone like any other app, and it works without the internet.
- There is a Help menu on the home screen and the pause screen.
- Grown-ups can send ideas and problems from Help.
- From now on, a message tells you when there is an update and what is in it.
