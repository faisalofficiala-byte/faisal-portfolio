# Faisal Bhatti Portfolio

A static one-page portfolio built with Next.js, Tailwind CSS v3 and Framer Motion, for Cloudflare Pages.

## 1. Install Node.js 24

1. Go to https://nodejs.org and download the Windows installer for Node.js 24 LTS. Choose 24 even if a newer version is offered.
2. Run the installer with the default options.
3. Open a new Command Prompt and run:

```bat
node -v
npm -v
```

`node -v` should start with `v24`.

## 2. Check the project folder

The project lives in `C:\Projects\faisal-portfolio`:

```text
faisal-portfolio\
  app\          globals.css, icon.svg, layout.js, page.js, robots.js, sitemap.js
  components\   ClosingSections.js, Header.js, Hero.js, Reveal.js, Sections.js
  lib\          site-config.js
  public\
    images\     faisal-bhatti.png
  .gitignore
  .nvmrc
  jsconfig.json
  next.config.mjs
  package.json
  postcss.config.js
  README.md
  tailwind.config.js
```

`.nvmrc` should contain only `24`.

## 3. Add your photo

1. Save your real photo as `public\images\faisal-bhatti.png`.
2. The name must match exactly, in lowercase. Cloudflare treats `Faisal-Bhatti.PNG` as a different file.
3. It must be a real PNG. Renaming a JPG does not convert it.
4. A portrait shape close to 4:5 fits best. The whole photo is shown without cropping.
5. Try to keep it under 500 KB, because the site serves the file as it is.

## 4. Run the site on your laptop

In Command Prompt:

```bat
cd C:\Projects\faisal-portfolio
npm install
npm run dev
```

Open http://localhost:3000 in your browser. Press `Ctrl + C` in Command Prompt to stop.

`npm install` creates `node_modules` and `package-lock.json`. Keep `package-lock.json`.

## 5. Test the production build

```bat
npm run build
```

The build must finish without errors and create an `out` folder. Check that it contains:

- `index.html`
- `404.html`
- `robots.txt`
- `sitemap.xml`
- `images\faisal-bhatti.png`

To preview the built site:

```bat
npx serve@14.2.4 out
```

Type `y` if asked to install, then open the address it shows. Press `Ctrl + C` to stop.

## 6. Upload to GitHub

### Create the repository

1. Sign in at https://github.com.
2. Click **+** at the top right, then **New repository**.
3. Name it `faisal-portfolio`.
4. Choose **Public** or **Private**.
5. Do not add a README, .gitignore or licence.
6. Click **Create repository**.

### Upload the files

1. On the empty repository page, click **uploading an existing file**.
2. Open `C:\Projects\faisal-portfolio` in File Explorer.
3. Select only these items:
   - Folders: `app`, `components`, `lib`, `public`
   - Files: `.gitignore`, `.nvmrc`, `jsconfig.json`, `next.config.mjs`, `package.json`, `package-lock.json`, `postcss.config.js`, `README.md`, `tailwind.config.js`
4. Drag the selection onto the GitHub upload area. Dragging folders keeps their structure.
5. Wait for every file to finish uploading.
6. Enter the message `Add portfolio website`, keep **Commit directly to the main branch**, and click **Commit changes**.

Never upload `node_modules`, `.next` or `out`. They are generated files. The browser upload may not apply `.gitignore`, so leave them unselected yourself.

Check that the repository shows `package.json` at the top level, not inside another folder, and that `public/images/faisal-bhatti.png` is there.

## 7. Deploy on Cloudflare Pages

1. Sign in at https://dash.cloudflare.com.
2. Open **Workers & Pages** and click **Create application**.
3. Choose **Pages**, not Workers.
4. Choose **Import an existing Git repository**.
5. Connect GitHub, select `faisal-portfolio` and click **Begin setup**.
6. Enter these settings:

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Framework preset | Next.js (Static HTML Export) |
| Build command | `npx next build` |
| Build output directory | `out` |
| Root directory | leave blank |
| Environment variable | `NODE_VERSION` = `24` |

7. Click **Save and Deploy**.
8. Copy the address Cloudflare gives you, such as `https://something.pages.dev`.

## 8. Replace the site URL

Do this straight after the first deployment. Until then, the canonical link, social preview, structured data, robots file and sitemap use a placeholder.

