# Fytsi website (Next.js)

## Folder structure

```
(main folder)
├── app/
│   ├── (home)/layout.jsx        ← <head> of the home page (SEO, fonts), loads all CSS
│   ├── (home)/page.jsx          ← home page: the list of sections, in order
│   ├── (legal)/layout.jsx       ← <head> shared by the legal pages
│   ├── (legal)/privacy-policy/page.jsx
│   ├── (legal)/terms/page.jsx
│   ├── (legal)/security/page.jsx
│   ├── globals.css              ← shared colours, reset, buttons
│   └── legal-pages.css          ← styles only for the legal pages
├── components/
│   ├── Hero/Hero.jsx            ← section markup (top) + section script (bottom)
│   ├── Hero/Hero.css            ← section styles
│   └── … one folder per section (Intro, Header, Ecosystem, Roles, RoleDetails, Videos,
│         Why, Transformation, Shop, Pricing, Download, FounderStory, Footer, Extras)
├── lib/base.js                  ← shared helpers (showToast, onceVisible, makeRail…)
├── lib/legal-pages.js           ← script only for the legal pages
└── public/                      ← images, robots.txt, sitemap.xml
```

## Edit a section

To change pricing, open `components/Pricing/`:

- the text and layout are in the JSX at the top of `Pricing.jsx`
- the behaviour is in the functions below it
- the styles are in `Pricing.css`

## Commands

```bash
npm install      # once
npm run dev      # http://localhost:3000, updates as you save
npm run build    # writes the finished static site to out/
```

Upload the contents of `out/` to any static host. Live site: https://fytsi.vercel.app (Vercel builds it on every push to main). The old `.html` addresses redirect to the new ones (see `vercel.json`).

## Rules

- Every CSS file is imported in `app/(home)/layout.jsx` and `app/(legal)/layout.jsx`, in section order. Add a new section's CSS there too.
- In JSX write `className`, not `class`, and `style={{ color: 'red' }}`, not `style="color:red"`.
- A section's script runs once, after the page appears, from `start()` at the bottom of its `.jsx` file.
