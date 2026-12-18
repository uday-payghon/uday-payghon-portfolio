# Uday Payghon — Portfolio

Next.js (App Router, TypeScript, Tailwind CSS v4, Framer Motion) portfolio site configured for static export (`output: "export"`) and Firebase Hosting.

## Quick Commands

### 1. Install dependencies
```bash
npm install
```

### 2. Run locally (development)
```bash
npm run dev
```
Open <http://localhost:3000> in your browser.

### 3. Typecheck & lint
```bash
npm run typecheck
npm run lint
```

### 4. Production build (static export to `out/`)
```bash
npm run build
```

### 5. Preview the production build locally
Because [next.config.ts](./next.config.ts) sets `output: "export"`, serve the generated `out/` directory instead of running `npm start`:
```bash
npx serve out
```

### 6. Deploy to Firebase Hosting
Project ID: `uday-payghon-pf` (see [FIREBASE_CUSTOM_DOMAIN.md](./FIREBASE_CUSTOM_DOMAIN.md) for custom domain DNS details).
```bash
npm run build
npx firebase-tools deploy --only hosting --project uday-payghon-pf
```

## Notes for Future Sessions / Helpers
- **Brand icons:** `lucide-react` v1.x does not export `Github` or `Linkedin`. Import `GitHubIcon` and `LinkedInIcon` from `@/components/brand-icons`.
- **Static assets:** All images referenced in `lib/constants.ts` and `lib/clients.ts` live under `public/projects/` and `public/proofs/`.
- **Clean rebuild if cached build artifacts misbehave:**
  ```bash
  rm -rf .next out tsconfig.tsbuildinfo
  npm run typecheck && npm run lint && npm run build
  ```
- **If port 3000 is already in use:**
  ```bash
  npx next dev -p 3001
  ```