1. Open `lib/site-config.js` on your laptop.
2. Replace `https://YOUR-PROJECT.pages.dev` with your real address, with no slash at the end.
3. Save the file.
4. On GitHub, open `lib/site-config.js`, click the pencil icon, make the same change and commit to `main`.
5. Cloudflare rebuilds automatically. Wait until the deployment shows success.

If you add a custom domain later, update `siteUrl` again.

## 9. Editing the site

| To change | Edit |
| --- | --- |
| Links, email, services, markets, experience, proof points | `lib/site-config.js` |
| WhatsApp number | `lib/site-config.js`, and the displayed number in `components/ClosingSections.js` |
| Hero text | `components/Hero.js` |
| Problems, concept campaigns, process | `components/Sections.js` |
| About text and FAQ | `components/ClosingSections.js` |

Some facts are also written into the text of `Hero.js`, `Sections.js` and `ClosingSections.js`, so check those when your details change.

The email button stays hidden while `email` is `""`.

For later updates, test with `npm run build`, then upload the changed file to the same folder on GitHub.

## 10. Final testing checklist

### Mobile and layout

- [ ] Check the live site on a real phone.
- [ ] In desktop Chrome, press `F12`, then `Ctrl + Shift + M`, and check widths of 320, 390, 768 and 1440 px.
- [ ] No sideways scrolling.
- [ ] Headings, buttons and cards are readable and do not overlap.

### Navigation and keyboard

- [ ] Services, Work, Process, About, FAQ and Contact each reach the right section.
- [ ] The mobile menu opens, closes after a link is tapped and closes with `Escape`.
- [ ] "See how I work" reaches the process section.
- [ ] "Back to top" works.
- [ ] `Tab` shows a visible focus outline, and the first press shows "Skip to content".
- [ ] FAQ questions open and close.

### Links

- [ ] WhatsApp buttons in the header, hero and contact section open a chat with +92 301 1456123.
- [ ] The message is already filled in.
- [ ] The Facebook Page link opens your page.
- [ ] The blog link opens your blog.
- [ ] No email button appears while email is empty.

### Photo and content

- [ ] Your photo loads, is not stretched and has alt text.
- [ ] Both roofing examples are labelled "Concept campaign".
- [ ] No claim on the page is out of date or wrong.

### Metadata

- [ ] The browser tab shows the correct title and roof favicon.
- [ ] View the page source and search for `YOUR-PROJECT`. There should be no matches.
- [ ] `/robots.txt` and `/sitemap.xml` show your real address.
- [ ] Test the page at https://validator.schema.org and check the Person data.
- [ ] Test the social preview with https://developers.facebook.com/tools/debug/

### Build

- [ ] `npm run build` finishes on your laptop.
- [ ] The latest Cloudflare deployment shows success.
- [ ] A made-up address, such as `/abc`, shows a 404 page.
- [ ] The browser console (`F12`) shows no errors.

## 11. Troubleshooting

| Problem | What to do |
| --- | --- |
| `npm` is not recognised | Close Command Prompt, open a new one, or reinstall Node.js 24. |
| PowerShell says scripts are disabled | Use Command Prompt instead. |
| `npm` cannot find `package.json` | Run `cd C:\Projects\faisal-portfolio`. Check the file is not named `package.json.txt`. |
| `npm install` fails | Check your internet connection and `node -v`. Delete `node_modules` and `package-lock.json`, then run `npm install` again. |
| Port 3000 is in use | Use the other address shown in Command Prompt. |
| Page has no styling | Check `tailwind.config.js`, `postcss.config.js` and the `globals.css` import in `app/layout.js`. Restart `npm run dev`. |
| `Unknown at rules` or `class does not exist` | Check `tailwindcss` is version 3.4.17 and that the config and CSS files were copied completely. |
| `Module not found` | Check the file name, capital letters and folder match section 2. |
| Font fails to download | `next/font/google` needs internet while building. Reconnect and build again. |
| Photo is missing | Check the path, lowercase name and `.png` extension. Look for `.png.png`. |
| Cloudflare cannot find `package.json` | Move the project files to the top level of the repository and keep Root directory blank. |
| Cloudflare uses the wrong Node version | Set `NODE_VERSION` to `24`, then retry the deployment. |
| Cloudflare finds no output | Set the output directory to `out` and check `output: "export"` in `next.config.mjs`. |
| Cloudflare asks for a deploy command | You are creating a Worker. Go back and choose Pages. |
| `npm ci` fails on Cloudflare | Run `npm install` locally and upload the new `package-lock.json` with `package.json`. |
