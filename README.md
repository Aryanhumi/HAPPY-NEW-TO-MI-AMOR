# New Year 2027 Gift Website

A polished, responsive, midnight-and-gold New Year gift website you can customize with your own photos, memories, and letter—then publish for free on **GitHub Pages**.

## Folder Structure

```text
new-year-gift-site/
├── index.html          # Main page layout, greeting, letter & flip cards
├── style.css           # Midnight & champagne-gold styling and animations
├── script.js           # Photos, timeline memories, wish jar & interactive effects
├── images/
│   ├── hero-bg.png     # Hero banner background
│   ├── memory-coffee.png
│   ├── memory-sparklers.png
│   └── memory-roadtrip.png
└── README.md           # This guide
```

## Step 1: Customize With Your Own Photos & Words

1. **Replace Photos:** Put your own photos inside the `images/` folder (e.g., `photo1.jpg`, `photo2.jpg`, `photo3.jpg`). Keep file names lowercase with no spaces.
2. **Update Gallery & Memories:** Open `script.js` in any text editor (VS Code or Notepad) and edit:
   - `GALLERY_ITEMS`: update `src`, `title`, `date`, and `caption`.
   - `MEMORIES`: update your favorite moments and categories (`cozy`, `adventures`, `laughs`).
   - `WISHES`: customize the New Year wishes in the wish jar.
3. **Update Her Name & Letter:** Open `index.html` and search for `<!-- EDIT HERE -->`. Update:
   - The page title and hero greeting (`My Dear Friend`).
   - The heartfelt letter inside the `#letter-opened` section.
   - The 4 flip cards inside `#adore`.
   - Your signature at the bottom of the letter and footer.

> **Tip:** To test locally before publishing, just double-click `index.html` to open it in Chrome, Edge, or Safari!

## Step 2: Publish Free on GitHub Pages (5 Minutes)

1. Go to [github.com](https://github.com) and sign in (or create a free account).
2. Click the **+** icon in the top right &rarr; **New repository**.
3. Give it a name like `happy-new-year-2027` (set visibility to **Public** so GitHub Pages works on the free plan). Do not check any extra options. Click **Create repository**.
4. Click **uploading an existing file**.
5. Drag and drop `index.html`, `style.css`, `script.js`, and the `images` folder right into the upload area.
6. Scroll down, type `Initial New Year gift` in the commit box, and click **Commit changes**.
7. Go to your repository's **Settings** tab &rarr; **Pages** (in the left sidebar).
8. Under **Build and deployment &rarr; Source**, select **Deploy from a branch**.
9. Under **Branch**, choose `main` and `/ (root)`, then click **Save**.
10. Wait 1–2 minutes and refresh the **Pages** screen. GitHub will show your live shareable link:
    `https://<your-username>.github.io/happy-new-year-2027/`

Send that link to her on New Year's Eve!
