# How My happy pet works

General guides, such as branches, versions, publishing and recovery, are in [PWA-Template](https://github.com/jimperry-panda2770/PWA-Template/tree/main/docs). This page covers only what is particular to this game.

## What is saved, and where

Everything is on this device. There are no accounts. **Only a backup file survives clearing the browser's data.**

| Name | Holds |
| --- | --- |
| `happy-pet-1` | Both pets, their hearts and presents, the clock and most settings |
| `happy-pet-1.damaged` | A copy of a save that couldn't be read, so it isn't lost |
| `my-happy-pet.look` | The room, light or dark (`mode`: `auto`, `light` or `dark`), the text size and high contrast |
| `my-happy-pet.version` | The version last opened, to say "Updated to version X" once |
| `my-happy-pet.stars`, `.phone`, `.outbox` | The last rating, a random number for this device, and feedback waiting to be sent |
| `my-happy-pet.voter`, `.votes`, `.votes.draft`, `.votes.wait`, `.ideas` | Voting |

**The first name has no "my" and ends in `-1`.** Never "fix" this. A renamed place looks empty to the game.

All our apps share one web address and one storage area, so the beginning of each name keeps them apart.

### The shape

```
{ cur, home, sound, menu, vg, vv, size, toured, t, napped, often, cat: pet, dog: pet }
pet: { name, fur, got, wear, p, mess, tum, over }
```

- `cur` is `cat` or `dog`. `home` is true while the pet's room is open.
- `t` is the pet's own clock, in hours since it began. `napped` is the last day it had its nap.
- `vg` and `vv` are the volumes of the game and the voice. `size` is how many puzzle pieces go across: 2, 3 or 4. `often` is `lots`, `some` or `none`.
- `fur` is a color, 0 to 2. `got` is how many presents were earned, and `wear` is the one that is on, or -1.
- `p` is hearts, 0 to 5. `over` is a heart left over when a present was already full. `mess` is what there is to scoop up, and `tum` counts meals until the next one.

### Changing it is high risk

What comes from a backup file or the old game's link goes through `take()`, which lets in only known parts and sensible values. `mend()` checks what is already on the device with the same rules each time the game opens. It repairs only the parts that make no sense, and keeps parts it doesn't know. Before any change:

1. Add a test that opens pets saved by the published version, and see it fail.
2. Teach the game the new part, in `fresh()` and `take()` too. Keep reading the old one.
3. Compare both pets, their hearts and presents afterward.

## The voice

A recorded voice says each message. `voice-common.json` has the phrases without a name. The names Mittens, Biscuit, Bella, Stella and Pinto have recordings of their own, and any other name is read as "your kitty" or "your puppy". So no name is ever sent anywhere to be spoken.

`tests/unit/voices.test.js` checks that every phrase has a recording. Read aloud, in the menus, uses the phone's own voice instead, and only one that is stored on the phone.

## What leaves the device

| To | When | What is sent |
| --- | --- | --- |
| The App Feedback script (Google) | When someone presses Send | Stars, kind, comment, the version and random numbers. Also which screen, room and settings they were using, unless they untick it, and a picture of the screen, only if they tick it. Never a pet's name or anything else about the pets |
| The App Feedback script (Google) | When someone opens or sends Vote on ideas | To open it, only the game's name. To vote, the thumbs and random numbers |

Voting is behind the grown-ups question. Feedback isn't, so children can use it too. The tests check each of these. A new address needs Jim's approval, and goes in both `hosts` in `scripts/app-facts.js` and the policy in `index.html`.

## Offline use and updates

`sw.js` keeps a copy of every file under the game's version. A new version downloads in the background and waits for **Update now**. While someone is playing, it waits for the home screen or Pause. A download that fails is dropped, and the old version keeps working. The voices are kept apart from the rest, so an update doesn't download those 3.8 MB again.

Any change to a file people download needs a higher version. Otherwise it never reaches their devices.

## The Back button

`depth()` and `goBack()` in `game.js` say where Back goes. Choosing a pet and Pause are the first screens, and leaving from them takes a second press. The room is one step deeper, so Back pauses. The puzzles and the walkthrough are deeper still. A new screen has to be added to both. Pop-ups from the kit close by themselves.

## The picture for feedback

`snapshot.js` covers everything that isn't marked `data-safe`. The game's screens are marked, because they hold only its own words and drawings. A pet's name is the only thing a child types. `cover()` in `game.js` marks each part that shows one `data-private`, and boxes to type in are always drawn empty. **A new place that shows a name has to call `cover()` too.** `standards.spec.js` looks for a made-up name on every screen.

The kit draws every shape of the pet, also ones inside a part that is hidden, such as mud. `APP.picture` leaves those out. It leaves Pause out too, so the picture shows the room behind it.

## How it differs from the template

- It uses the shared kit, without changes. `names.js` lists the names the game uses from it, and `menus.css` gives it the game's colors.
- Its own saving code, in `game.js`.
- Most looks are inside `index.html`, so the security policy allows inline styles. It never allows inline code.
- `sw.js` writes the beginning of its names out in full. `prefix` in `scripts/app-facts.js` makes the checks compare it with the app's `id`.
- There is no icon of 180 pixels for iPhones. They scale the 192 one.
- `qr.svg` has to be made again if the game's address ever changes.
