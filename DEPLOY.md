# Deploying to Render (public link)

This is a 100% static site (HTML + CSS + JS + assets). No backend, no build step.

## One-time setup
1. Create a free GitHub account at github.com and a new empty repository, e.g. `rainbow-crystal-comic`. Do NOT add a README/license to it.
2. Push this folder:

```
cd <this-folder>
git add .
git commit -m "Little Good Choices - interactive comic"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/rainbow-crystal-comic.git
git push -u origin main
```

(When it asks for credentials, log in with your GitHub account. On Windows you can also drag-and-drop the folder onto github.com instead of using git.)

## Deploy on Render
1. Go to render.com and sign up (free plan is enough).
2. Click "New" -> "Static Site".
3. Connect your GitHub account and pick the `rainbow-crystal-comic` repo.
4. Leave the defaults:
   - Root Directory: (blank - files are at the repo root)
   - Build Command: (blank - no build needed)
   - Publish Directory: (blank - defaults to root)
5. Click "Deploy". In ~30s you get a link like
   `https://rainbow-crystal-comic.onrender.com` (or your custom subdomain).

That link works for anyone - just share it. No account needed to visit.

## Notes
- Free static sites on Render sleep after inactivity; the first visit after idle may take a few seconds to wake. Fine for a class demo, but tell kids "it may take a moment to open" if it's sluggish.
- If you update the site later, just re-push to GitHub and Render redeploys automatically.
- Alternative hosts that also work: Vercel, Netlify, or GitHub Pages - same "push and get a link" flow.
