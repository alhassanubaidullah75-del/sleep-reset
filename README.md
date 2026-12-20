# Sleep reset

**Live app:** https://sleep-resett.vercel.app/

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
| `android/` | Android app project (Capacitor) |
| `assets/` | Source images for the Android icon and splash screen |
| `.github/workflows/android.yml` | Builds the APK and publishes it as a release on every push |

## Deploy to Vercel

1. On vercel.com choose **Add New → Project** and import this repository.
2. Leave every setting at its default (Framework preset: Other) and click **Deploy**.

Each push to `main` redeploys automatically.

## Download the app

**Android app (APK):** [download the latest version](https://github.com/alhassanubaidullah75-del/sleep-reset/releases/latest/download/sleep-reset.apk).
Open the file on your phone. If Android asks, allow installs from your browser or Files app.
Installing a newer APK keeps your saved nights.

**Any device, no download:** open [the live site](https://sleep-resett.vercel.app/) and tap **Install app** at the top
right, or follow the steps below.

## Install from the browser

- **iPhone (Safari):** open the site, tap Share, then **Add to Home Screen**.
- **Android (Chrome):** open the site, tap the ⋮ menu, then **Install app** or **Add to Home screen**.

## Run locally

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Building the Android app yourself

GitHub Actions builds it automatically. To build on your own computer you need
Node 22, JDK 21 and Android Studio:

```
npm install
npm run android        # copies the web app into android/
npx cap open android   # opens it in Android Studio
```

To change the icon, edit the images in `assets/` and run
`npx capacitor-assets generate --android`.

The APK is signed with a key kept in this repository so updates install over
each other. That's fine for installing yourself, but before publishing on the
Play Store, create a private release key and keep it out of the repository.

## Data

Nights and settings are saved in the browser (`localStorage`) on each device.
They don't sync between devices, and clearing site data deletes them.

## Updating

When you change `index.html`, push to `main`: a new APK is built automatically.
Also bump `VERSION` in `sw.js` (for example
`sleep-reset-v2`) so installed copies pick up the change.

## Limits

A web app can't ring an alarm while closed. Use your phone's own alarm, set to
the wake time on the dial.
