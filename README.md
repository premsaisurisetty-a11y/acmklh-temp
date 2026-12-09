# ACM KLH Bachupally: Official Student Chapter Websitee

Multi-page website for the ACM Student Chapter, KL University, Bachupally Campus, Hyderabad.

## Run it
Open `index.html` in a browser, or (better, so every page works exactly as when hosted) run a local server
in this folder, e.g. `python -m http.server`, and visit http://localhost:8000.
Deploy by pushing to GitHub Pages, Netlify or Vercel. Three.js and Google Fonts load from the internet.

## Pages
| File | What's on it |
|---|---|
| `index.html` | 3D opening, 3D story, Flagship initiatives, chapter figures, ACM India award, next-up countdown, featured events, photo collage, join |
| `about.html` | About, programmes, interactive journey timeline |
| `events.html` | Countdown to the next event, search, Past / Present / Future filters, category and year filters, all events, posters |
| `event.html?id=…` | One event: two-paragraph write-up, details panel, countdown if upcoming, related events |
| `awards.html` | ACM India award with photos and press, regional programmes |
| `gallery.html` | Gap-free photo collage (click to enlarge) |
| `team.html` | Present / Previous team dropdown, 3D dice with LinkedIn, faculty |
| `contact.html` | Contact details and membership |

## Editing content (one file)
Everything about events and people lives in **`assets/data.js`**:
- **Add an upcoming event:** add an object to `EVENTS` with a future `start` date (use `2027-01-15T10:00` for an exact countdown).
  It appears automatically in the countdown, the Future filter and the 3D chart.
- **Finish a write-up:** replace the second paragraph in `body` and delete `pending: true`.
- **Team:** edit `TEAMS.present` / `TEAMS.previous`; put each person's profile URL in `linkedin`.
- **Faculty:** edit `FACULTY`.

Styles: `assets/site.css` (colours are the `:root` tokens at the top, all sampled from the logo).
Scripts: `assets/site.js` (shared), plus one per page (`home.js`, `about.js`, `events.js`, `event.js`, `team.js`).

## Folder
```
index.html  about.html  events.html  event.html  awards.html  gallery.html  team.html  contact.html
assets/     data.js, site.css, site.js, page scripts
img/        photos, posters, logo lockup
favicon.ico  favicon.png  apple-touch-icon.png
```
Contact: acmklh@gmail.com · Instagram @acm_klh · LinkedIn: klhbachupallyacm
