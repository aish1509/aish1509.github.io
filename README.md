# aish1509.github.io

My portfolio website, built with React, TypeScript and Vite.

**Live site:** https://aish1509.github.io

## Run it locally

You need Node 22.12 or newer.

```bash
npm install
npm run dev
```

## Where things are

| Folder           | What's in it                                       |
| ---------------- | -------------------------------------------------- |
| `src/pages`      | The home page and the project page                 |
| `src/components` | Name tiles, payment demos, header and footer       |
| `src/hooks`      | `usePayments`, the state behind both payment demos |
| `src/data`       | My details, work history and the sample payments   |
| `src/styles`     | Colours, type and shared styles                    |

## Good to know

- Each page is its own HTML file, so there is no router and refreshing always works.
- The demos can be used with a keyboard, and changes are announced to screen readers.
- Animations switch off for people who prefer reduced motion.
- The payments shown are made up.
- I built this site with help from Claude.

Every push to `main` builds the site and publishes it with GitHub Actions.
