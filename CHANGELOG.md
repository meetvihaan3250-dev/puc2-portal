# PUC 2 Portal: changelog

## Exam updates from the daily alerts (31 Dec 2026)
- JEE Main 2027 Session 1: the exam city slip is out on the official website (admit card 13 Jan; exams 20–24 and 28 Jan).
- NATA 2027: the official website says registration will start soon; no dates yet.
- Checked and not changed: NEET UG (no 2027 dates yet), JoSAA, CSAB, MCC, KEAM, WBJEE, KNRUHS, Tamil Nadu medical, ICAI — only menus, counters or old-cycle notices changed.
- Latest updates now always shows the newest news first (the JEE Main city slip news was 6th in the list).
- Phone: exam date tables no longer split words in the middle; each date is shown as its own small card.
- The daily alert now ignores "Last updated" lines, visitor counters, clocks and bare dates, so emails only come for real news.

## Belagavi colleges (29 Dec 2026, night)
- 8 more Belagavi colleges in the College Finder, each with its official website checked today: KLS Gogte Institute of Technology, KLE Technological University (Dr. M.S. Sheshgiri Campus), Jain College of Engineering, Angadi Institute of Technology and Management, Maratha Mandal's Engineering College, KLE Lingaraj College, KLE Raja Lakhamgouda Science College and KLE B.V. Bellad Law College. With VTU, Rani Channamma University and KAHER, that makes 11.
- New **Belagavi** quick button in the College Finder.
- Not added yet: Belagavi Institute of Medical Sciences (its government website wouldn't open today) and Raja Lakhamgouda Law College (the web address listed for it now shows an unrelated, unsafe site).

## Faster site, editable exam dates and daily official-page alerts (29 Dec 2026, afternoon)
- **Faster first load:** the home page is now about 0.8 MB instead of 5.2 MB. Each lab is its own file (`labs/`) and downloads when you open it. After the first visit all labs are saved in the background, so offline mode works as before. The labs themselves are unchanged.
- **Edit exam dates without a rebuild:** all Exam Central data is in `data/exams.json`. Edit it on GitHub and the site shows the change within minutes. If the file has a mistake, the site ignores it and keeps the last good data. See HOW-TO-EDIT-EXAM-DATES.md.
- **Automatic check of the file:** every change to `data/exams.json` is checked on GitHub (Actions → "Check exam data"). If there's a problem, GitHub emails you.
- **Daily alerts:** every morning at about 7 am India time, GitHub opens the official website of each exam (`data/watch-list.json`). If its exam-related text changed, you get an email through a GitHub Issue. It never changes dates by itself.
- **Search and sharing:** `sitemap.xml`, `robots.txt` and share-preview tags (title, description, image) for WhatsApp and Instagram.
- Offline cache version raised to v29.

## Exam Central: counselling, study abroad, calendar and scholarships (29 Dec 2026)
- **Add to calendar.** Every exam page with announced dates has an "Add these dates to my calendar" button. It downloads a calendar file (works offline) that opens in Google Calendar, Apple Calendar or Outlook, with reminders 3 days and 1 day before each last date. Each upcoming date also has a "+ Google Calendar" link. On the Exam Central home page, "Add my saved exams to my calendar" puts all your ☆ saved exams in one file.
- **Counselling & seat allotment, as their own entries (11):** JoSAA, CSAB special rounds, MCC (NEET UG All India Quota), KEA counselling, COMEDK counselling, Telangana EAPCET counselling and Telangana NEET counselling (KNRUHS), Maharashtra engineering CAP and Maharashtra NEET counselling, TNEA (Tamil Nadu, no entrance exam) and Tamil Nadu NEET counselling. Each explains how rounds, choice filling and reporting work. 2027 dates are not announced yet, so each shows last year's dates for reference only.
- **More routes:** CSEET (Company Secretary), CMA Foundation, ACET (actuaries), AILET (NLU Delhi) and IGRUA (pilot and AME training).
- **Study abroad tests (10):** SAT, ACT, IELTS, TOEFL, Duolingo English Test, PTE, JLPT, EJU (Japan), UCAS (UK) and the MEXT scholarship (Japan). Official 2027 dates where announced: SAT 6 Mar, 1 May and 5 Jun; ACT international dates Feb–Jul; EJU 20 Jun and 14 Nov (held in New Delhi); UCAS deadline 13 Jan 2027. English tests that run all year are marked "Test dates all year".
- **New study abroad guide** for the USA, UK, Germany, the rest of Europe (France, Netherlands, Ireland, Italy), Japan, Canada and Australia: how admission works after Class 12, which tests each one uses, and official websites only. For example, it explains that Class 12 alone does not give direct entry to German universities and that the APS certificate is needed for the visa.
- **Official practice papers and mock tests:** a new section lists only links from the exam bodies themselves, and those links are tagged "Official" on each exam page.
- **Scholarship deadlines** next to the application deadlines: National Scholarship Portal (31 Dec 2026, tentative), Karnataka SSP post-matric (31 Jan 2027, tentative), INSPIRE-SHE and MEXT (awaiting).
- **College Finder: 64 more institutions (145 in total).** Quick buttons for Karnataka (54), Hyderabad & Telangana (17), Maharashtra (26) and Chennai & Tamil Nadu (19). New ones include IIT Hyderabad, NIT Warangal, Osmania, University of Hyderabad, EFLU, JNAFAU, CBIT, VNR VJIET; VNIT Nagpur, IIIT Pune, SPIT, Walchand Sangli, KEM Mumbai, MNLU Mumbai, Symbiosis, NMIMS; Anna University, NIT Trichy, CMC Vellore, Madras Christian College, Loyola, TNAU, TNNLU; and in Karnataka KAHER, Yenepoya, Nitte, Mysore Medical College, SJEC, SDMCET, Karnatak University and more. Every website was opened and checked on 28 Dec 2026.
- **64 more careers (151 in total):** for example optometrist, radiographer, audiologist, lab technologist, paramedic, VLSI chip designer, petroleum, mining and naval architecture, drone pilot, railway engineer, web and app developer, DevOps, meteorologist, microbiologist, astronomer, judge, patent agent, diplomat, police officer, PR, radio jockey, sound engineer, stock market professional, product manager, VFX artist, cabin crew, dairy technologist and landscape architect. Licensed jobs say who licenses or recruits (RCI, DGCA, DGMS, NISM/SEBI, UPSC, the Patent Office, High Courts).
- Search now finds all new exams, counselling and countries (try "hyderabad", "japan" or "counselling").
- Unchanged: all four labs, existing exam records, saved exams and progress, install and offline mode. Offline cache version raised to v28.

## More careers, sectors and a BITSAT update (28 Dec 2026, evening)
- **Browse by sector:** a new "Sectors" tab in the College & Career Compass. Pick the kind of work you like and see its careers, the courses that lead there and the exams to watch. There are 17 sectors: green energy & climate; cybersecurity; AI, data & software; design & creative arts; media, film & performance; healthcare; biotech & life sciences; space, aviation & defence; engineering & manufacturing; buildings, cities & infrastructure; finance; business & start-ups; law, policy & government; education & research; agriculture, food & nature; people & society; and hospitality, travel & sports.
- **Careers based on your choice:** after the six Career Explorer questions you can now focus your results on any sector. Inside a sector, every career there is listed, best match first. The Careers list also filters by sector and by your Class 12 stream.
- **51 new careers (87 in total).** Examples: renewable energy engineer, energy auditor, EV & battery engineer, climate scientist, ESG analyst, ethical hacker, digital forensics investigator, cloud engineer, AI/ML engineer, game developer and designer, graphic designer, animator, product and textile designer, urban planner, filmmaker, content creator, dietitian, forensic scientist, biomedical engineer, commercial pilot, air traffic controller, aircraft maintenance engineer, company secretary, CMA, actuary, bank officer, marketing, HR, supply chain, policy analyst, food technologist, social worker, translator, archaeologist, geologist, chef and event manager.
- **15 new courses (48 in total):** B.Plan, BFA, BPA, BA Journalism, BSW, B.Sc Forestry, B.Tech Food Technology, Forensic Science, B.Sc Nutrition & Dietetics, Physical Education & Sports, CPL pilot training, AME (DGCA licence), Company Secretary (ICSI), CMA (ICMAI) and Actuarial science (IAI). Routes run by professional bodies link to their official sites instead of showing an empty college list.
- Careers that start after a degree say how people get in. For example, AAI recruits air traffic controllers by exam, UPSC selects Indian Forest Service officers and geologists, and IBPS/SBI exams fill bank officer posts.
- **Colleges:** added NFSU (forensic science, admission through CUET UG) and IGRUA (flying training and AME). SPA now shows B.Planning, BHU shows BFA and BPA, UAS Dharwad shows B.Sc Forestry and B.Tech Food Technology, and Christ University shows BA Journalism. 81 institutions in total.
- **Checked against official pages, 28 Dec 2026:** DGCA rules for CPL and AME, ICSI CSEET, ICMAI Foundation, IAI ACET, BEE energy auditor certification, AAI ATC recruitment, UPSC Geo-Scientist, BHU BFA/BPA through CUET, NFSU's CUET notice and SPA B.Planning through JEE Main Paper 2B. No fees, salaries, cut-offs or rankings are shown.
- **Exam update:** the BITSAT 2027 application form is now live on the BITS admissions site. Exam Central shows it as "Application open, last date not announced" until BITS gives a closing date. JEE Main, NEET, KCET, COMEDK and CUET were rechecked with no change.
- Ctrl K search now finds sectors, and careers by sector (try "green energy" or "ethical hacker").
- Unchanged: all four labs, existing Exam Central records, saved progress and the install/offline features. Offline cache version raised to v27.

## New name: PUC 2 Portal (28 Dec 2026)
- The website is now called **PUC 2 Portal** (header, start-up screen, footer, page titles and installed-app name). The "Virtual Labs" tab keeps its name.
- The school name "GSS" is no longer shown in the Chemistry lab (title, practical record, exam heading and footer) or on the home page's Chemistry card.
- Offline cache version raised to v26.

## Credits back, exams updated to 28 Dec 2026
- "Made by Vihaan Desai" and meetvihaan3250@gmail.com are back in the page footer, and "by Vihaan Desai" / "Made by Vihaan Desai" are back in the Chemistry lab.
- Exam Central checked on 28 Dec 2026:
  - BITSAT: the BITS admissions page now says the form will be live "by 28-DEC-2026 (tentative)". No last date or exam dates yet.
  - NEET UG: mode still not decided. The task force report is due 28 Dec, and NTA is expected to announce dates by the end of January 2027 (news reports, unofficial).
  - JEE Main Session 1: exam city slip on 30 Dec 2026, admit card on 13 Jan 2027 (unchanged).
  - COMEDK UGET: exam on 8 May 2027; application dates still awaited.
  - CUET UG 2027: still not announced.
- Offline cache version raised to v25.

## College & Career Compass in Exam Central (28 Dec 2026)
New section inside Exam Central (open it from the "College & Career Compass" window on the Exam Central page, or press Ctrl K and search). Everything links together: career → courses → colleges → entrance exams → deadlines.
- **Career Explorer:** six short questions (stream, topics, activities, type of work, skills, priorities) with a progress bar. Shows careers to explore and why each came up. It clearly says this is not a verdict. If a career usually needs a different Class 12 stream, it says so instead of hiding it. You can browse all 36 careers without answering.
- **Each career page:** what the work involves, why it may match your answers, an interactive route map (courses, colleges, exams, next deadlines), important subjects and skills, where people work, related careers and realistic challenges.
- **Course Finder:** 33 courses in 11 fields (engineering, computer science, sciences, medical and allied health, commerce, management, law, design and architecture, humanities, agriculture, and other professional routes). Each shows what you study, typical duration, general eligibility kept separate from exam- and college-specific rules, specialisations, entrance exams, the regulator, colleges and careers.
- **College Finder:** 79 institutions, Karnataka first. Filter by state, city, course, field, Class 12 stream, government or private, and entrance exam. Each profile has the official website, admission routes, links to exam eligibility, important dates from Exam Central, and scholarship portals. Fees, hostel and accreditation are clearly labelled when they are not available here. You can compare up to 3 colleges side by side.
- **My pathway:** save careers, courses, colleges and whole pathways. Exams you star in Exam Central show up here too, with an admission tracker of upcoming dates. Everything stays on your device and can be removed or cleared. No account is needed.
- **Accuracy:** no fees, cut-offs, rankings, placements or admission guarantees are shown. Exams and dates are reused from Exam Central, not copied, so there is one source. The official websites of the 20 newly added institutions were opened and confirmed on 28 Dec 2026. Three institutions whose official websites could not be confirmed were left out. Checked during this update: IISc BS (Research) admits through JEE Advanced or IAT, and the NCHM B.Sc HHA is a 3-year course.
- Exam pages now link to "Find more colleges that use this exam in the College Finder".
- Ctrl K search now includes careers, courses and colleges.
- Unchanged: all four labs, existing Exam Central records, saved progress and the install/offline features. Offline cache version raised to v24.

## Credits removed (26 Dec 2026)
- The name and email are no longer shown anywhere on the website: they are gone from the page footer and from the Chemistry lab's home page and footer.
- Nothing else changed. Offline cache version raised to v23.

## Retro pixel design is back (25 Dec 2026)
- The screens outside the labs use the retro desktop (pixel) design again: windows with striped title bars, bevelled edges, Tiny5 pixel labels, Bricolage headings, the Platinum and Night shift themes, the start-up intro and the 8-bit sounds. It is the same design as before; its style code is identical.
- Everything added since is kept: music that keeps playing inside the labs, the 5-step Physics Learn and shorter Auto Lab, the more realistic 3D, the new optics simulations and videos, and the 25 Dec exam updates.
- The ♪ music tab inside a lab now matches the pixel look.
- Offline cache version raised to v22.

## Music in labs, fewer steps, realistic 3D and optics (25 Dec 2026, evening)
- **Music keeps playing inside the labs.** Labs now open on top of the website instead of replacing it, so Chill Room music never stops. A small ♪ tab on the right edge shows the song; tap it to open the player, or ✕ to stop. "Switch subject" and the lab's back button return you to the home page. Website clicks and chimes go quiet while you're in a lab.
- **Physics Learn is much shorter.** The step bar now has 5 simple steps (Get started, Set up, Take readings, Calculate & graph, Result) instead of 8 stages. "Meet the apparatus" is optional. After you do trial 1 yourself, later trials offer "Do trial 2 for me", "Do all remaining trials" or "I'll do it myself".
- **Physics Auto Lab is shorter.** Its 19–46 small moves are grouped into 8–12 chapters per practical (for example "Trial 3", "Observations", "Graph"). Skip, Back and Next jump a whole chapter. Every practical still gives the same correct result.
- **More realistic 3D.**
  - Physics: softer daylight with sharper shadows, glass and water that bend light, brushed metal, real wood grain, and a painted bench top with a little wear.
  - Chemistry: glassware has a glossy clear-coat with reflections, metal reflects the room, and shadows are sharper. The glass stays see-through without blurring, so liquid colours stay easy to read.
  - Phones get a lighter version so they stay smooth.
- **Optics (practicals 7–14) look and feel real.** Light rays are glowing beams with a moving pulse that shows which way the light travels. The image of the pin is a soft red inverted image. The "look through the eyepiece" view now shows the mirror or lens rim, the real pin and its image, and a green ring when there is no parallax.
- **Better optics videos (practicals 7–14 only).** Each optics practical now starts with clear bench demonstrations by teachers, including Veena P Kundaragi's class 12 practical series. Every video was checked to be live and allowed to play inside other sites. The Kannada and II PUC videos are kept.
- Offline cache version raised to v21.

## Fixes and polish (25 Dec 2026, later)
- **Chill Room games fixed:** memory cards, slide-puzzle tiles and odd-shade squares had turned invisible (white), and some buttons ("Show answer", "Start breathing exercise") disappeared in light mode. Memory cards are now grey with a dot pattern face-down and white face-up (green when matched), slide tiles are white cards with a dashed empty square, buttons are clear blue or outlined, riddle answers show in a green tag, and science facts sit in a 💡 callout. Checked in light and dark, desktop and phone.
- **Lab card pictures:** the chemistry flask, burette and stand (and the physics bench and microscope pointer) were drawn in dark ink on the dark preview in light mode, so they were hard to see. Previews now always use light ink. The Biology preview now fills its frame.
- **Lab cards** are equal height, with their "Enter the lab" buttons lined up.
- **Exam Central** bottom note now shows the real "last checked" date automatically (it still said 24 December).
- **Phones:** table headings no longer break mid-word.
- Offline cache version raised to v20.
- New showcase video (PUC-II-Showcase-2.mp4): the Notion-style site on desktop and phone, about 1 min 40 s, with an original soft background track.

## Notion-style redesign and exam update (25 Dec 2026)
**New look (outside the labs only; the labs are byte-for-byte unchanged).** The website now looks like a calm Notion-style workspace:
- **Home:** a page with a soft dotted cover, a 🔬 page icon and the title "Explore. Experiment. Understand." The four labs are a gallery of cards: preview on top, a coloured tag (blue Physics, pink Chemistry, purple CS, green Biology), a short list and a blue "Enter the lab" button. Exam Central is a grey callout block.
- **Exam Central:** a database-style page. Filters are rounded pills (the selected one turns light blue), status labels are soft coloured tags (green official, yellow tentative, blue open, red closing soon, grey awaiting), news is a clean list, exams are gallery cards.
- **Exam pages:** a document with a table of contents on the left, plain headings, property tables and grey callouts.
- **Menus, Websites, Chill Room and search:** floating panels with soft layered shadows; the Aa menu uses on/off toggle switches; search opens as a centred search dialog.
- **Type:** Inter throughout. **Light** is the default; **dark** (Notion's charcoal) is in the Aa menu.
- **Calmer motion:** no start-up screen; opening a lab shows a small "Opening the laboratory" card with a thin progress bar. Sounds are now soft sine tones (switch in the Aa menu, renamed "Soft clicks and chimes").
- **Fix (all themes):** on phones the Chill Room panel now sits above the bottom bar, so its last row is no longer hidden.

**Exams checked again on 25 Dec 2026.**
- BITSAT: the BITS admissions page still says the form will be live "by 23 Dec 2026 (tentative)". It is not open yet; no last date or exam dates.
- NEET UG: still undecided. News reports say the Nilekani task force (report due by 28 Dec) may recommend letting students choose computer or pen-and-paper; an official told the Indian Express the exam will be in May, with date and mode by end of January. Marked as reports, not official.
- NIFT: last date corrected to 24 Nov 2026 (it had been extended from 16 Nov); applications are closed; exam 10 Jan 2027.
- KEAM: added CEE Kerala's 3 Dec 2026 notice asking candidates to get certificates ready; applications "soon".
- Re-checked with no change: JEE Main (city slip 30 Dec, admit card 13 Jan, exam 20–28 Jan), II PUC (27 Feb–18 Mar and 3–15 May), UCEED (admit card 1 Jan, exam 17 Jan), COMEDK (8 May), MHT CET, CUET UG, NATA, WBJEE and NCHM JEE (all still awaiting official dates).
- Offline cache version raised to v19.

## Sounds and easier-to-read headings (25 Dec 2026)
- **Retro sound effects (outside the labs only):** short original 8-bit blips, made in the browser with no audio files. You hear a tick for filter chips and tabs, a rising three-note sound when a menu, drawer, Chill Room or search opens, and a falling one when it closes. Saving an exam sparkles, switches click on and off, message boxes chime, and opening a lab plays a short power-up. Sounds only play after your own click or key press.
- **Sounds switch:** in the Aa menu, on by default; turning it off is remembered.
- **Readable headings:** big headings (like "Explore Experiment Understand"), section titles, filter chips, the exam side menu and table headings now use Bricolage Grotesque. The pixel font stays only on window title bars, main buttons, the header links and small tags.
- Offline cache version raised to v18. All tests pass; no contrast issues; labs unchanged.

## Retro desktop look (25 Dec 2026)
The screens outside the labs now look like a retro computer desktop. The four labs are exactly as they were: their files are byte-for-byte unchanged. The earlier "design only" restyle of the labs was undone.

**What changed (looks only).**
- **Windows:** the welcome text, each lab, Exam Central, every exam section, menus, Chill Room, Useful Websites, search and messages sit in windows with a striped title bar, bevelled edges and a hard shadow. Title bars are labels only, with no fake close or minimise buttons.
- **Type:** Tiny5 (a pixel font, embedded) for headings and buttons, with Atkinson Hyperlegible kept for all reading text.
- **Two themes:** Platinum (light, now the default) and Night shift (dark), switched in the Aa menu as before. A saved choice is kept.
- **Home:** the lab windows overlap like a cascade on desktop; each lab picture shows in a small CRT-style screen.
- **Exam Central and exam pages:** section headings become title bars; the date list and tables sit in sunken panels; the side menu is a window list.
- **Phone:** the bottom bar is styled as a taskbar.
- **Desktop effects:** the first-visit intro is a short start-up screen (Skip intro or Esc still work). Opening a lab draws outlines from the window out to the screen, then an "Opening the laboratory" window. Reduced motion still skips both. The moving background field was removed.

**Checked.** All earlier tests pass (portal 102, search 48, share 21, effects 37 and the rest); no accessibility contrast issues in either theme; no sideways scrolling at 360, 390, 768 and 1440 pixels; offline cache version raised to v17.

## Update (25 Dec 2026)
- **Removed** the "The next five months" timeline from Exam Central: its section, code and styles.
- **Fixed** the Physics stats tiles on 390 px phones. Words such as "Experiments" were breaking in the middle; the tiles now use three columns with whole words.
- **New showcase video:** `PUC-II-Showcase.mp4`, 1080p, about 96 seconds, filmed from the real app. It shows:
  - the opening sequence and the four subject worlds;
  - all four labs, with Physics Auto Lab, real Python running and Biology slide preparation;
  - Exam Central and an exam page;
  - Drive, Websites, Chill Room, display options and search;
  - the phone design.
- **Offline cache** is now `puc2-app-v14`.
- **Tests on this build:** portal 102/102, search 48/48, share 21/21, stars and phone bar 18/18, desktop effects 37/37, all four labs open with 0 errors, offline works, accessibility 0 violations.


## Design Phase 2: complete redesign (25 Dec 2026)
- **Exam Central:**
  - Sentence-case "Exam Central" title with a measuring-scale edge.
  - On desktop, the title sits on the left and the search and filters on the right.
  - On phones, the filter rows are single swipeable lines.
- **New "The next five months" timeline:**
  - Every exam day (green for official, amber for tentative) and every application window appears on one scale from today.
  - Labels never overlap. Each mark opens that exam.
  - It uses only dates already in the data, follows the stream and pathway filters, and scrolls sideways inside its box on phones.
- **Exam pages:**
  - Larger titles.
  - The side menu is now a scale that highlights the section you are reading as you scroll.
- **Search (Ctrl K) and menus:** fine amber instrument line, and the amber marker shows which item is selected.
- **Home:** "Recently visited" is now "Continue where you left off".
- **Entry transitions for all four labs (desktop):**
  - Physics: spectrum.
  - Chemistry: liquid rising with bubbles.
  - Computer Science: code screen booting.
  - Biology: microscope coming into focus.
  - Each ends by opening the real lab through its original button.
- **Inside the labs** (CSS only): a clear amber keyboard-focus ring and a matching text-selection colour.
- **Small phones:** the header fits 360 px with 44 px buttons, and filter chips are a tidy 44 px.
- **Fixed during testing:**
  - The new timeline marker class clashed with the site's "Reduce motion" class and broke the page layout when Reduce motion was on. The class was renamed.
  - A script error after resizing the window. Fixed.
- **Accuracy check:** CS outputs were run in real Python; Physics formulas, Chemistry tests and Biology facts were reviewed; exam dates were spot-checked. No corrections were needed. See ACCURACY-CHECK.md.
- **Offline cache** is now `puc2-app-v13`.

**Tests run on this build:**

| Test | Result |
|---|---|
| Physics, all 15 experiments | All results match the true values |
| Desktop effects and transitions | 37 / 37 (all 4 lab transitions open the real lab) |
| Portal | 102 / 102 |
| Search | 48 / 48 |
| Share links | 21 / 21 |
| Stars and phone bar | 18 / 18 |
| All 4 labs open | 0 errors |
| Quick checks | 0 errors |
| PWA offline | Pass |
| Accessibility (axe-core) | 0 violations |
| Sideways scrolling at 360, 768 and 1440 px | None |
| Lab code changes | Additions only; openLab() identical |


## Design Phase 1: desktop observatory prototype (24 Dec 2026)
Desktop only, meaning screens matching `(min-width:1024px) and (hover:hover) and (pointer:fine)`. Phones and tablets look exactly as before.

- **New desktop home page.** The atom from the logo now sits at the centre of the page. Fine orbit lines and a measurement axis connect it to the four subject worlds, and each world has its own shape:
  - Physics is an optical bench.
  - Chemistry is tall like glassware.
  - Computer Science is a terminal window.
  - Biology is a round microscope field.
- **Each subject has its own live background:**
  - Physics: wave interference and a sweeping light ray.
  - Chemistry: rising bubbles and a turning molecule.
  - CS: circuit traces carrying data.
  - Biology: a turning DNA helix.
  - These animations speed up while the mouse is over that world.
- **Opening sequence** (first visit only, about 2.3 seconds): particles converge into the atom, the orbits expand and the four worlds come out of it. There is a Skip button and Esc also skips. The page stays usable throughout, and the sequence never plays again.
- **Mouse effects:**
  - A soft light follows the mouse inside each world.
  - Light parallax depth.
  - Magnetic "Enter the lab" and "Open Exam Central" buttons.
  - Numbers count up when they come into view.
- **Keyboard:** press 1–4 to jump to a lab, then Enter.
- **Physics transition:** the screen fills with teal light, a prism fans out a spectrum, then the real Physics lab opens. It opens through the original Physics button, so `openLab('physics')` runs exactly as before.
- **Effects switch:** Full / Lite in the Aa menu, desktop only. It is saved under a new key, `pucFx`; the opening-sequence key is `pucFxIntro`. Lite keeps the design but turns off background animation, parallax and the opening sequence.
- **Reduce motion** (the system setting or the site's own toggle) always wins: no loops, no opening sequence, and Physics opens immediately.
- **New file `desktop-fx.js`:**
  - It is loaded with a guarded dynamic import only when the desktop media query matches. Phones and tablets never request it, and this was confirmed in the network log.
  - It is not in the service worker's install list; it is cached the first time a desktop browser loads it.
  - If the window shrinks below the desktop size, the effects stop and clean up.
- **Offline cache** is now `puc2-app-v12`.

Not changed: the labs (byte-for-byte the same as Phase (a)), `openLab()`, mobile and tablet layouts, Exam Central, search, Drive, Chill Room and saved data.

**Tests run on this build:**

| Test | Result |
|---|---|
| Desktop effects, network log, Full/Lite, reduced motion, resize, Physics transition | 37 / 37 |
| Portal | 102 / 102 |
| Search | 48 / 48 |
| Share links | 21 / 21 |
| Stars and phone bar | 18 / 18 |
| All 4 labs open | 0 errors |
| Quick checks | 0 errors |
| PWA offline | Pass |
| Accessibility (axe-core) | 0 violations |


## Phase (a): bug fixes (24 Dec 2026)
- **Physics without 3D (WebGL off or unsupported):** the lab used to show a blank screen. It now shows a short note, and the steps, diagram, readings, table, graph and calculation all work. This is a new add-on file, `lab/js/nogl.js`. It does nothing on phones that support 3D.
- **Exam pages on 360 px phones:** long text made the page wider than the screen. It now wraps.
- **Physics 3D view on phones:**
  - One-finger up/down now scrolls the page instead of being trapped. Side-to-side still rotates, and pinch still zooms.
  - The first-time help box no longer covers the camera buttons.
- **Physics with the phone held sideways:** the step bar (Previous / Next) stays on screen, and the 3D view uses the screen height.
- **Touch targets of at least 44 px on touch screens:**
  - Website: header icons, share and save stars, filter chips, back links and calendar links.
  - Physics: header buttons, mode bar, camera buttons, step bar and sliders.
  - Chemistry, Computer Science and Biology: buttons and tabs (CSS only).
- **Scrolling tab bars** (Physics mode bar and camera bar, and the Chemistry, CS and Biology section tabs) now fade at the edge, so it is clear there is more to swipe to.
- **Physics stats tiles** use three columns on small phones instead of four cramped ones.
- **CS lab:** "Python: could not start" now says "Python could not start — it needs internet the first time".
- **Offline cache** is now `puc2-app-v11`.

**What changed inside the labs:** only additions (CSS blocks and the Physics `nogl.js` add-on), plus one message text in the CS lab. No experiment logic, readings, marks, questions or saved progress were changed. This was checked with a line-by-line comparison.

**Tests run on this build:**

| Test | Result |
|---|---|
| Physics, all 15 experiments | All results match the true values |
| Portal | 102 / 102 |
| Search | 48 / 48 |
| Share links | 21 / 21 |
| Stars and phone bar | 18 / 18 |
| All 4 labs open | 0 errors |
| PWA offline | Pass |
| Accessibility (axe-core) | 0 violations |
| No-WebGL Physics: steps advance | Pass |
| Phone landscape: step bar visible | Pass |
| Sideways scrolling at 360, 768 and 1440 px | None |
