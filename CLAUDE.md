@AGENTS.md

# Anjos d'Ajuda — Project Instructions

## Project overview
NGO website for Anjos d'Ajuda, an animal welfare organization in Arraial d'Ajuda, Bahia, Brazil.
Stack: Next.js 16.2.1 + TypeScript + Tailwind CSS v4 + Stripe.

## Color palette (never change without instruction)
- `#1A103C` — dark navy (backgrounds, headings)
- `#7E22CE` — primary purple (CTAs, accents)
- `#C084FC` — light purple (labels on dark backgrounds)
- `#FAF8FF` — off-white (section backgrounds)
- `#F3E8FF` — purple tint (card backgrounds)
- `#E9D5FF` — purple border
- `#7C6B8E` — muted purple (body text)
- `#FF6B4A` — orange (primary CTA buttons)

## Data
- Pet data: `src/data/pets.json` — schema: id, name, species, gender, age (number|null), age_label (string|optional), neutered (boolean|optional, default true), description, photo (string|null), status, featured
- `status` values: `"available"` | `"adopted"` | `"fostered"` — only `"available"` shows in gallery
- `neutered: false` shows "✓ Vacinado · Castração pendente" badge instead of "✓ Castrado · Vacinado"
- `age_label` overrides the age number display (e.g. "2 meses", "filhote")
- 66 pets in pets.json (2026-12-14), 22 available. Recently adopted: Forte + Nina (2026-11-11), Esperança + Gengibre + Mel + Bibi + Munchkin (2026-11-11), Amora (2026-11-10), Dalila + Pretinha + gatos filhotes (2026-10-09), Nala + 6 litter puppies (2026-10-05), Rapunzel (2026-08-20), Ursa + Pimenta (2026-08-02). Earlier: Lobinho, Pérola, Carambola, Coco, Açafrão, Âmbar, Fumaça, Pitanga, Tinta, Noite, Sombra, Flocos, Preta x2. Bento & Faísca → adopted (2026-06-22). Rosa renamed to Maggie. Farofa gender corrected to Fêmea. Margarida added 2026-11-10 (7 meses, pequeno porte, castrada).
- FeaturedPets shows first 3 pets with `featured: true && status: "available"` in file order — currently Farofa, Maggie, Margarida
- Filhotes share group photo until individual photos are available — update photo field when new shots come in
- Pet photos served from: `public/pets/`
- Story/ONG photos served from: `public/story/`
- Source/working photos (NOT served): `src/components/pets/` and `src/components/stock images/`
- Portrait/video-frame photos need square-cropping before commit — use PIL: `python3 -c "from PIL import Image; img=Image.open('src.jpg'); img.crop((left,top,right,bottom)).save('public/pets/name.jpg', quality=90)"`

## Key files
- `src/app/page.tsx` — homepage sections order: Hero → FeaturedPets → Stats → MissionPillars → ImpactChain → RescueHighlight → FoodPartnership → Testimonial → FinalCTA
- `src/app/doe/page.tsx` — donation page (Stripe widget + PIX + IBAN)
- `src/app/doe/sucesso/page.tsx` — donation success page (noindex, conversion tracking fires here)
- `src/app/sobre/page.tsx` — about page. Sections: Lead → Foto → Fundadora → Stats → O que fazemos → Transparência → FEBRACA → 2026 Pattern → CTA
- `src/app/adote/page.tsx` — adoption gallery + adopted pets section (700+ stat); uses next/image for adopted pets grid
- `src/app/parceria/page.tsx` — B2B food/ração partnership page (created 2026-10-09, SEO targeting fabricantes/distribuidores/pet shops)
- `src/app/api/checkout/route.ts` — Stripe Checkout Session API route
- `src/components/ui/DonationWidget.tsx` — client donation widget
- `src/components/layout/Header.tsx` — sticky nav, text logo "ONG Anjos d'Ajuda", includes UrgencyBar
- `src/components/layout/UrgencyBar.tsx` — orange urgency strip above header (fully evergreen — auto-generates month from JS Date, auto-rotates localStorage key by year+month, no manual updates needed)
- `src/components/layout/Footer.tsx` — footer with social links + FEBRACA SELO badge (public/story/febraca-selo.png); includes Parceria de Ração nav link
- `src/components/home/FoodPartnership.tsx` — corporate food donation section; has keyword subtitle + /parceria link
- `src/components/home/Testimonial.tsx` — 3-column testimonials (Patricia E. de Almeida · Voluntária Médica Veterinária + 2 anônimos)
- `src/components/pets/AdoptButton.tsx` — opens WhatsApp with pre-filled "Quero adotar [Nome]" message + Google Ads conversion tracking
- `src/components/pets/ExpandableDescription.tsx` — client component for line-clamp-3 + "Ler mais" toggle
- `src/components/pets/PetCard.tsx` — renders pet cards with conditional neutered badge

## Stripe integration
- One-time: card (BR + INTL) — PIX code ready but not yet activated in Stripe Dashboard
- Recurring: card only
- Env vars: `STRIPE_SECRET_KEY` (server), `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` (client)
- Success redirect: `/doe/sucesso`

