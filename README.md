# ShopifyPolicy – free store policy generator

Source code of [shopifypolicy.com](https://shopifypolicy.com), a free, no-login generator for the legal pages an online store needs:

- **Privacy policy**, **terms of service** and **refund policy**, with platform-specific landing pages for Shopify, WooCommerce, WordPress and custom sites (`/generator/[platform]`)
- **Shipping policy** (`/shipping-policy-generator`): processing and transit times, rates per method, destinations, carriers, customs, lost or late parcels, and the statutory delivery windows for the selected jurisdiction
- A standalone privacy policy page (`/privacy-policy-generator`) and a French shipping-policy page (`/fr/generateur-politique-expedition`)

You fill in your store details (store name, URL, support email, governing jurisdiction and a few options), click **Generate**, and get HTML you can copy straight into Shopify's *Settings → Policies*, or download as HTML, TXT or PDF.

Everything is plain template interpolation that runs in the browser. There is no database, no account and no server round-trip for generation; the PDF is built client-side with jsPDF.

> The output is a starting template drafted around common GDPR / CCPA disclosure requirements. It is **not legal advice**. Have a lawyer review the result if your store has non-standard data practices.

This project is independent and is not affiliated with or endorsed by Shopify Inc.

## Run it locally

Requirements: Node.js 18.18 or newer and npm.

```bash
git clone https://github.com/weiyi88/shopify-policy-generator.git
cd shopify-policy-generator
npm install
npm run dev          # http://localhost:3000
```

No environment variables are needed for the generator to work.

Other scripts:

| Command | What it does |
|---|---|
| `npm run build` / `npm run start` | Production build and server (Node) |
| `npm run lint` | ESLint (`next lint`) |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run format` | Prettier on `app/**` |
| `npm run build:cf` | Build for Cloudflare Pages with `@cloudflare/next-on-pages` |
| `npm run preview` | Serve the Cloudflare build locally with Wrangler |
| `npm run deploy` | Build and deploy to Cloudflare Pages (needs your own Cloudflare login) |

## How it works

```
Store form ──Generate──> template functions (app/lib/policies.ts, app/lib/shipping.ts)
                               │
                               ▼
                    HTML preview in the page
                               │
          ┌────────────────────┼────────────────────┐
          ▼                    ▼                    ▼
        Copy            Download HTML/TXT     Download PDF (jsPDF)
```

- `app/lib/policies.ts` – privacy, refund and terms templates. Clauses switch on the chosen jurisdiction (CCPA wording for California, GDPR wording for the EU and UK) and on options such as dropshipping.
- `app/lib/shipping.ts` – shipping policy template and per-jurisdiction delivery rules.
- `app/lib/download.ts` – HTML / TXT blobs and PDF export.
- `app/lib/platforms.ts` – copy and settings for each platform landing page.
- `app/api/agent/route.ts` + `app/lib/agent.ts` – optional LLM hook. It is **off by default** (`NEXT_PUBLIC_AGENT_ENABLED` unset) and the route currently falls back to the same local templates; wire in your own model call there if you want one.
- `app/blog/**` – long-form guides that the site links from each generator.

Stack: Next.js 15 (App Router, edge runtime), React 18, TypeScript, Tailwind CSS 3.

## Configuration

Copy `.env.example` to `.env.local` only if you need it. The one variable the code reads today is:

| Variable | Default | Effect |
|---|---|---|
| `NEXT_PUBLIC_AGENT_ENABLED` | unset (`false`) | `true` sends generation through `/api/agent` instead of the local templates |

The ad-related variables in `.env.example` are left over from an earlier version and are not read by the current code.

## If you deploy your own copy

- `public/ads.txt` and `app/ads.txt/route.ts` contain the publisher ID of shopifypolicy.com, and the two `public/*.txt` files are its IndexNow keys. Replace or delete them.
- `app/lib/platforms.ts` sets an `affiliateUrl` per platform (a Shopify placeholder and the site owner's Hostinger referral link); replace or remove them.
- `app/sitemap.ts`, `app/robots.ts`, metadata in `app/layout.tsx` and the footer use the shopifypolicy.com domain.

## Contributing

Issues and pull requests are welcome, especially corrections to policy wording or jurisdiction rules. Please run `npm run lint` and `npm run typecheck` before opening a PR.

## License

[MIT](LICENSE) © 2026 weiyi88
