# SKY STUDIO v2

Responsive purple/black fitness site with a weekly plan (3 Pilates, 2 strength, 2 rest days), Pilates and strength session outlines, 14 movement guides, beginner/intermediate/expert progression guidance, pregnancy/postpartum education, workout logging, optional body measurements, JSON backup/restore, and local browser storage.

## Publish
1. Create a new GitHub repository named `sky-studio`.
2. Upload the contents of this folder to the repository root.
3. In Settings → Pages, select deploy from a branch, `main`, and `/ (root)`.

## Important limits
- Exercise video links open YouTube search results; individual videos have not been reviewed, and there are no custom exercise photos or embedded demonstrations yet.
- Reformer spring setup is not prescribed because the product listing details shared earlier conflicted. Confirm your exact reformer manual, spring labels, and attachment points before use.
- Cable stack setting is logged as a label; actual handle resistance depends on pulley configuration.
- Pregnancy/postpartum content is educational, not a workout prescription or medical clearance. Given your prior second-trimester loss, consult your OB/MFM team for individualized guidance before a pregnancy-specific program.
- Data stays in this browser/device. No cloud sync. Export backups regularly.
- Use an instructor to check reformer setup and technique when starting out.


## Eight-week varied beginner program
The site now includes five session plans per week for eight weeks: Monday Pilates lower body/glutes/core, Tuesday lower-body strength, Thursday Pilates upper body/posture/core, Friday upper-body strength, and Sunday full-body Pilates. Wednesday and Saturday are recovery days. Weeks rotate among four session templates, then repeat with technique-led optional progression. The plan uses conservative starter doses and does not force load increases.

### Equipment and safety notes
- The product marketing image and written product description conflict on spring ratings. The program therefore does not assign exact reformer spring combinations. Confirm actual spring labels and permitted combinations in the manual or with a qualified instructor.
- Reformer carriage exercises should only be performed with a stable, correctly set machine and confirmed resistance. Use mat/chair alternatives until an instructor has checked setup if uncertain.
- Cable stack labels are recorded as selected settings, not assumed handle resistance.
- This general program is for a healthy beginner. Pregnancy, postpartum recovery, injury, pain, or medical restrictions require individualized clinician guidance before use.


## Exercise media links
Each exercise detail includes an external exercise-photo/form-guide link (ACE Fitness exercise library) and a targeted YouTube search link for video demonstrations. The ACE library describes its entries as including exercise descriptions and photos. The links open externally; this project does not copy or redistribute third-party photos/videos. Not every movement has a dedicated, individually vetted video URL. Reformer movements especially should be learned with the reformer manufacturer's instructions or a qualified Pilates instructor; generic search results are not a substitute for hands-on setup guidance.

A general beginner strength video from verified UC Davis Health is also available:
https://www.youtube.com/watch?v=Bj_LahW_y6o

## Project files
- `index.html` — app structure and sections
- `styles.css` — responsive purple/black visual design
- `app.js` — navigation, exercise library, workout logging, local storage, import/export
- `data/exercises.js` — exercise instruction library and reference links
- `data/program.js` — eight-week varied beginner program
- `service-worker.js` — offline app-shell cache
- `manifest.json` and `assets/icon.svg` — installable app metadata and icon

## Important limitations
- Exercise demonstrations open external reference searches; the app does not embed or certify individual videos.
- Records are browser-local only. There is no login, cloud database, or cross-device synchronization.
- The site is not a substitute for a qualified Pilates instructor, personal trainer, or medical professional.
