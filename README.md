# Kala Kendra Raipur — Website, OS & Student/Teacher App

Built by **G Tech** for Kala Kendra Raipur.

| Page | File | Live path |
|---|---|---|
| Demo hub | `site/demo.html` | `/demo.html` |
| Website | `site/index.html` | `/` |
| Management OS | `site/os.html` | `/os.html` (staff PIN login; tech console at `/os.html#tech`) |
| Student & Teacher app | `site/app.html` | `/app.html` |

## Structure
- `src/` — OS source (shell + modules), assembled by `build.py`
- `pages/` — website, app and demo hub sources
- `site/` — built output served by **Cloudflare Pages** (output directory: `site`, no build command)

## Update flow
1. Edit `src/` or `pages/`
2. `python3 build.py`
3. Commit & push → Cloudflare Pages deploys automatically

## Notes
- Demo mode: sample data + "Demo preview" ribbon (`DEMO = True` in `build.py`).
- Data is stored in the browser (localStorage) in this version; a backend is needed for multi-device production use.
- Change default PINs / tech password before going live.
