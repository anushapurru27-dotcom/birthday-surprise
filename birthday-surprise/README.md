# Birthday Surprise (Next.js)

Flow: tap to open -> "For You" (5 sec) -> Birthday slide -> Career slide -> Memories slide, with music.

## 1. Add your files

- Song: put an mp3 in `public/` and name it `song.mp3` (or change the name in `data/content.js`).
- Photos: put them in `public/photos/` as `1.jpg`, `2.jpg`, ... (keep each under ~500 KB so it loads fast on mobile).

## 2. Edit the text

Open `data/content.js` and change the name, messages, captions and photo list.

## 3. Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000 (on your phone, use your computer's local IP on the same Wi-Fi).

## 4. Deploy to Vercel

Option A (easiest): push this folder to a GitHub repo, then on vercel.com click
"Add New > Project", import the repo and press Deploy.

Option B (CLI):

```bash
npm i -g vercel
vercel --prod
```

Vercel gives you a URL like `https://your-project.vercel.app`. Send that to your friend.
