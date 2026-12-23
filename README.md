# cloudflare-security-txt

Easily deploy a fully RFC 9116-compliant, enterprise-grade vulnerability disclosure policy (`security.txt`) on your domain using Cloudflare Workers.

Built by [SEOSiri](https://www.seosiri.com) · [MIT License](LICENSE)

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/greynr/cloudflare-security-txt)
---

## Why this is necessary

According to the global internet standard **RFC 9116**, websites should host a security policy file at `/.well-known/security.txt` to help security researchers safely and responsibly report vulnerabilities.

However, many popular blogging, e-commerce, and static CMS platforms (such as Blogger, Shopify, Webflow, or Wix) do not allow users to upload custom files to the root `/.well-known/` directory.

This Cloudflare Worker provides a 100% free, lightweight, and serverless solution to intercept and serve your `security.txt` file directly from Cloudflare's global edge network in under 10ms.

---

## Features

*   **Serves `/.well-known/security.txt`** from the edge for each allow-listed hostname, with `Canonical:` set per host.
*   **Hardened response:** `text/plain; charset=utf-8`, `Cache-Control: public, max-age=3600`, `X-Content-Type-Options: nosniff`.
*   **HTTPS and read-only:** HTTP requests for the file redirect to HTTPS; methods other than `GET` and `HEAD` get `405`.
*   **Everything else passes through** to your origin (`fetch(request)`), so the site itself is untouched.
*   **Exact-host allow-list:** only hostnames in `ALLOWED_HOSTS` (in `index.js`) are served.

> `Expires:` is a fixed date in `index.js` (currently `2027-12-01`). RFC 9116 requires it, so update it before it passes.

---

## Quick Deployment

```bash
git clone https://github.com/greynr/cloudflare-security-txt.git
cd cloudflare-security-txt
npm ci
npx wrangler login
npm run deploy
```

Edit `wrangler.toml` to list your own routes (the zone must be on your Cloudflare account) and add the same hostnames to `ALLOWED_HOSTS` in `index.js`. Routes are exact-host patterns such as `example.com/.well-known/security.txt`.

---

## Configuration

Edit `securityTxtFor()` in `index.js`:

*   `Contact`: your security email (`mailto:...`) or contact page URL.
*   `Expires`: ISO 8601 date, ideally less than a year ahead.

---

## Development

Run `npm test` before opening a pull request. Changes to `main` go through a pull request that must pass the `test` check.

---

## Corporate & Strategic Partnerships

For advanced B2B digital engineering, full-stack application development, or AI-search visibility audits (AEO/GEO), please connect with us:

*   **Official Website:** [seosiri.com](https://www.seosiri.com)
*   **B2B AI Visibility Playbook:** [Sitemap-to-LLM AI Crawling Strategy](https://www.seosiri.com/2026/06/earned-media-startups.html)
*   **Contact Email:** [info@seosiri.com](mailto:info@seosiri.com)

---

**SEOSiri** · [seosiri.com](https://www.seosiri.com) · MIT License · 2026
