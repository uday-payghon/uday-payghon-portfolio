# Firebase Custom Domain Setup

Production Firebase project:

- Project ID: `uday-payghon-pf`
- Hosting site: `uday-payghon-pf`
- Current live URL: `https://uday-payghon-pf.web.app`
- Target domain: `uday-payghon.com`
- Redirect configured in Firebase: `www.uday-payghon.com` -> `uday-payghon.com`

## Firebase Console Steps

1. Open Firebase Console.
2. Select project `Uday-Payghon PF` / `uday-payghon-pf`.
3. Go to Hosting.
4. Click Add custom domain.
5. Add `uday-payghon.com`.
6. Follow Firebase verification and add the TXT record it gives you at the domain registrar.
7. After Firebase verifies ownership, add the DNS A record Firebase gives you.
8. Add `www.uday-payghon.com` as a second custom domain.
9. Set `www.uday-payghon.com` to redirect to `uday-payghon.com`.

Status as of setup:

- `uday-payghon.com`: added in Firebase, waiting for DNS ownership records.
- `www.uday-payghon.com`: added in Firebase, redirects to `uday-payghon.com`, waiting for DNS ownership records.

## DNS Records To Add At Registrar

Add these exact records in the DNS panel for the domain.

### Apex Domain

| Type | Host | Value |
| --- | --- | --- |
| A | `@` | `199.36.158.100` |
| TXT | `@` | `hosting-site=uday-payghon-pf` |
| TXT | `_acme-challenge` | `c5PwCTE_MJ9tbOrOBLpB9_EKmvFeA3QOSaFL16912M4` |

### WWW Redirect Domain

| Type | Host | Value |
| --- | --- | --- |
| CNAME | `www` | `uday-payghon-pf.web.app` |
| TXT | `_acme-challenge.www` | `IZkW7UMz8xzAzgDVQl7dJN_V1Jg79KZl1b9FD4o_fQI` |

## After DNS Is Updated

- DNS propagation can take a few minutes to 24 hours.
- Firebase will automatically provision the SSL certificate.
- Keep the Firebase Console tab open until the domain status becomes Connected.
- Keep the TXT records in DNS. Firebase uses them to prove ownership and renew SSL.

## Deploy Command

Run this from the project root after future changes:

```bash
npm run build
firebase deploy --only hosting --project uday-payghon-pf
```
