# Project Notes (Simple Guide)

This file explains in simple words what we updated in your portfolio and how you can run, update, publish, and push it anytime.

---

## 1. What We Updated

1. **Fixed errors so the project builds cleanly**
   - Changed old `Github` and `Linkedin` imports from `lucide-react` to your custom icons in `components/brand-icons.tsx`.
   - Fixed typos (`Secruity`, `Crate A Team`, `A Juourney`, `Pagyhon`, `Connecting tosecure`) and made `400+` LeetCode consistent everywhere.
   - Added `target="_blank" rel="noreferrer"` for external links.

2. **Kept your cyber look and made it smoother**
   - Replaced plain `0 1` rain with a **connected cyber network mesh** background (`components/cyber-background.tsx`).
   - Added drifting **Termux / cyber-security backend commands** behind the Hero section (`components/BinaryRain.tsx`).
   - Added a **scroll progress bar**, **active menu highlight**, and **Skip** button on the Earth intro (plays once per tab).
   - Added **Copy** buttons for email and phone, a **WhatsApp Direct** button in Contact, and a clean **Footer** with a **Top** button.

3. **Removed duplicate content**
   - Made **What My Clients Say** (`#clients`) simple with client names, 5-star ratings, short feedback quotes, delivery tags, **Live**, and **Proof** buttons instead of repeating the same big project cards.
   - Removed the repeated mini skill strip in **About** and repeated label cards in **Credentials**.

4. **Added profile links + cute interactive robot**
   - Added **GitHub**, **LinkedIn**, and **LeetCode** buttons right above the `cyberuday.shell` terminal.
   - Added a smooth, cute **cyber robot** (`components/cyber-robot.tsx`) whose eyes and head follow your mouse, blinks naturally, waves on hover, and opens a **mini laptop** with a **"Hello There!"** thought bubble for 2 seconds.
   - Added the live link for **Mitray Energy Solutions** (`https://www.mitrayenergysolutions.com/`).

---

## 2. How to Run This Project on Your Computer

Open a terminal inside the project folder and run:

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

If you ever see a weird Next.js/Turbopack cache error:

```bash
rm -rf .next
npm run dev
```

---

## 3. How to Check & Build Before Publishing

```bash
npm run typecheck
npm run lint
npm run build
```

This creates the ready-to-publish static website inside the `out/` folder.

---

## 4. How to Publish Updates to Firebase Hosting

Your live site is on Firebase project `uday-payghon-pf`:
- Live URL: `https://uday-payghon-pf.web.app/`
- Console: `https://console.firebase.google.com/project/uday-payghon-pf/hosting/sites/uday-payghon-pf`

Run these two commands after any change:

```bash
npm run build
firebase deploy --only hosting --project uday-payghon-pf
```

*(If Firebase asks you to log in first, run `firebase login`.)*

---

## 5. How to Save & Push Changes to GitHub

Whenever you edit code and want to save it on GitHub:

```bash
git status
git add .
git commit -m "Describe your update here"
git push
```

---

## 6. Quick Tip — Links You Can Update Later

Open `lib/constants.ts` and replace these two placeholder links with your real profile links:
- `linkedinUrl`: currently `https://www.linkedin.com`
- `leetcodeUrl`: currently `https://leetcode.com`

Then run the build + Firebase deploy + Git push commands above.
