# John Nathaniel B. Munalem — Portfolio

An editorial minimalist personal portfolio built with **React**, **Vite**, and **Tailwind CSS**, featuring light/dark mode support, interactive project case study modals, custom architectural project previews, and direct contact form delivery via Web3Forms.

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Deploy to Vercel & Connect a Custom Domain

1. **Enable direct contact form emails (free, 30 seconds):**
   - Go to [web3forms.com](https://web3forms.com), enter `pepengjnas@gmail.com`, and copy the Access Key sent to your email.
   - Save it for Step 3 (or create a local `.env` file with `VITE_WEB3FORMS_ACCESS_KEY=your-key`).
2. **Push to GitHub:**
   - Create a new GitHub repo (e.g. `portfolio`) on `github.com/F4dee` and push this folder.
3. **Import into Vercel:**
   - Sign in at [vercel.com](https://vercel.com) with GitHub → **Add New Project** → select your `portfolio` repository.
   - Framework Preset will auto-detect **Vite** (`npm run build`, output directory `dist`).
   - Under **Environment Variables**, add:
     - Name: `VITE_WEB3FORMS_ACCESS_KEY`
     - Value: *(your Web3Forms access key)*
   - Click **Deploy**.
4. **Attach your custom domain:**
   - In your Vercel project, go to **Settings → Domains** → enter your domain name (e.g. `johnnathaniel.dev`).
   - Add the DNS `A` record (`76.76.21.21`) and `CNAME` (`cname.vercel-dns.com`) shown by Vercel in your domain registrar. SSL (HTTPS) is provisioned automatically.

## Easy Customization

- **Content & Links**: Edit `src/data/portfolioData.js` to update your bio, LinkedIn profile URL slug, individual GitHub repo links, or new projects.
- **Portrait Photo**: Replace `public/portrait.jpg` with another headshot anytime.
- **Theme Colors**: Adjust the editorial CSS custom properties in `src/index.css`.
