# 🌸 Jyothika's Surprise Website

A magical, dreamy pink surprise website built for your best bestie Jyothika.

---

## 📁 Folder Structure

```
jyothika-surprise/
├── index.html        ← main website file
├── style.css         ← all styles & animations
├── script.js         ← all logic & interactions
├── images/           ← PUT HER PHOTOS HERE
│   ├── photo1.jpg
│   ├── photo2.jpg
│   ├── photo3.jpg
│   ├── photo4.jpg
│   ├── photo5.jpg
│   └── photo6.jpg
└── README.md         ← this file
```

---

## 🖼️ Step 1 — Add Her Photos

1. Open the `images/` folder
2. Add **6 photos** of Jyothika
3. Rename them exactly as:
   - `photo1.jpg`
   - `photo2.jpg`
   - `photo3.jpg`
   - `photo4.jpg`
   - `photo5.jpg`
   - `photo6.jpg`

> ✅ Tip: Use `.jpg` or `.jpeg` files. If you have `.png` files, either rename them to `.jpg` OR update `script.js` (line 8–15) to match the filenames exactly.

---

## 👀 Step 2 — Preview Locally in VS Code

1. Open the `jyothika-surprise` folder in **VS Code**
2. Install the **Live Server** extension (search "Live Server" in Extensions tab)
3. Right-click `index.html` → click **"Open with Live Server"**
4. It will open in your browser at `http://127.0.0.1:5500`

---

## 🚀 Step 3 — Deploy to GitHub Pages (Free Hosting)

### First time setup:

1. Go to [github.com](https://github.com) and **create a free account** if you don't have one

2. Click **"New repository"** (the green button)

3. Name it: `jyothika-surprise` (or anything you like)

4. Set it to **Public**

5. Click **"Create repository"**

### Upload your files:

**Option A — Drag & Drop (easiest):**
1. Open your new repository on GitHub
2. Click **"uploading an existing file"** link
3. Drag your entire `jyothika-surprise` folder contents into the browser
4. Scroll down → click **"Commit changes"**

**Option B — Using Git in VS Code terminal:**
```bash
git init
git add .
git commit -m "surprise for jyothika 🌸"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/jyothika-surprise.git
git push -u origin main
```

### Enable GitHub Pages:

1. Go to your repository on GitHub
2. Click **Settings** (top menu)
3. Scroll down to **"Pages"** (left sidebar)
4. Under **"Branch"** → select `main` → click **Save**
5. Wait 1–2 minutes
6. Your website will be live at:

```
https://YOUR_USERNAME.github.io/jyothika-surprise/
```

> 🎉 Copy that link and send it to Jyothika as a "surprise" message — she won't know what hit her!

---

## ✏️ Want to Customize?

| What to change | Where |
|---|---|
| Her name | `index.html` — search "Jyothika" |
| Final message | `index.html` — find `final-quote` section |
| Number of photos | `script.js` — edit the `photos` array (lines 8–15) |
| Footer text | `index.html` — find `site-footer` |
| Colors | `style.css` — edit the `:root` variables at the top |

---

## 💕 Made with love

> *made by your student 😂*
