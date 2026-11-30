# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**PolicyKit.io** — A free, no-login ecommerce policy generator producing GDPR/CCPA-compliant Privacy Policies, Refund Policies, and Terms of Service. Monetized via Adsterra/AdSense display ads and platform-specific affiliate referral banners. Zero backend database — all generation is client-side template interpolation with an optional LLM agent fallback.

## Commands

```bash
npm run dev            # Start Next.js dev server
npm run build          # Production build
npm run start          # Start production server
npm run lint           # ESLint (next lint)
npm run lint:fix       # ESLint with auto-fix
npm run typecheck      # TypeScript type-check (tsc --noEmit)
npm run format         # Prettier format all source files
npm run format:check   # Prettier dry-run check
```

No test framework is configured yet.

## Architecture

**Stack:** Next.js 14 (App Router) + TypeScript + Tailwind CSS 3

**Runtime target:** Cloudflare Pages Edge Runtime (`export const runtime = 'edge'` on all pages and API routes).

**Data flow:**
1. User fills `StoreInfo` form (left column) → clicks Generate
2. If `NEXT_PUBLIC_AGENT_ENABLED=true`: three parallel `POST /api/agent` calls → LLM returns HTML
3. If agent disabled (default): local `policies.ts` template functions generate HTML client-side, with 800ms UX delay
4. Generated HTML displayed via `dangerouslySetInnerHTML` in right column preview
5. Copy/Download (HTML + TXT via client-side blob, PDF via client-side jsPDF — no server round-trip)

**Component structure (orchestrator pattern):**
- `app/components/PolicyGenerator.tsx` — Orchestrator (~120 lines): owns state, composes children
- `app/components/SiteHeader.tsx` — Sticky header with backdrop-blur
- `app/components/StoreInfoForm.tsx` — Left-column form (StoreInfo input)
- `app/components/PolicyPreview.tsx` — Right-column 3-state machine (default→loading→generated) + tabs + copy + download
- `app/components/AffiliateBanner.tsx` — Platform-aware affiliate banner
- `app/components/FaqSection.tsx` — FAQ + SEO article + JSON-LD schema
- `app/components/ads/AdSlot.tsx` — Provider-agnostic ad slot (Adsterra via iframe srcdoc, AdSense via `<ins>`)

**Lib modules:**
- `app/lib/policies.ts` — Template functions with jurisdiction-aware GDPR/CCPA clauses, dropshipping disclosure, cookie categories
- `app/lib/agent.ts` — Client-side agent orchestrator; calls `/api/agent`
- `app/lib/download.ts` — Client-side download: HTML/TXT blob, PDF via jsPDF (no server)
- `app/lib/ads.ts` — Ad provider config (Adsterra + AdSense) with env-driven switching
- `app/lib/platforms.ts` — Multi-platform SEO config (Shopify/WooCommerce/WordPress/Custom)

**Routes:**
- `/` — Default Shopify landing
- `/generator/[platform]` — Dynamic platform landings (shopify, woocommerce, wordpress, custom-site)
- `/api/agent` — LLM proxy (edge runtime)
- `/sitemap.xml` — Auto-generated sitemap
- `/robots.txt` — Auto-generated robots

**Design tokens** in `tailwind.config.js` (Material Design 3–inspired palette, Inter font). Policy preview styles in `app/globals.css` under `.policy-content`.

## Feature Flags (via .env)

| Variable | Default | Purpose |
|----------|---------|---------|
| `NEXT_PUBLIC_ADS_ENABLED` | `false` | Show real ad units vs. placeholders |
| `NEXT_PUBLIC_ADS_PROVIDER` | `adsterra` | Active ad provider (`adsterra` or `adsense`) |
| `NEXT_PUBLIC_ADSTERRA_TOP_KEY` | empty | Adsterra top leaderboard ad key |
| `NEXT_PUBLIC_ADSTERRA_MID_KEY` | empty | Adsterra mid rectangle ad key |
| `NEXT_PUBLIC_ADSTERRA_BOTTOM_KEY` | empty | Adsterra bottom native banner ad key |
| `NEXT_PUBLIC_ADSTERRA_LEFT_KEY` | empty | Adsterra left sidebar skyscraper ad key (160×600) |
| `NEXT_PUBLIC_ADSTERRA_RIGHT_KEY` | empty | Adsterra right sidebar skyscraper ad key (160×600) |
| `NEXT_PUBLIC_ADSENSE_CLIENT` | empty | Google AdSense publisher ID |
| `NEXT_PUBLIC_ADSENSE_TOP_SLOT` | empty | AdSense top slot ID |
| `NEXT_PUBLIC_ADSENSE_MID_SLOT` | empty | AdSense mid slot ID |
| `NEXT_PUBLIC_ADSENSE_BOTTOM_SLOT` | empty | AdSense bottom slot ID |
| `NEXT_PUBLIC_ADSENSE_LEFT_SLOT` | empty | AdSense left skyscraper slot ID (160×600) |
| `NEXT_PUBLIC_ADSENSE_RIGHT_SLOT` | empty | AdSense right skyscraper slot ID (160×600) |
| `NEXT_PUBLIC_AGENT_ENABLED` | `false` | Route generation through LLM agent API |
| `OPENAI_API_KEY` | empty | LLM provider key (for agent mode) |
| `ANTHROPIC_API_KEY` | empty | Alternative LLM provider key |
| `AGENT_MODEL` | `gpt-4o` | Which model the agent endpoint uses |

## Remaining TODOs

- Real Shopify Partner affiliate link (replace `https://shopify.pxf.io/c/XXXXXX` in `platforms.ts`)
- Real Hostinger affiliate links for WooCommerce/WordPress/Custom platforms
- Real Adsterra ad keys in .env
- AdSense slot IDs when switching from Adsterra
- LLM agent implementation in `/api/agent/route.ts` (currently falls back to local templates)
- E2E test setup (Playwright)

### 2026-06-23 - favicon 套件集成 & 目录整理
- 主题: favicon 集成与项目目录整理
- 记录: `.cc_code/docs/2026-06-23/shopifypolicy_master_favicon-integration.md`
- 摘要: 集成全套 favicon/icon 到 layout.tsx 和 manifest.ts，修复路径不匹配，归档散落 PNG 和 Playwright 日志
