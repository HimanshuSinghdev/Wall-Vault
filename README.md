# Stillframe

Wallpaper site by Aman (Billy). Admin signs in with Google and gets an upload panel. Everyone else can browse and download.

Stack: Firebase Auth + Firestore (free Spark plan, never pauses) and Cloudinary (free tier, image storage and CDN). Hosting: GitHub Pages, Netlify or Vercel.

Preview without any setup: open `index.html?demo=1`.

## 1. Firebase (browser only)

1. Go to console.firebase.google.com, add a project (turn Analytics off).
2. Build > Authentication > Get started > Sign-in method > Google > Enable.
3. Authentication > Settings > Authorized domains > add your site domain (for example `yourname.github.io`).
4. Build > Firestore Database > Create database > production mode.
5. Firestore > Rules: paste `firestore.rules`, replace `YOUR_GMAIL@gmail.com` with your admin Gmail, Publish.
6. Project settings > Your apps > Web (`</>`) > copy `apiKey`, `authDomain`, `projectId`, `appId` into `CONFIG.firebase` in `index.html`.

## 2. Cloudinary

1. Sign up at cloudinary.com (free, no card). Copy the **Cloud name** from the dashboard.
2. Settings > Upload > Upload presets > Add preset. Signing mode: **Unsigned**. Allowed formats: jpg, png, webp, avif. Set a folder such as `wallpapers`. Save and copy the preset name.
3. Put both values into `CONFIG.cloudinary`, and your Gmail into `CONFIG.adminEmails`.

Uploads up to 20 MB are accepted. Cloudinary's free plan rejects files over 10 MB, so larger images are re-encoded to JPG in the browser first (same pixel size, slightly lower quality).

## 3. Deploy

Upload `index.html` to a GitHub repo and enable Pages, or drag the folder into Netlify.

## Notes

- Only the admin Gmail can write to Firestore, enforced by the rules, not by hiding buttons.
- Deleting a wallpaper removes it from the site. The original file stays in Cloudinary (unsigned presets cannot delete); remove it from the Cloudinary Media Library when you want the space back.
- Anyone who finds your unsigned preset name can upload to your Cloudinary. Keep the allowed formats and folder locked in the preset.

## Features

- Tabs: New, Popular (by download count), Featured (star a wallpaper in the admin panel), Random
- Pick of the day, browse by screen (phones, ultrawide, 4K, 5K and 8K), popular tags
- Installable on Android (PWA), share links (`?w=<id>`), opening animation once per visit
- The download counter is public by design: the rules let anyone add exactly 1 to `downloads` and change nothing else. Re-publish `firestore.rules` after pulling this update.

## Reports

Visitors can flag a wallpaper from its detail view. Reports are written to a `reports` collection in Firestore (publish the updated `firestore.rules` so this works). Admins see a report count next to each wallpaper in the admin Library, and can read or delete reports in the Firebase console.

## Visitor stats

The admin panel shows visitors today, visitors all time and total visits at the bottom. Each browser is counted once per day, and each browser session adds one visit. Admins are not counted. Counts live in the Firestore `stats` collection, which only admins can read. Publish the latest `firestore.rules` for this to work.

## Auto-publish Firestore rules

Every push that changes `firestore.rules` is published by GitHub Actions. One-time setup:
1. Google Cloud Console → IAM → Service Accounts → create one, give it the **Firebase Rules Admin** role (project `wall-vault-a8b86`), then Keys → Add key → JSON.
2. GitHub repo → Settings → Secrets and variables → Actions → New secret named `FIREBASE_SERVICE_ACCOUNT`, paste the whole JSON.
3. Run the workflow once from the Actions tab (or push any rules change).

Your own visits are not counted: once you sign in as admin on a device it is remembered, and `#admin` links and localhost are ignored.
