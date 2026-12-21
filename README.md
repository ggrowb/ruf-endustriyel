# Ruf Endüstriyel Sistemler

Industrial surface treatment, automated electroplating plants, and PLC/SCADA engineering website built with **Astro (Vite)** and configured for automated deployment via **GitHub Actions + GitHub Pages**.

## Architecture & Visual Design

- **Information & Layout Structure**: Follows the structural blueprint of Plaspas (`plaspas.com`) — top utility bar with slogan/phone/email/language toggle, sticky main navigation with a 13-system **Ürünler / Products** dropdown, full-bleed industrial facility hero showcase, alternating 50/50 **Tasarım (Design)** → full-bleed anodic steel **Üretim (Production)** → 50/50 **Teslimat (Delivery)** sections, horizontal partner reference strip, and clean architectural footer.
- **Visual Identity & Color Palette**: Synthesizes *Synchro* (VALMAX), *Dairy Food Bulgaria* (Awwwards), and *Factory & Industry* (Webestica):
  - Cool Industrial Stone (`#ECEFF4`) & Technical Sheet (`#F7F9FC`)
  - Deep Carbon Obsidian (`#070B11`) & Anodic Steel Cobalt (`#0F2338`)
  - Ice Silver (`#E2E8F5`) & Tempered Industrial Oxide (`#B84C3E`)
- **Typography**: Variable-width `Archivo` (`wdth` 110–118) for display headings, `IBM Plex Sans` for editorial legibility, and `IBM Plex Mono` for engineering specifications and coordinates.
- **Bilingual Support**: Complete Turkish (`/`) and English (`/en/`) localized routes.
- **Canva Corporate Brochure**: Exported A4 brochure bundled at `public/ruf-endustriyel-katalog.pdf` with preview thumbnail at `public/images/canva-brochure-preview.png`.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## GitHub Pages Deployment

`.github/workflows/deploy.yml` automatically builds and deploys `./dist` to GitHub Pages whenever changes are pushed to `main`. It dynamically reads `SITE_URL` and `BASE_PATH` from `actions/configure-pages@v5`, so it works automatically on both project URLs (`https://<user>.github.io/ruf-endustriyel/`) and custom domains.

In your GitHub repository settings:
1. Go to **Settings → Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Push to `main` (or trigger the workflow manually from the **Actions** tab).
