# 🌱 NICU Village

**For every family navigating the NICU. Resources, milestones, community, and connection — built by parents who've been there.**

---

## What is NICU Village?

NICU Village is a free, open-source companion app for families in the NICU. It was built by a NICU parent who dreamed about making the NICU experience less lonely.

### Features
- 🗺 **Resource finder** — Searchable directory of verified national resources: Ronald McDonald House, PSI, HMBANA milk banks, financial aid, mental health, and more
- ⭐ **Milestone tracker** — Corrected-age milestones with progress tracking and printable memory card
- 🤝 **Community** — Parent meetups, discussion boards, mentor matching, graduate stories, and PSI webinar calendar
- 🍕 **Give & Donate** — Milk bank connections, baby clothes drives, NICU wish lists, family sponsorship, and pizza party hosting kit

---

## 🚀 Deploy to Vercel in 5 minutes

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: NICU Village"
git remote add origin https://github.com/YOUR_USERNAME/nicu-village.git
git push -u origin main
```

### 2. Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click **"Add New Project"**
3. Import your `nicu-village` repository
4. Vercel auto-detects Create React App — just click **"Deploy"**
5. Your app is live at `nicu-village.vercel.app` in ~60 seconds

### 3. Add a custom domain (optional)

1. Buy `nicuvillage.org` on [Namecheap](https://namecheap.com) (~$12/yr)
2. In Vercel: Project → Settings → Domains → Add domain
3. Follow the DNS instructions — takes ~10 minutes to propagate

---

## 🛠 Local development

```bash
# Install dependencies
npm install

# Start dev server
npm start

# Build for production
npm run build
```

---

## 📁 Project structure

```
nicu-village/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.js + Navbar.module.css
│   │   ├── ResourceCard.js + ResourceCard.module.css
│   │   └── MilestoneCard.js + MilestoneCard.module.css
│   ├── pages/
│   │   ├── Home.js + Home.module.css
│   │   ├── Resources.js + Resources.module.css
│   │   ├── Milestones.js + Milestones.module.css
│   │   ├── Community.js + Community.module.css
│   │   └── Donate.js + Donate.module.css
│   ├── data/
│   │   ├── resources.js      ← Add new resources here
│   │   ├── milestones.js     ← Add new milestones here
│   │   └── events.js         ← Add upcoming events here
│   ├── App.js
│   ├── App.module.css
│   ├── index.js
│   └── index.css             ← Design tokens (colors, fonts)
└── package.json
```

---

## 🤝 Contributing

NICU Village is open source and community-driven.

**To add a resource:**
1. Open `src/data/resources.js`
2. Add your resource to the array following the existing format
3. Submit a pull request

**To report a broken link or outdated info:**
Open a GitHub Issue with the resource name and correct URL.

---

## 💛 Built with love

> *"We dreamed about doing this while our kiddo was in the NICU. We just wanted everyone to feel less alone."*

Built by a NICU family from Colorado Springs. If this helped you, consider hosting a pizza party at your NICU.

---

## License

MIT — free to use, fork, and build upon. If you build something with this, we'd love to hear about it.
