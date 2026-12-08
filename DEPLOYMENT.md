# Sanmati Physiotherapy Clinic — Local Run & Static Deployment Guide

This website for **Sanmati Physiotherapy Clinic (Keshwapur, Hubballi)** is engineered as a fast, zero-backend static web application compatible with **GitHub Pages** and **Vercel**.

## 1. Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## 2. Production Build & Unit Tests

```bash
# Run pure helper unit tests (routing, +91 validation, WhatsApp builder, buoyancy math)
npx tsx --test src/utils/clinicHelpers.test.ts

# Type-check and compile production static assets into dist/
npm run lint
npm run build
```

## 3. Deploy to GitHub Pages

This project is pre-configured for GitHub Pages subpath hosting (`https://<username>.github.io/<repo-name>/`):

- `vite.config.ts` sets `base: './'` so all JS, CSS, and bundled images resolve via relative paths.
- Navigation uses hash routes (`#/`, `#/services`, `#/aqua-therapy`, `#/about`, `#/resources`, `#/contact`, `#/dossier`), preventing HTTP 404 errors on page refresh.

**Option A — GitHub Actions (Recommended, pre-configured):**
1. Push this repository to the `main` branch on GitHub.
2. Go to **Settings → Pages → Build and deployment → Source → GitHub Actions**.
3. The included `.github/workflows/deploy.yml` workflow will automatically run `npm install`, `npm run lint`, `npm run build`, and publish `./dist` to GitHub Pages.

**Option B — Manual `gh-pages` branch:**
```bash
npm run build
npx gh-pages -d dist
```

## 4. Deploy to Vercel (1-Click Import)

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Open [vercel.com/new](https://vercel.com/new) and import the repository.
3. Verify the settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**. No environment variables or API keys are required.

## 5. Swapping Real Clinic Photography Before Launch

Replace the 5 illustrative images inside `src/assets/images/` with authentic clinic photographs from Plot No. 9, Shanti Nagar, Keshwapur (keeping the same import references in `src/data/sanmatiClinicData.ts`):

1. Hero active physiotherapy session (`sanmati_hero_clinic_*.jpg`)
2. Indoor Aqua Therapy Pool session (`sanmati_aqua_pool_*.jpg`)
3. Hands-on spinal/cervical assessment (`sanmati_spine_care_*.jpg`)
4. Portrait of Dr. Harsha Bharatraj Yalgi, BPT, MHM (`sanmati_doctor_portrait_*.jpg`)
5. Keshwapur clinic reception & treatment bays (`sanmati_clinic_interior_*.jpg`)
