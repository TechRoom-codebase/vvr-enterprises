# Deployment Steps

The site is static: plain HTML, two CSS files, three small JS file, images and two videos. No build step, no server code, no database. Everything to publish is the contents of the `site/` folder.

## Before deploying
1. Open `site/contact.html` and replace `REPLACE_WITH_FORMSPREE_FORM_ID` in the form action with the real Formspree form ID (the part after `/f/` in the endpoint, see `pending tasks.md`). The ID is meant to be public in the HTML.
2. `site/sitemap.xml` and `site/robots.txt` use `https://vvrenterprises.com`. Change them only if the domain changes.
3. Test locally (see below).

## Test locally
```
cd "C:\Users\techr\TechRoom\vvr enterprises\site"
python -m http.server 8000
```
Open http://localhost:8000. From a phone on the same Wi-Fi use `http://<this-pc-ip>:8000`. Stop with Ctrl+C. Opening `site/index.html` directly also works.

## Deploy (choose any static host)
Upload the contents of `site/` (not the folder itself) so that `index.html` is at the web root.

- **Cloudflare Pages**: create a project, choose direct upload (drag and drop the `site` folder), leave the build command empty and the publish directory as the folder root. Add the custom domain in the host's dashboard.

## Domain and HTTPS
The main address is `vvrenterprises.com`. Point its DNS to the host as the host's dashboard instructs, and redirect `www.vvrenterprises.com` to `https://vvrenterprises.com`. Enable HTTPS (automatic on Cloudflare Pages, free SSL on most shared hosts).

## After deploying
- Submit a test enquiry through the Contact form and confirm it reaches the domain inbox (check spam).
- Check all 5 pages and the mobile menu on a real phone.
- Confirm both Services videos play and that the page does not shift when playback starts.

## Updating the site later
Edit the HTML files in `site/` and re-upload the changed files. The header and footer are repeated in each of the five pages, so a nav or footer change must be made in all five. Replacing a project photo: keep the file name and size (about 1200px on the long edge, JPEG) to stay light.

## Payload notes
Styles and script are about 8 KB combined. Photos are resized JPEGs (about 40 to 255 KB each) and lazy loaded. The two videos (4.4 MB and 8.6 MB) use `preload="metadata"`, so only their headers and first frame load until played. Their boxes have fixed aspect ratios (848x478 and 478x850) so nothing moves when they load or play. Use a host that supports HTTP range requests (all listed hosts do); Python's `http.server` does not, so seeking inside a video will not work in local testing.
