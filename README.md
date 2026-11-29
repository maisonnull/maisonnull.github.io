# Maison Null

An AI studio for restaurants, in Singapore: commission-free ordering, AI that answers guests and brings regulars back, and content made from real food.

Live at **[maisonnull.github.io](https://maisonnull.github.io)**.

## Samples

Taste Suite, Glowline and Born to Route are built by the studio. Supergreen and Song Lang Garden are unsolicited redesign concepts, not affiliated with or endorsed by the brands shown.

| Sample | Live |
| --- | --- |
| Taste Suite, the LinkedIn for designers: taste files built from a designer's archive | [taste-suite.pages.dev](https://taste-suite.pages.dev) |
| Glowline, a skincare tracker that tells you whether a product is working (built for the YouCam API Skin AI hackathon) | Not deployed |
| Born to Route, a sustainable aviation fuel supply chain planner for Kalimantan | [saf-kalimantan-prsbklhdba-as.a.run.app](https://saf-kalimantan-prsbklhdba-as.a.run.app) |
| Supergreen, an ordering site with a build-your-own bowl | [mn-supergreen.pages.dev](https://mn-supergreen.pages.dev) |
| Song Lang Garden, a first website for a Katong plant nursery | [mn-songlang.pages.dev](https://mn-songlang.pages.dev) |

## The site

Built with [Astro](https://astro.build) and deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

```sh
npm ci
npm run dev      # local preview
npm run build    # outputs to dist/
```

| Path | What it holds |
| --- | --- |
| `src/config.ts` | Studio settings: Tally form ID, call booking link, GoatCounter code |
| `src/data/samples.ts` | The work shown on the home page |
| `src/pages/` | Home, work, studio, commissions and contact pages |
| `src/components/Device.astro` | Browser and phone frames that scroll a full-page screenshot on hover |
| `src/components/BriefFrame.astro` | The blank frame where visitors type a brief; it is kept in the browser and carried into the contact form |

Enquiries go through a [Tally](https://tally.so) form on `/contact`. Visits are counted with [GoatCounter](https://www.goatcounter.com), which uses no cookies.
