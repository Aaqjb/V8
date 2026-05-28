Weekly Flow — Stable Clock + Transparency Upgrade

This version is based on the stable good build: weeklyflow_original_plus_light_live_wallpaper.zip.

Added in this version:
- redesigned live clock with larger time, seconds, date and London label
- Settings → Appearance → UI transparency slider
- quick transparency presets: Clearer, Balanced, Glassy
- keeps the original smooth base, PWA support, offline cache, backup/import, custom colours, and 4:3 wallpaper upload

Deployment notes:
- Upload the contents of this folder to Vercel/GitHub/Cloudflare so index.html is at the root.
- Vercel preset: Other. Build command: blank. Output directory: .
- If an old version appears, clear site data or update/redeploy all files including sw.js.


Video wallpaper upgrade:
- Settings > Video wallpaper lets you upload a short MP4/MOV/WebM video.
- The video is saved in browser IndexedDB, not localStorage, to avoid slowing normal clicks.
- It plays muted and looped so Safari/iPhone can autoplay it.
- Keep videos short and under about 85 MB for best performance.
