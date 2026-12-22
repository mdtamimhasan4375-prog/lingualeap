# LinguaLeap

A complete, realistic language-learning platform website for a fictional
Bangladesh company (Dhaka HQ, prices in taka), built as static HTML/CSS/JS
for GitHub Pages. Bright coral/violet/teal design on warm off-white with
rounded cards, chunky buttons and a zig-zag lesson path; light/dark theme
toggle; fully phone-responsive.

## Pages
- `index.html` — hero with language picker, stats, popular courses, how it
  works, tutor preview, testimonials, pricing preview, FAQ preview, CTA
- `languages.html` — 12 courses (IELTS, spoken English, JLPT, TOPIK, Goethe,
  DELF, DELE, CELI, Arabic, HSK, business English, kids) with search,
  level/category filters, sorting, favourites and a curriculum detail modal
  with enrolment
- `learn.html` — interactive lesson path (4 units, 12 nodes) with a playable
  quiz engine: multiple-choice, match-pairs and word-bank sentence building,
  hearts, XP, progress bar and a lesson-complete screen; progress, streak
  and XP persist in localStorage
- `placement.html` — 10-question placement test with a CEFR A1–C1 result and
  a recommended course
- `tutors.html` — 8 tutors, filterable by language and searchable, with
  trial-session booking (date + time slots, taken slots disabled)
- `pricing.html` — Basic/Plus/Pro plans with monthly/yearly toggle, promo
  codes (LEAP20, STUDENT10, NEWYEAR25, WELCOME15), plan comparison table and
  checkout by bKash, Nagad or card with full validation
- `dashboard.html` — XP, streak calendar, lessons completed, enrolled
  courses with progress, saved courses, tutor bookings (cancellable),
  payments table, achievements and settings
- `login.html`, `signup.html`, `forgot.html` — account system with a
  verification-code password reset
- `about.html`, `contact.html`, `faq.html` — story and values, validated
  contact form, searchable FAQ accordion

## Front-end systems (localStorage)
Accounts (password kept only as a salted SHA-256 hash in the browser, never
sent anywhere), login/logout session, favourites, lesson progress/XP/streak,
placement result, tutor bookings, orders/enrolments, settings, contact
messages and newsletter sign-ups — all persist after reload. Toast
notifications confirm every action; every button and link works.

## Images
18 photographs downloaded from Pexels under the Pexels License into
`images/` (no hotlinking). File, subject, source URL and license for each
are recorded in `images/SOURCES.md`.

## Run locally
Open `index.html` in a browser, or serve the folder with any static server.
