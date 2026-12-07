# SKY STUDIO — complete GitHub Pages replacement

A responsive beginner fitness website for the agreed 3 Pilates + 2 strength + 2 recovery day schedule, with an eight-week progression, clickable movement guides, exercise photo references, verified reformer video chapters, workout logs, measurements, and JSON backup/restore.

## Publish to the existing repository
1. Download and unzip this package on your computer.
2. In your existing `SKY-STUDIO` GitHub repository, remove the old repository contents (or use **Add file → Upload files** to replace matching files).
3. Upload the CONTENTS of this folder to the repository root, preserving `data/` and `assets/`. Do not upload the ZIP itself.
4. Commit to `main`. Keep GitHub Pages configured for `main` and `/ (root)`.
5. Wait for Pages to publish, then hard-refresh the site (Ctrl+F5).

## Media notes
- The old vector stick-figure SVGs have been removed. Strength movement photos are referenced from the public-domain Unlicense Free Exercise DB (https://github.com/yuhonas/free-exercise-db). These are remote image URLs, so an internet connection is required to display them.
- Reformer video chapters are embedded from the official Align-Pilates YouTube channel. Some chapter clips are related variations, and the interface labels them accordingly.
- Where an individual strength video embed could not be verified, the app links to a reputable exercise video library rather than pretending a generic search result is an exact demonstration.
- Images and videos are educational references; always follow the written setup and your equipment manual.

## Important reformer note
No spring-color or spring-combination prescription is provided for the FED Fitness PLT because the exact spring ratings and safe combinations have not been verified. Confirm your unit's manual or ask a qualified instructor.

## Data & privacy
Workout logs and measurements are stored in this browser using localStorage. They do not sync between devices. Use Settings → Export backup regularly.

## Project contents
- `index.html` — app shell
- `styles.css` — responsive styling
- `app.js` — navigation, exercise library, tracking, backup/restore
- `data/exercises.js` — movement guides
- `data/program.js` — eight-week program
- `assets/` — app icon and supporting assets


## Media behavior update
- Reformer cards use the known beginner reformer tutorial video thumbnail and embedded chapter links.
- Strength/mobility photos use the Free Exercise DB public-domain photo paths.
- If an external photo fails, the card now shows an explicit unavailable-photo message rather than brand artwork.
- Some strength photos illustrate a related movement variation; the exercise guide explains when equipment differs.
