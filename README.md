# Prathmesh Bhilegaonkar — Portfolio

Personal portfolio built with React + Vite. Light and dark themes follow the visitor's system setting.

Live: https://portfolio-five-tan-v5c50lk83a.vercel.app

## Run it

```bash
npm install
npm run dev
```

## Edit content

All text, projects, links and skills live in `src/data.js`.

| What | Where |
|---|---|
| Hero numbers, role switcher text | `proof` and `roles` in `src/data.js` |
| Flagship case studies | `featured` in `src/data.js` |
| Other projects | `projects` in `src/data.js` |
| Screenshots | `public/work/` |
| Resume | `public/Prathmesh_Bhilegaonkar_Resume.pdf` |
| Colours and fonts | top of `src/index.css` |

## Deploy

Deployed on Vercel: `vercel.json` runs `npm run build` and serves `dist/`, so every push to `main` redeploys.
