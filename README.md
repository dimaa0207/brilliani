# BRILLANI — Storefront

Front-end storefront for the BRILLANI women's clothing brand. Built with **React + Vite + Tailwind CSS** and **React Router**. Cart and wishlist work in-browser via React context. Product data is mocked so the whole site runs with zero backend — add real products and payments later.

> All UI text and product data are in Ukrainian. Prices are in hryvnia (₴).

## Run locally

Requires Node.js 18+.

```bash
npm install
npm run dev      # start dev server (http://localhost:5173)
npm run build    # production build → dist/
npm run preview  # preview the production build
```

## Project structure

```
src/
  data/products.js          ← all products + categories (edit here)
  context/StoreContext.jsx  ← cart + wishlist state
  components/               ← TopBar, Header (mega-menu), Footer, ProductCard, QuickView, Layout
  sections/                ← homepage sections (Hero, Highlights, ProductShowcase, Engagement)
  pages/                   ← Home, Shop, Category, Product, Cart, Wishlist, Info
  index.css                ← Tailwind + design tokens (buttons, eyebrow, reveal)
tailwind.config.js          ← colour palette + fonts (the design system)
```

## Customise

- **Products:** edit `src/data/products.js`. Replace `image` / `hover` URLs with your own photos (drop them in a `public/` folder and reference as `/my-photo.jpg`).
- **Colours & fonts:** edit the `theme.extend` block in `tailwind.config.js`. Fonts are loaded in `index.html`.
- **Copy & contact details:** phone, email and socials are placeholders in `TopBar.jsx`, `Header.jsx`, and `Footer.jsx`.

### Design tokens
| Token | Value | Use |
|---|---|---|
| `ivory` | `#F6F2EC` | page background |
| `sand` | `#ECE4D8` | alternate sections |
| `ink` | `#1C1A17` | text / buttons |
| `mauve` | `#9B6A6C` | accent |
| `sale` | `#B23A2E` | sale price |
| display font | Cormorant Garamond | headings |
| body font | Jost | UI text |

## Push to GitHub

```bash
git init
git add .
git commit -m "BRILLANI storefront: homepage + base pages"
git branch -M main
git remote add origin https://github.com/<your-username>/brillani.git
git push -u origin main
```

(Create the empty `brillani` repo on GitHub first, then run the commands above.)

## Deploy (optional)

Deployed on **Netlify** from this GitHub repo. Build settings live in `netlify.toml` (build `npm run build`, publish `dist`, functions in `netlify/functions`, SPA + `/api` redirects). Pushing to `main` auto-redeploys.

## Payments

Checkout uses **Stripe** via a Netlify serverless function (`netlify/functions/create-checkout-session.js`). Follow **STRIPE_SETUP.md** to connect your account. Payments run on the deployed Netlify site (not local dev).

## Status / roadmap

- [x] Homepage (hero, trust bar, categories, brand statement, product tabs, testimonials, blog, newsletter)
- [x] Working cart & wishlist (persist across refresh), shop/category/product pages
- [x] Search, mobile-friendly product actions, accessible focus + Esc-to-close
- [x] SEO: per-page titles, Open Graph tags, favicon
- [x] Stripe checkout (test mode) + success page
- [ ] Real products, prices, and photos
- [ ] Go live on Stripe (live keys)
- [ ] Server-side price validation + shipping rates
- [ ] Connect newsletter to a real email provider (Mailchimp/Brevo)