## Donation pricing anchors
- R$50 = 1 vacina antirrábica
- R$190 = 1 castração completa

## ONG mission hierarchy (important for copy)
1. Castração e esterilização — primary focus
2. Educação — primary focus
3. Resgate e tratamento — only when no alternative; NOT the main mission
- NEVER use "Resgatar" as a mission pillar — use "Proteger" instead

## Volunteer page
- `src/app/voluntarie/page.tsx` — 6 role cards + group photo hero
- Group photo: `public/story/voluntarios-grupo.jpg` (source: `src/components/stock images/AnjosDAjuda_LuisaRiekes-88.jpg`)

## Donors (private — NEVER in repo)
- Donor data is personal data (LGPD). Keep it only in the ONG's private records, never in this public repository.

## Stripe integration details
- One-time: `payment_method_types: ["card"]` — PIX requires activation in Stripe Dashboard (contact support)
- Recurring: `payment_method_types: ["card"]` only (PIX doesn't support subscriptions)
- Base URL derived from `request.url` (not env var) to avoid invalid URL errors
- Google Pay / Apple Pay: enabled automatically by Stripe when card wallets are on in Dashboard

## Google Ads (Ad Grants)
- Ads tag: AW-18054286952 — loaded by `src/components/layout/CookieConsent.tsx` after consent
- Analytics 4: G-0DLPGC6C0C — loaded by `src/components/layout/CookieConsent.tsx` after consent
- Both configured in the same gtag init script block
- Conversion: AW-18054286952/dFj0CLWKipMcEOic-qBD
  - Fires on `/doe/sucesso` (donation completed)
  - Fires on "Quero Adotar" click via `AdoptButton.tsx`
- First campaign live: Doação targeting `/doe`
- Budget: R$329/day (Ad Grants limit)

## SEO implemented
- Schema.org: NGO + nonprofitStatus + areaServed + DonateAction (/doe) + FAQPage (/adote) + Demand seeks (/parceria)
- Physical address removed from all pages and schema — only city/state shown
- sitemap.ts + robots.ts in place (sitemap has static lastModified dates per page, not new Date())
- Hero H1 has sr-only location keyword appended
- /adote H1: "Adote um cão ou gato em Arraial d'Ajuda"
- /sobre title: "Quem Somos — ONG Anjos d'Ajuda, Arraial d'Ajuda BA"
- /contato title: "Contato — Anjos d'Ajuda, Arraial d'Ajuda (BA)"
- /doe/sucesso: noindex, nofollow (conversion page, not meant for search)
- Keywords for food/ração corporate partnerships in layout.tsx + FoodPartnership.tsx subtitle
- /parceria page: full B2B landing page for pet food company partnerships

## Performance
- next.config.ts: images.formats = ["image/avif", "image/webp"]
- /adote adopted pets section uses next/image (fill + sizes + lazy) — fixed 3MB+ raw img tags
- Lighthouse /adote: Performance 85, LCP 3.2s, FCP 2.3s (post-fix 2026-10-09)
- Main remaining weight: GTM (176KB) + Ads tag (152KB) — not reducible without removing tracking
- Vercel redirect (anjosdajuda.org → www): fix via Vercel Dashboard → Settings → Domains → set primary

## Logo and favicon
- Official logo: `public/logo-anjos-dajuda.png` (circular crop of the logo the ONG sent, 2026-12). Do not redraw it. The logo text reads "NOSSSA" (typo in the original art) — fix only with a new official file.
- `src/app/icon.png` + `src/app/apple-icon.png` — generated from the official logo

## Redesign 2026-12 (castração as protagonist)
- Nav order: Castração → Adote → Apadrinhamento PET → Como ajudar (/voluntarie) → Quem somos → Contato
- `src/app/castracao/page.tsx` — mutirões agenda, meta, pré-inscrição, FAQ (+FAQPage schema). Data: `src/data/mutiroes.json` (`situacao`: em_breve | abertas | esgotadas | realizado) and `src/data/castracao.json`
- `src/app/apadrinhamento/page.tsx` — business sponsorship of castrations (R$190 = 1 castração). Separate from ração (/parceria). Partners in `src/data/parceiros.json`, shown only with `autorizado: true`
- `src/app/transparencia/page.tsx` — `src/data/transparencia.json` (distribuição, recursos, documentos)
- `src/app/privacidade/page.tsx` — LGPD policy
- `src/app/adote/[id]/page.tsx` — one page per available/fostered pet
- Forms (`src/components/ui/WhatsAppForm.tsx`) store nothing: they open WhatsApp with a prefilled message, after consent
- GA4 + Google Ads load only after cookie consent (`src/components/layout/CookieConsent.tsx`, localStorage `consentimento`). Conversions (adopt click, /doe/sucesso) also live there
- Never invent dates, numbers, partners or animals: empty data shows "Data em definição" / "em breve" states

## Deployment
- GitHub → Vercel (automatic deploys on push to main)
- Live at: anjosdajuda.org (also anjosdajuda.vercel.app)
- Stripe env vars set in Vercel dashboard (STRIPE_SECRET_KEY, NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY)
