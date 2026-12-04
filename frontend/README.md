# ALTRANIX® B2B Medical Devices Website

Production-ready, enquiry-only B2B web portal for **ALTRANIX®** (*Healthcare Products for Better Patient Care*), built with **Next.js 14 (App Router)**, **TypeScript (strict)**, **Tailwind CSS**, **React Hook Form + Zod**, and static typed JSON data.

---

## ⚠️ Needs Client Confirmation (Internal TODO List)

Before final production sign-off, please confirm the following items with the ALTRANIX team:

1. **Email Verification**: The client confirmed `Altranixindia@gmail.com` in `data/company.json` as the primary enquiry email via SMTP. Hostinger SMTP is configured (`SMTP_HOST=smtp.hostinger.com`, `SMTP_PORT=465`, `SMTP_SECURE=true`, `SMTP_USER=Altranixindia@gmail`, `SMTP_PASS=Dhaivik@2020`). `ENQUIRY_TO_EMAIL=Altranixindia@gmail.com`.
2. **MD Licence Number & Form MD-42 Scan**: `mdLicenceNumber` in `data/company.json` is currently empty (`""`) and hides itself in the UI until populated. Provide the Form MD-42 licence number and certificate scan (`public/images/certificates/md-42.svg` replacement) if it should be displayed.
3. **Unique Short-Term Hemodialysis Catheter Codes (P1)**: The catalogue matrix (`AHDC` + French size + `x` + length + tip) contains **39 colliding codes** across Single, Double, and Triple lumen rows (e.g. `AHDC8.5x13S` appears in Single, Double, and Triple). Each variant is keyed internally by `lumen + code` (e.g. `single-AHDC8.5x13S`) and a build-time warning lists all 39 collisions. Confirm unique SKUs against the approved product master.
4. **AV Fistula Needle Length Unit (P4)**: The flyer and specification table print `"01 inch"` across all 6 `AFN-*` variants. Confirm unit accuracy (`01 inch` vs `1 inch` / mm equivalent).
5. **Certificate Validity & Dates Display**: Real certificate page scans (`CE`, `ISO 13485:2016`, `ISO 9001:2015`, `GMP Certified`) from Catalogue page 10 are displayed as images in `/quality`; certificate numbers and validity dates remain omitted from text per regulatory guidance (notice ISO 9001:2015 scan currently shows `"Certificate Number: Draft"` — replace with final signed scan when issued).
6. **Business Hours**: `businessHours` in `data/company.json` is empty (`""`) and hides itself in the UI. Provide office/support hours if applicable.
7. **"Make in India" Lion Mark**: Excluded across the site per compliance instructions unless the owner confirms written permission to display the mark.

---

## Tech Stack

- **Framework**: Next.js 14 (App Router), TypeScript (`strict: true`, `noUncheckedIndexedAccess: true`)
- **Styling**: Tailwind CSS + custom CSS design tokens matching the ALTRANIX® logo & catalogue palette
- **Fonts**: `Saira` (headings) and `Inter` (body) loaded via `next/font/google`
- **Icons**: `lucide-react` exclusively
- **Validation**: `zod` at build time (`scripts/validate-data.ts`) and on client + server forms (`react-hook-form` + `@hookform/resolvers`)
- **Email & Fallback (SMTP Only)**: `/api/enquiry` sends exclusively via SMTP (`nodemailer`) using environment variables (`SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `ENQUIRY_FROM_EMAIL`, `ENQUIRY_TO_EMAIL`), with honeypot spam check, input sanitisation, and 5-requests / 10-min per-IP rate limiting. If SMTP environment variables are unset or unavailable, a WhatsApp fallback (`https://wa.me/917019789062?text=...`) is surfaced immediately.

---

## Local Setup & Commands

```bash
cd frontend
npm install
cp .env.example .env.local
```

Run scripts inside `frontend/`:

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start local development server (`http://localhost:3000`) |
| `npm run validate:data` | Validate `data/*.json` with Zod and warn on duplicate variant codes |
| `npm run build` | Runs `validate:data` (`prebuild`) and builds production Next.js app |
| `npm run start` | Serve production build locally |
| `npm run lint` | Run ESLint checks (`no-explicit-any`, `next/core-web-vitals`) |
| `npm run typecheck` | Run `tsc --noEmit` |
| `npm run test:e2e` | Run Playwright end-to-end tests |

---

## Environment Variables (SMTP Only)

Copy `.env.example` to `.env.local` and configure your SMTP credentials (never commit `.env.local` or secrets to Git):

```env
NEXT_PUBLIC_SITE_URL=https://altranix.in

# SMTP-only configuration (e.g., Hostinger SMTP or Gmail App Password SMTP)
# Leave blank locally to fall back cleanly to the WhatsApp enquiry flow.
SMTP_HOST=smtp.hostinger.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=
SMTP_PASS=
ENQUIRY_FROM_EMAIL=
ENQUIRY_TO_EMAIL=Altranixindia@gmail.com
```

> **Note**: If using Gmail (`smtp.gmail.com`, port `465`), Google requires a 16-character **App Password** rather than the standard account password. For Hostinger email accounts (`@altranix.in` / `@altranixindia.com`), use `smtp.hostinger.com` on port `465` (`SMTP_SECURE=true`).

---

## How to Edit `/data`

All site content lives in typed JSON files under `frontend/data/`:

- `data/company.json`: Brand metadata, address, phone/WhatsApp, email list (`emails`), primary `domain` and `alternateDomains`, GSTIN, `mdLicenceNumber`, `businessHours`.
- `data/categories.json`: Active product categories (empty categories are automatically hidden).
- `data/products.json`: Product descriptions, features, indications, kit/pack contents, specs, and variant tables.
- `data/certifications.json`: Quality badge definitions and certificate preview image paths.

After editing any JSON file, run:

```bash
npm run validate:data
```

The Zod schema in `src/lib/schemas.ts` ensures required fields, valid category links, unique slugs, unique `internalKey` values, and existing image paths under `public/`.

---

## How to Add or Replace Product & Certificate Images

1. Store original high-resolution source files in `frontend/assets-source/`.
2. Convert product photos to two WebP sizes in `frontend/public/images/products/`:
   - `<slug>-sm.webp` (~600 px) for cards and thumbnails
   - `<slug>-lg.webp` (~1200 px) for product galleries
3. Update the `images` array in `data/products.json` with accurate descriptive `alt` text and pixel `width` / `height`, setting `isPlaceholder: false`.
4. For certification page scans, save WebP images in `frontend/public/images/certificates/` and update `image` and `imageAlt` in `data/certifications.json`.

---

## Deploy to Vercel

1. Push the repository to GitHub / GitLab / Bitbucket.
2. In Vercel, import the project and set **Root Directory** to `frontend`.
3. Add environment variables from `.env.example` (`NEXT_PUBLIC_SITE_URL`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `ENQUIRY_FROM_EMAIL`, `ENQUIRY_TO_EMAIL`).
4. Deploy with default Next.js build settings (`npm run build`).
