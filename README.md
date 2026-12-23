# Embercrown Ascendant
Free idle RPG. Untested: it was written without being run, so expect bugs.

## Play
Unzip and open `index.html`. Claim the daily package and patrol, clear stages in World, craft and upgrade in Workshop, spend stat points in Hero.

## GitHub Pages
Upload the folder contents to a repository, then Settings, Pages, deploy from branch `main`, folder `/`.

## Saves
Stored in your browser. Use Hero, Save, Export to back up or move to another device.

## Firebase (not wired up)
`firebase-config.example.js` is a placeholder only. Cloud saves need: a Firebase project with Auth and Firestore, the Firebase SDK script tags, sync code that writes the save to `saves/{uid}`, and rules limiting each user to their own document.

## Balance
Edit `CONFIG` at the top of `js/game.js`.

## Not in this version
Runes, equipment sets, prestige tiers, world boss, collection book, mileage shop, Firebase sync.
