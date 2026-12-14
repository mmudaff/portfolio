# Mobile Application Developer Portfolio

A clean, minimal, production-ready developer portfolio built for a Mobile Application Developer (Android & iOS) with 4+ years of experience. Designed with dark mode (`#09090B`) as the default aesthetic, smooth Framer Motion transitions, centralized TypeScript data files, local WebP assets, and full compatibility with **GitHub Pages** static hosting (`output: 'export'`).

---

## 1. Project Overview

- **Hero Section**: Availability status badge, engineering summary, location metadata, resume CTA, and interactive code/terminal preview (`Android.kt`, `iOS.swift`, `env.sh`).
- **About Section**: Profile preview, narrative biography, and key engineering focus areas.
- **Experience Section**: Vertical career timeline with editable placeholder roles, periods, responsibilities, and technology tags.
- **Featured Projects Section**: Large project cards with local WebP previews and an interactive detail modal featuring a screenshot gallery and architectural highlights.
- **Technical Skills Section**: Categorized skills for Android, iOS, Tools & Engineering, and Architecture & Concepts with crisp local SVG and Lucide icons.
- **Contact & Footer**: Direct email action with one-click copy, LinkedIn/GitHub links, resume download, and dynamic copyright footer.
- **Theme Toggle**: Persistent dark/light mode toggle defaulting to dark mode without flash on initial load.

---

## 2. Technologies Used

- **Framework**: Next.js 16 (App Router, Static Export)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Animation**: Framer Motion
- **Icons**: Lucide React + local SVG assets
- **Fonts**: Geist & Geist Mono (`next/font/google`)
- **Deployment**: GitHub Actions + GitHub Pages (`out/`)

---

## 3. How to Install Dependencies

```bash
npm install
```

---

## 4. How to Run Locally

Start the development server:

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

To generate a production static export locally into `out/`:

```bash
npm run build
```

To test the static export locally under a repository subpath (e.g., `/my-portfolio`):

```bash
NEXT_PUBLIC_BASE_PATH=/my-portfolio npm run build
```

---

## 5. How to Replace Profile Images

1. Replace the placeholder portrait at:
   `public/images/profile/profile-placeholder.webp`
2. Or place a new image (WebP/PNG/JPG) in `public/images/profile/` and update `profileImage` in `src/data/profile.ts`:

```ts
profileImage: "/images/profile/your-photo.webp",
```

Keep images square (`1:1`, e.g., `800x800`) and compressed for fast static loading.

---

## 6. How to Add or Replace Project Screenshots

Local project assets live in `public/images/projects/`:

```text
public/images/projects/
  mobile-banking/
    thumbnail.webp
    screenshot-01.webp
    screenshot-02.webp
    screenshot-03.webp
  edc-payment/
    thumbnail.webp
    screenshot-01.webp
    screenshot-02.webp
  enterprise-survey/
    thumbnail.webp
    screenshot-01.webp
    screenshot-02.webp
```

- Replace any `.webp` file directly using the same filename, **or**
- Add new images and update the `thumbnail` and `screenshots` arrays in `src/data/projects.ts`.
- Recommended aspect ratio: **portrait `9:16`** (e.g., `1080x1920` or `900x1600` in WebP, PNG, or JPG) so mobile app screenshots fit the portrait device frame cleanly without cropping.
- Always reference paths starting with `/` (e.g., `"/images/projects/mobile-banking/thumbnail.webp"`). The `AssetImage` component automatically applies `NEXT_PUBLIC_BASE_PATH` and falls back to `public/images/projects/fallback.webp` if an image fails to load.

---

## 7. How to Update Personal Information

All portfolio content is centralized in `src/data/`:

- `src/data/profile.ts` — Name, initials, role, headline, bio, highlights, email, LinkedIn URL, GitHub URL, and resume path.
- `src/data/experience.ts` — Career timeline entries (company placeholders, roles, dates, responsibilities, and technologies).
- `src/data/projects.ts` — Project titles, descriptions, platforms, stack badges, contributions, and screenshot lists.
- `src/data/skills.ts` — Skill categories and items.
- `src/data/navigation.ts` — Top navigation links.

---

## 8. How to Add a Resume PDF

1. Replace the placeholder PDF at:
   `public/resume/resume.pdf`
2. If you rename the file (for example `Raka-Pratama-Resume.pdf`), update `resumePath` in `src/data/profile.ts`:

```ts
resumePath: "/resume/Raka-Pratama-Resume.pdf",
```

---

## 9. How to Configure GitHub Pages

1. Push this repository to GitHub.
2. Open your repository on GitHub and go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. **Custom Domain (optional)**:
   - Configure your custom domain under **Settings → Pages → Custom domain**.
   - GitHub's `actions/configure-pages` step automatically sets `base_path` to empty (`""`) for custom domains and `<username>.github.io` repositories, or to `/<repository-name>` for project sites.
   - If you ever need to force a specific subpath, set a repository variable `NEXT_PUBLIC_BASE_PATH` under **Settings → Secrets and variables → Actions → Variables**.

---

## 10. How to Deploy Using GitHub Actions

The workflow at `.github/workflows/deploy.yml` runs automatically whenever you push to the `main` branch (or manually via **Actions → Deploy Portfolio to GitHub Pages → Run workflow**):

1. Checks out the repository and installs dependencies (`npm ci`).
2. Detects the GitHub Pages base path via `actions/configure-pages@v5`.
3. Builds the static Next.js export (`npm run build`), outputting static HTML, CSS, JS, and assets to `out/`.
4. Ensures `out/.nojekyll` is present so `_next/` assets are served cleanly.
5. Uploads `out/` and deploys it to GitHub Pages.
