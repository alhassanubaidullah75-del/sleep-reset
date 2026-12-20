# Sleep reset

A sleep tracker and wake-up coach for students with an irregular sleep pattern.
It moves your wake time a little each day toward a target, shows tonight's
caffeine cutoff, wind-down, bedtime and alarm on a 24-hour dial, and logs each
night with one tap.

It's a static site: plain HTML, CSS and JavaScript, no build step.

## Files

| File | What it does |
| --- | --- |
| `index.html` | The whole app |
| `manifest.webmanifest` | Lets phones install it to the home screen |
| `sw.js` | Service worker: the app opens offline |
| `icons/` | App icons (`icon.svg` is the source) |

## Deploy to Vercel

1. On vercel.com choose **Add New → Project** and import this repository.
2. Leave every setting at its default (Framework preset: Other) and click **Deploy**.

Each push to `main` redeploys automatically.

## Install on a phone

- **iPhone (Safari):** open the site, tap Share, then **Add to Home Screen**.
- **Android (Chrome):** open the site, tap the ⋮ menu, then **Install app** or **Add to Home screen**.

## Run locally

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Data

Nights and settings are saved in the browser (`localStorage`) on each device.
They don't sync between devices, and clearing site data deletes them.

## Updating

When you change `index.html`, also bump `VERSION` in `sw.js` (for example
`sleep-reset-v2`) so installed copies pick up the change.

## Limits

A web app can't ring an alarm while closed. Use your phone's own alarm, set to
the wake time on the dial.
