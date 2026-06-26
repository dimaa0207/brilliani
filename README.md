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

Works out of the box on **Vercel** or **Netlify** — import the GitHub repo, framework preset **Vite**, build command `npm run build`, output `dist`. For Netlify, add a redirect so client-side routes work: create `public/_redirects` containing `/*  /index.html  200`.

## Status / roadmap

- [x] Homepage (hero, categories, value props, brand statement, product tabs, testimonials, blog, newsletter)
- [x] Working cart & wishlist, shop/category/product pages
- [ ] Full product detail (multiple images, real variants)
- [ ] About / Delivery / Returns content
- [ ] Backend: real products + checkout (Supabase + Stripe)
