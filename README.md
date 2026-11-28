# ali-najjaramiri.github.io

Personal research website of Ali Najjar Amiri. Plain HTML/CSS/JS with no build step. GitHub Pages serves the files as they are.

## Put it online

1. On GitHub, create a **public** repository named exactly `ali-najjaramiri.github.io`.
2. Open the repo and click **Add file → Upload files**. Drag in everything *inside* this folder (not the folder itself), then click **Commit changes**.
3. Go to **Settings → Pages**. Under *Build and deployment*, choose **Deploy from a branch**, select `main` and `/ (root)`, then click **Save**.
4. After a minute or two the site is live at https://ali-najjaramiri.github.io

## What to fill in

Everything still to replace is highlighted on the page in a soft gold box. In the code, search for `placeholder`, `TODO` and `data-todo`.

| What | Where |
|---|---|
| Photo | Done: `assets/img/headshot.webp` |
| LinkedIn, Google Scholar, email | The `nav-profiles` list in each of the 5 HTML files (`index`, `publications`, `cv`, `bio`, `news`) |
| CV PDF | Save it as `assets/cv/Ali_Najjar_Amiri_CV.pdf` |
| About text | Top of `index.html` |
| Biography, short bio | `bio.html` |
| News | `index.html` (latest 3) and `news.html` (all) |
| Education, awards, talks | `cv.html` |

The sidebar is repeated in each of the 5 pages. If you change a link, change it in all 5.

## Add a project

In `index.html`, copy one whole `<article class="project" id="...">…</article>` block and paste it where you want it in the list. Then:

- Give it a new, unique `id`. Also change the matching `aria-labelledby`, `aria-controls`, `id="…-title"` and `id="…-more"`.
- Put images in `assets/img/projects/`. The lead image works best landscape and at least 1600 px wide. WebP, JPG and PNG all work.
- Text before **Read more** stays short. Everything inside `<div class="inner">` appears when the section is expanded.

A link like `index.html#tm-nanoholes` opens the page with that project already expanded.

## Colors and fonts

Theme colors are defined at the top of `assets/css/site.css`, with one block for dark and one for light. The fonts (Spectral and IBM Plex Sans, both under the SIL Open Font License) are self-hosted in `assets/fonts/`.

## Custom domain (later)

Buy the domain, then on GitHub go to **Settings → Pages → Custom domain** and enter it. Then add the DNS records GitHub lists at your registrar. GitHub creates the `CNAME` file for you.
