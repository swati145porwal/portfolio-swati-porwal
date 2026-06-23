# Swati Porwal — Portfolio (v2)

Static portfolio site for [portfolio-swati-porwal.netlify.app](https://portfolio-swati-porwal.netlify.app).

## Stack

- HTML + CSS + vanilla JS (no build step)
- Hosted on [Netlify](https://www.netlify.com/)
- Case studies in `case-studies/`

## Local preview

```bash
# Any static server, e.g.:
python3 -m http.server 8080
# Open http://localhost:8080
```

## Git workflow

```bash
git status
git add -A
git commit -m "Describe your change"
git push
```

## Deploy

### Option A — Continuous deploy (recommended)

1. Push this repo to GitHub.
2. In [Netlify](https://app.netlify.com/) → **portfolio-swati-porwal** → **Project configuration** → **Build & deploy** → **Link repository**.
3. Select the GitHub repo and branch (`main`). Build command: *(leave empty)*. Publish directory: `.`
4. Every `git push` to `main` deploys automatically.

`netlify.toml` already sets `publish = "."`.

### Option B — Manual CLI deploy

```bash
netlify deploy --prod --dir .
```

Requires [Netlify CLI](https://docs.netlify.com/cli/get-started/) and `netlify link` to the site.

## Project layout

```
├── index.html, projects.html, about.html, contact.html
├── styles.css, scripts.js, favicon.svg
├── case-studies/          # Billing, EV app, Fridge Chef, TaskQuest
├── images/
├── scripts/               # Dev utilities (screenshot capture)
└── Swati_Porwal_Resume.pdf
```

## Adding a project

1. Add a card in `projects.html` (with optional `id` for deep links).
2. Add a homepage work card in `index.html` if featured.
3. Add a case study in `case-studies/` using `case-study.css` + the shared topbar/footer pattern.
