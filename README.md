# ACM KLH Bachupally: Official Student Chapter Website

Homepage for the ACM Student Chapter, KL University, Bachupally Campus, Hyderabad.

## Run it
Open `index.html` in Chrome, Edge or Firefox. The page loads Three.js r128 (cdnjs) and Google Fonts
from the internet; photos and posters load from the `img/` folder next to it, so keep the two together.

Deploy: push this folder to GitHub and turn on GitHub Pages, or drag it into Netlify or Vercel.

## What's on the page
- **Opening:** "ACMKLH" built from 3D cubes in the exact logo colours (sky-blue A and C,
  crimson K and L, the logo's gradients on M and H). Scroll to burst the cubes and enter.
- **3D story:** the ACM cubes rearrange into a 3D chart of all 50 chapter events
  (one cube per event, hover for details), then spell KLH.
- **Sections:** About and milestones, programmes, featured events with photos, events by year,
  photo gallery (click to enlarge), 2026 event posters, ACM India award with photos,
  flagship initiatives, leadership team, membership benefits, social links.
- **Colours:** every colour is sampled from the ACM x KLH logo.
- Works on phones (menu button, resized 3D), respects reduced-motion settings,
  and shows a text fallback when WebGL is unavailable.

## Editing content
| What | Where in `index.html` |
|---|---|
| Events (date, title, type, venue, attendance) | `EVENTS` array near the bottom |
| Team | `TEAM` array, just below `EVENTS` |
| Colours and fonts | `:root` tokens at the top of `<style>` |
| Gallery and posters | the `#gallery` and `.posters` blocks; images in `img/` |

## Folder
```
index.html
img/     photos, posters and the logo lockup
README.md
```

Contact: acmklh@gmail.com · Instagram @acm_klh · LinkedIn: klhbachupallyacm
