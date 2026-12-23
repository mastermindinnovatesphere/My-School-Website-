# Mazhalaiyar School • Vercel edition

Open Mazhalaiyar-Offline.html directly for a local preview. No installation needed. Google Maps requires internet.

## Vercel
Extract this ZIP. Push the extracted source folder to GitHub with package.json and vercel.json at the repository root. Import the repository in Vercel. Use the Vite preset, npm ci, npm run build and dist. No environment variables, database or server needed. SITE_URL is optional for the sitemap. Use the final HTTPS origin. For CLI deployment, run npx vercel from the extracted folder. Review the preview before production release.

## Local development
With Node.js 22.13+ or 24 run npm ci, then npm run dev. npm test checks types. npm run build creates dist and refreshes the standalone HTML alongside this file. npm run preview serves the hosted version. The standalone file is excluded from deployment.

## Content
Edit src/data.ts for school information, news and gallery entries. Edit src/main.tsx for faculty and activities. Both local muted MP4s are in public/videos. Keep filenames and remove audio when replacing them. Videos.tsx starts playback on Home and Gallery and provides play/pause controls. Browsers can restrict autoplay. Never commit private records. Confirm school media permission, the directory-based history and facilities, and contact details before publishing.
Homepage hero uses malaiyar.mp4 with audio removed. Three local videos are included. The hero pauses for reduced motion.
