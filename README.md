# UPLIT Website

A static website for UPLIT — AI integration, generative web, ML models, and agentic AI engineering, with fullstack (Angular/React/Node) as the supporting layer. No build step, no framework, no dependencies. Open it, edit it, host it.

## 1. Folder structure

```
uplit-website/
├── index.html          ← the whole page (structure + content)
├── css/
│   └── styles.css      ← all visual styling (colors, layout, fonts, animation)
├── js/
│   └── main.js          ← typing effect, service switcher + data, scroll reveal, mobile menu
├── assets/
│   ├── uplit-mark.png  ← the LT monogram, cropped from your logo file with a transparent background
│   └── favicon.png     ← same mark, used for the browser tab
└── README.md            ← this file
```

Keep this folder structure exactly as-is — `index.html` references files with relative paths like `css/styles.css`. If you rename or move folders, update those paths in `index.html` too.

## 2. How to view it locally (before deploying)

1. Double-click `index.html` — it opens directly in your browser and the site works fully (logo, animation, typing effect, service switcher).
2. To test it more like a real server, run: `python3 -m http.server 8000` (then visit `http://localhost:8000`) or `npx serve .`.

## 3. How to edit content

- **Text on the page**: edit directly inside `index.html` — everything is plain, readable text.
- **Colors**: open `css/styles.css`, look inside `:root { ... }`. The palette is pulled directly from your logo:
  - `--bg` — page background (near-black navy)
  - `--text` — main text color
  - `--blue` / `--blue-light` / `--blue-deep` — the accent gradient, sampled from the "T" in your logo
  - `--navy` — the dark tone sampled from the "L" in your logo
  - Change these once and they update everywhere.
- **Services offered**: open `js/main.js` and find the `services` object near the top. Each key (`aiapps`, `genweb`, `mlmodels`, `agentic`) has a title, description, bullet list, tags, and a short illustrative code snippet.
- **Rotating hero words**: edit the `typeWords` array at the top of `js/main.js`.
- **Contact email**: search `uplitinfratech@gmail.com` in `index.html` — it appears in two places (top and bottom CTA). Update both if it changes.
- **Logo**: `uplit-mark.png` was cropped and background-removed from the logo image you shared (LT monogram only — the "INFRA TECH" wordmark and the three-vertical framing from that image were left out, since they reflect an earlier, broader positioning than the AI-first site). If you get a cleaner source file later, swap it in with the same filename.

## 4. How to deploy it

### Option A — Netlify (easiest)
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag the entire `uplit-website` folder onto the page.
3. Netlify gives you a live URL in seconds. Connect a custom domain later from **Domain settings**.

### Option B — Vercel
1. Create a free account at [vercel.com](https://vercel.com).
2. Install their CLI (`npm install -g vercel`) or drag-and-drop the folder in their dashboard's "Add New Project" flow.
3. Deploy.

### Option C — GitHub Pages
1. Create a new repository, e.g. `uplit-website`, and upload all files (keep the folder structure).
2. **Settings → Pages** → source branch `main`, folder `/root`.
3. Publishes at `https://<your-username>.github.io/uplit-website/`.

### Option D — Traditional hosting (GoDaddy, Hostinger, Bluehost, etc.)
Upload the contents of `uplit-website` (not the folder itself) into your site's root folder (`public_html` or `www`), making sure `index.html` sits at the top level.

## 5. Connecting a custom domain

Buy a domain, then add it under your host's **Domain settings** — they'll give you DNS records (`A` or `CNAME`) to add at your registrar. Takes minutes to set up, up to 24–48 hours to fully activate.

## 6. Ongoing maintenance checklist

- Test locally (open `index.html`) after any edit, before re-deploying.
- If deployed via Netlify/Vercel connected to GitHub, pushing to the repo auto-redeploys.
- Keep a backup of this folder, ideally in a GitHub repository.
- If "Start a project" stops opening an email client, check the email in `index.html` still reads exactly `mailto:uplitinfratech@gmail.com`.
