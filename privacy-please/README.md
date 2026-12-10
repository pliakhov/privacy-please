# Privacy Please! ★
An independent digital privacy policy literacy toolkit for teens aged 13–17. Inspired by GeoCities, 1990s personal homepages and early-2000s kids' sites; original artwork, no copied assets.

## Run locally
Requires Node.js 22 (recommended; the GitHub Actions workflow also uses Node 22).

```sh
npm install
npm run dev
```
Open the URL Vite prints. To build: `npm run build`; to preview the build: `npm run preview`. Deploy the `dist/` directory to a static host (Vercel, GitHub Pages, Netlify). Hash navigation and relative asset URLs avoid server-side route configuration.

## Publish to GitHub Pages (VS Code)

The deployment workflow is already included at `.github/workflows/deploy.yml`. No additional dependencies, secrets, custom domain, or backend are required. The Vite `base: './'` setting supports arbitrary repository names, and the application uses hash navigation (e.g. `#faces`).

1. Extract this ZIP, and open the inner `privacy-please` folder (the one containing `package.json`) in VS Code.
2. In the terminal, run `npm install` and `npm run build`. Commit the generated `package-lock.json` along with the source files. Do not commit `node_modules` or `dist`.
3. In Source Control (`Ctrl+Shift+G`), choose **Publish to GitHub**, sign in, and publish a public repository named `privacy-please` (or another name). If needed, use the Command Palette (`Ctrl+Shift+P`) to find the publish command. Ensure the default branch is `main` and the `.github` directory is included in the commit.
4. On GitHub, open the repository, go to **Settings → Pages**, and under **Build and deployment → Source**, select **GitHub Actions**. There is no need to create a separate workflow from a template.
5. Open **Actions → Deploy Privacy Please to GitHub Pages → Run workflow**, select `main`, and click **Run workflow**. If the first automatic run failed because Pages had not been enabled, this starts a fresh run.
6. When the workflow succeeds, visit **Settings → Pages** for the actual URL (typically `https://YOUR_USERNAME.github.io/privacy-please/`). Test the homepage, navigation and the interactive activities, including `#faces`.
7. For future updates, commit and push changes to `main`. The included workflow automatically builds and publishes them.

The workflow installs with `npm ci` when `package-lock.json` exists and otherwise falls back to `npm install`, builds `dist/`, and publishes that folder using the official GitHub Pages actions. On GitHub Free, use a public repository. The workflow assumes the `main` branch; if you use a different branch, update the workflow's `push.branches` setting accordingly.

Official documentation: https://vite.dev/guide/static-deploy.html#github-pages and https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages

## Project structure
- `src/App.js` — React components and interactive games (React.createElement syntax).
- `src/data.js` — game scenarios, policy questions and citations.
- `src/style.css` — handcrafted responsive retro design.
- `src/main.js` — React 18 entry point.
- `index.html` — Vite HTML entry.

## Assignment alignment
Audience: teens aged 13–17. Issue: context collapse and the privacy implications of unexpected audiences, temporal resurfacing, data inference, and information redistribution. Learning objectives: describe context collapse, recognize privacy as appropriate information flow, identify the benefits and costs of virality, read privacy policy clauses, and identify organizational responsibilities. Sources and media case are linked in the toolkit. The view counts, comments, policy and AI outcomes are scripted fictional examples. No accounts, telemetry, cookies, persistent storage, remote fonts or embeds are implemented. Hosting may have access logs.

## Validation note
The environment used to create the files could not access the npm registry; `npm install` and the Vite production build must be run locally. JavaScript syntax checks passed. All seven pages and five activities were smoke-tested in Chromium using the same components and a locally available React 16 runtime; the mobile homepage also passed an overflow check. The declared React 18/Vite build itself has not been verified. 

### Context collapse in action (Mission 02)

A synopticon-inspired interactive illustration replaces the previous watchtower. A single fictional post is surrounded by four independently toggled audience groups. The crowd increases or decreases with the contexts selected; friends have four illustrative viewers, family three, teachers two, and strangers twelve. The figures are original inline SVG components styled with CSS. Go viral reveals every group. The activity distinguishes crowd size from the convergence of previously separate contexts. No external assets, additional dependencies, or personal information are needed.

## GitHub Pages edition (v5)
Deployment configuration and documentation added; the v4 application source and educational content are unchanged. JavaScript syntax and workflow structure were checked. A fresh npm install could not complete in the packaging environment because registry DNS resolution failed, so the Vite production build and actual Pages deployment remain unverified.


## Optional soundtrack — 8 Bit Surf

The retro Cyber Jukebox is mounted once in the shared sidebar, so playback continues as visitors switch between toolkit pages. Music attempts to autoplay at 20% volume on page load, loops continuously, and has a volume control and an off button. If the browser blocks audible autoplay, playback is retried on the first click or keypress outside the player; visitors can also select MUSIC ON. Some mobile browsers may use device-level volume instead of the slider. The audio is served locally from the same website; there is no external player or tracking. No listening preferences are stored.

1. Download the full-length MP3 from [8 Bit Surf by David Renda](https://www.fesliyanstudios.com/royalty-free-music/download/8-bit-surf/568).
2. Rename the file `8-bit-surf.mp3` and place it in `public/music/`.
3. Run `npm run dev` and check autoplay at 20% volume; if the browser blocks it, click the page or select MUSIC ON. For production, run `npm run build` and verify the MP3 is present in `dist/music/`.
4. Commit/push the updated files using the existing GitHub Pages workflow, subject to the music license. Do not distribute the track as a standalone download or claim ownership; verify with the rights holder if you are unsure about including the MP3 in a public source repository.

The audio itself is not included in this archive. Fesliyan Studios permits noncommercial educational background music use with credit and permits looping; see the [music policy](https://www.fesliyanstudios.com/policy). The credit appears in the player and on the Cool Links & Stuff page, with links to the official track, studio and policy. See [MUSIC-CREDITS.md](MUSIC-CREDITS.md). The track remains the property of its rights holder and is not licensed as project source code. Commercial use requires a separate license obtained via donation.

### Detective mascot

The selected retro cartoon Detective P image is bundled at `public/images/detective-p.png` and used in the masthead and home welcome panel. It loads locally with a relative path for GitHub Pages.

### Copyright notice

The footer identifies this as an educational-only website and limits its copyright notice to original materials. Third-party materials, including the 8 Bit Surf recording, remain the property of their respective copyright holders. See `MUSIC-CREDITS.md` for the music attribution and usage conditions.

### v16 — Paper-aligned lessons

Six new lesson panels adapt the context collapse paper into accessible educational activities: historical foundations, imagined audiences and disclosure strategies, intentional and unintentional collapse, archival persistence, AI context mixing and rot, and contextual integrity. The existing seven routes and the original activities remain. All scenario data is fictional and the AI demonstrations are scripted. The resource list includes boyd (2002), Davis and Jurgenson (2014), and the Moss et al. (2026) preprint. The Goffman citation follows the 1956 edition used in the paper.
