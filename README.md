# Sowmya & Prabhu Prudhvi Raj · Wedding Invitation

A luxury digital wedding invitation for **Kornepati Sowmya** and **Makke Prabhu Prudhvi Raj**:
Wednesday, 16 December 2026 · 10:15 AM IST.

The site opens on a sealed envelope. When a visitor taps it, the wax seal breaks, the flap opens in 3D, the card rises out and blooms into the site. The site has six sections: Home, Our Story, Invitation, Wedding, Reception and Countdown.

Built with **React + Vite**, **Lucide** icons and **Google Fonts** (Cormorant Garamond, Italiana, DM Sans).
It is a static site with no backend, ready for **GitHub Pages**.

---

## Run locally

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the production build
```

### Opening the file directly

The `index.html` in the project root is only the **source** template, so double-clicking it shows a blank page.
Open **`dist/index.html`** instead. The build step (`scripts/inline-build.mjs`) inlines all the JavaScript and CSS
into that one file, so it works when double-clicked from disk as well as on GitHub Pages.
Keep the `dist/images` folder next to it: the portraits load from there.
Fonts load from Google Fonts, so they need an internet connection.

## Deploy to GitHub Pages

1. Create a new repository on GitHub, for example `wedding-invitation`.
2. Push this project to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Wedding invitation website"
   git branch -M main
   git remote add origin https://github.com/USERNAME/wedding-invitation.git
   git push -u origin main
   ```
3. On GitHub, open **Settings → Pages**. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` builds and publishes the site on every push to `main`.
   You can also run it from the **Actions** tab with **Run workflow**. After a minute or two the site is live at:
   ```
   https://USERNAME.github.io/wedding-invitation/
   ```

### Why it works under any repository name

`vite.config.js` uses `base: './'`, so every CSS, JS and image URL is relative to `index.html`.
The build works at `https://USERNAME.github.io/ANY-REPO-NAME/`, at a domain root, or on a custom domain
with no edits. If you prefer an absolute base, build with `VITE_BASE=/your-repo/ npm run build`.

All navigation uses in-page section anchors, so there are no client-side routes that could 404 on GitHub Pages.

### Sharing tips

- `https://…/wedding-invitation/` opens with the envelope.
- `https://…/wedding-invitation/#reception` (or `#home`, `#our-story`, `#invitation`, `#wedding`, `#countdown`) skips the
  envelope and opens straight onto that section.

## Customising

| What | Where |
|---|---|
| Wedding date/time used by the countdown and calendar | `src/data/wedding.js` → `WEDDING_START_UTC` (stored in UTC: 10:15 IST = 04:45 UTC) |
| Google Maps links | `src/data/wedding.js` |
| Calendar (.ics) event text | `src/lib/calendar.js` |
| Colours, fonts, spacing | `src/styles/global.css` (`:root` tokens) |
| Envelope animation timing | `src/components/EnvelopeIntro.jsx` (`TIMELINE`) and `src/styles/envelope.css` |
| Our Story text and Bible verse | `src/data/story.js` → `STORY` |
| Bride and groom portraits | `public/images/` + `src/data/story.js` → `PORTRAITS` (see below) |
| Background music | See below |

### Our Story portraits

The bride and groom portraits are photos in `public/images/bride.jpg` and `groom.jpg`.
To replace them with other (for example higher-resolution) photos:

1. Put the two photos in `public/images/`, e.g. `bride.jpg` and `groom.jpg`. A 2:3 portrait (about 800 × 1200 px, under ~250 KB each) fits the arched frame best.
2. In `src/data/story.js`, change each `src` (e.g. `'images/bride.jpg'`) and update the `alt` text to describe the photo.
3. Run `npm run build`. Keep the `images` folder next to `dist/index.html` if you copy the site anywhere.

No component code needs to change. The story text in `STORY` is also meant to be personalised.

### Music

Music starts when a guest opens the invitation (taps the seal or "Skip intro"); guests who arrive on a section link hear it after their first tap.
The speaker button in the top bar mutes it, with a short "Tap to mute" hint the first time. A guest's mute choice is remembered on their device.
By default it plays an **original ambient hymn-like score generated live in the browser** (Web Audio API),
so there is no audio file and no licensing concern.

To use your own track instead, place a file you have the rights to in `public/` (e.g. `public/music.mp3`) and set
`MUSIC_FILE = 'music.mp3'` in `src/data/wedding.js`. If the file is missing, the player falls back to the built-in score.

## Project structure

```
index.html                     Fonts, meta tags, root element
vite.config.js                 Relative base path for GitHub Pages
.github/workflows/deploy.yml   Build + deploy to GitHub Pages
public/                        favicon.svg, .nojekyll, images/ (bride & groom portraits)
src/
  main.jsx, App.jsx            App shell, intro → site hand-off, navigation logic
  components/
    EnvelopeIntro.jsx          Cinematic envelope (seal, 3D flap, card, reveal, Skip intro)
    NavigationBar.jsx          Sticky nav, active section, mobile hamburger drawer
    HomeSection.jsx            1 · Hero
    OurStorySection.jsx        2 · Our Story (portraits, story, verse)
    InvitationSection.jsx      3 · Invitation card
    WeddingSection.jsx         4 · Ceremony
    ReceptionSection.jsx       5 · Reception
    CountdownSection.jsx       6 · Live countdown, calendar download, closing
    EventCard.jsx, SectionHeading.jsx, Footer.jsx, MusicPlayer.jsx, Ornaments.jsx
  data/wedding.js, story.js     Dates, venues, links, nav sections; Our Story text and portraits
  hooks/hooks.js               useCountdown, useActiveSection, useReveal, reduced motion
  lib/calendar.js              RFC 5545 .ics generation
  lib/ambientSynth.js          Original Web Audio score
  styles/                      global.css (design system + sections), envelope.css
```

## Verified behaviour

I tested the production build served from a sub-path (`/wedding-invite/`) to mimic GitHub Pages.
I tested at desktop (800×600), tablet (768×1024) and mobile (375×812):

- [x] Envelope appears centred on first load, with seal glint and ambient light
- [x] Clicking/tapping opens it; a second click during the animation is ignored
- [x] Sequence: seal breaks → flap opens → card rises → card presented → site revealed (≈8.3 s after the click)
- [x] Skip intro goes straight to the site
- [x] Six `<section>`s: `home`, `our-story`, `invitation`, `wedding`, `reception`, `countdown`
- [x] All six nav links scroll to their section; headings sit just below the sticky bar (top = 72 px)
- [x] Active nav item follows manual scrolling
- [x] Mobile hamburger opens, navigates, and closes after a selection; Escape also closes it
- [x] Countdown ticks every second and matches the expected UTC-based remaining time
- [x] Countdown shows `00:00:00:00` and a closing message after the wedding starts, and never goes negative
- [x] Both "Get Directions" buttons open the correct Google Maps search in a new tab
- [x] "Add Wedding to Calendar" downloads a valid `.ics` (CRLF, folded lines, 04:45Z → 08:30Z)
- [x] Music starts on opening the invitation; the speaker button mutes and unmutes it, and muting is remembered
- [x] No console errors, no horizontal scrolling on mobile, all assets load from relative paths
- [x] Deep links (`#countdown`) skip the envelope and land on the section

Accessibility: keyboard-operable envelope and controls, visible focus states, a skip link, ARIA labels,
`prefers-reduced-motion` support (the intro becomes a calm cross-fade), and AA-contrast text colours.
