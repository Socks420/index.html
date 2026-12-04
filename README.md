# Hutchinson Lighting — website

Plain HTML/CSS/JS, no build tools, no framework, no monthly fee. You own every file.

## Pages
- `index.html` — Home (hero, four services, highlights slideshow)
- `services.html` — four services, each with its own anchor (`#design`, `#rentals`, `#timecode`, `#vj`)
- `work.html` — portfolio (Super Bowl spotlight, then one story per kind of work)
- `about.html` — short story, proof points, buttons
- `contact.html` — contact form + info
- `styles.css` — all design tokens and styling
- `script.js` — footer year, mobile menu, contact form, cursor trail
- `google-apps-script.gs` — the code that receives the contact form (pasted into Google, not uploaded to your site)

## To customize

**Colors** — top of `styles.css`, the `:root` block (`--laser-green`, `--laser-magenta`, `--laser-cyan`, `--laser-violet`). The cursor trail reads these too, so changing a color there changes the trail.

**Photos** — everything lives in an `images` folder next to the HTML files. Use lowercase names with no spaces (e.g. `drais.jpg`); some hosts treat `Drais.jpg` and `drais.jpg` as different files. Resize photos to about 1600px wide and save as JPG or WebP (a few hundred KB each) so pages load fast. Large PNGs are the usual cause of a slow site.

**Slideshows** — on Work and Home, copy a `<figure class="g-slide">` block inside a slideshow to add a photo. A story with one photo shows no controls.

**Cursor trail** — the settings are at the top of that section in `script.js` (`LAG`, `LIFE`, `MAX_WIDTH`, `GLOW`, `CYCLE_MS`). To remove it, delete that whole section. It only runs for a mouse on desktop, never on touch screens, and it switches off for visitors who have reduced motion turned on.

## Contact form (Google Workspace)

The form sends through a small Google Apps Script that runs on your Google account. Submissions arrive in your Workspace inbox, and you can also keep a running log in a Google Sheet.

1. In Google Sheets, create a new spreadsheet named "Website inquiries" (skip this step if you only want email).
2. In the sheet, choose **Extensions → Apps Script**.
3. Delete the starter code and paste in everything from `google-apps-script.gs`.
4. At the top, confirm `TO_ADDRESS` is the inbox you want inquiries sent to.
5. Click **Deploy → New deployment → Web app**. Set **Execute as: Me** and **Who has access: Anyone**, then **Deploy**. Approve the permission prompts when Google asks (it needs to send mail as you and edit the sheet).
6. Copy the **Web app URL**.
7. In `script.js`, paste it between the quotes: `var FORM_ENDPOINT = 'https://script.google.com/macros/s/.../exec';`
8. Upload the files and send yourself a test message from the live site.

Replies: the email's Reply-To is the visitor, so pressing Reply in Gmail answers them directly.
If you ever edit the script, use **Deploy → Manage deployments → Edit → New version** so the live URL picks up the change.

## Before you launch
- Replace the Instagram link in each page's footer (`href="#"` goes nowhere).
- Confirm `info@hutchinsonlighting.com` is a working Workspace mailbox.
- Add photos for the remaining placeholders (festival and tour captions, Super Bowl crew line).
- Send a test message through the contact form.

## Hosting on your domain
Any static host works:
- **Netlify** or **Vercel** — drag-and-drop this folder in their dashboard, then point your domain's DNS at them.
- **GitHub Pages** — push the folder to a repo, enable Pages, add your custom domain.

Once DNS is pointed, you can cancel Wix hosting (the domain itself is separate and stays yours).
