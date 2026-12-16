@AGENTS.md

# Anjos d'Ajuda — Project Instructions

## Project overview
NGO website for Anjos d'Ajuda, an animal welfare organization in Arraial d'Ajuda, Bahia, Brazil.
Stack: Next.js 16.2.1 + TypeScript + Tailwind CSS v4 + Stripe.

## Visual identity (approved prototype, 2026-12 — never change without instruction)
- Styles live in `src/app/anjos.css` (port of the approved prototype; base in `@layer base`, classes in `@layer components`, so Tailwind utilities still win). Use its classes (`.wrap`, `.section`, `.section--tint/--lilac/--dark`, `.page-hero`, `.btn--primary/ghost/light/ghost-light/wa`, `.card`, `.cols--2/3/4`, `.split`, `.steps`, `.checklist`, `.callout`, `.pet-grid`, `.form-card`...) instead of ad-hoc Tailwind colors
- Renamed to avoid Tailwind clashes: `.container` → `.wrap`, `.grid` → `.cols`
- Palette (from the official logo): `--roxo-900 #2e1446` (dark sections, headings) · `--roxo-800 #43206a` (campaign bar) · `--roxo-700 #5b2a86` (main: buttons, links) · `--roxo-600 #7a35a8` · `--roxo-500 #9150c0` · `--lilas-300 #d4b8ea` · `--lilas-200 #e6d6f4` · `--lilas-100 #f4edfa` (page heroes) · `--lilas-50 #faf7fd` (tint sections) · `--ink #1f1a26` · `--ink-2 #4a4453` · `--ink-3 #6e6878` (muted text) · `--line #e7e2ec` · WhatsApp green `#1c7c4a`
- No orange: the old navy/orange palette (#1A103C, #7E22CE, #FF6B4A) was retired in 2026-12
- Font: Plus Jakarta Sans (next/font, `--font-jakarta`)
## Data
- Pet data: `src/data/pets.json` — schema: id, name, species, gender, age (number|null), age_label (string|optional), neutered (boolean|optional, default true), vaccinated (boolean|null|optional: default/true "Vacinado(a)", false "Pendente", null "Não informado" — use null when the ONG did not say), description, photo (string|null), photos (string[]|optional — extra photos shown side by side on the pet page only, e.g. siblings in one listing), status, featured
- `status` values: `"available"` | `"adopted"` | `"fostered"` — only `"available"` shows in gallery
- `neutered: false` shows "Castração: Pendente" on the pet page (`/adote/[id]`) instead of "Castrado"
- `age_label` overrides the age number display (e.g. "2 meses", "filhote")
- 72 pets in pets.json (2026-12-16), 27 available. Added 2026-12-16 (top of the file): Gatinha preta (no name, filhote, not vaccinated/dewormed, castração at 4 months), Zen, Cacau, Duas irmãs (one listing for two unnamed sisters in sarna treatment, two photos). Raiz adopted 2026-12-15. 2026-12-16: the old Farofa was deleted at the ONG's request; Griselda was the real Farofa, so she now has id/name `farofa` (photo still `/pets/griselda.jpg`, `featured: true`). Added 2026-12-15 (top of the file): Nêgo, Raiz, Shakira, Boy, Mel (id `mel-2`, adult — `mel` is the adopted puppy), Pretona. Pet page facts agree with gender (Castrada/Vacinada for Fêmea). Removed from the site on 2026-12-15 at the ONG's request: Maggie, Pipa, Margarida (deleted, not marked adopted). Recently adopted: Forte + Nina (2026-11-11), Esperança + Gengibre + Mel + Bibi + Munchkin (2026-11-11), Amora (2026-11-10), Dalila + Pretinha + gatos filhotes (2026-10-09), Nala + 6 litter puppies (2026-10-05), Rapunzel (2026-08-20), Ursa + Pimenta (2026-08-02). Earlier: Lobinho, Pérola, Carambola, Coco, Açafrão, Âmbar, Fumaça, Pitanga, Tinta, Noite, Sombra, Flocos, Preta x2. Bento & Faísca → adopted (2026-06-22). Rosa renamed to Maggie. Farofa gender corrected to Fêmea. Margarida added 2026-11-10 (7 meses, pequeno porte, castrada).
- Home shows 4 available pets: `featured: true` first (currently Farofa), then the rest in file order
- Filhotes share group photo until individual photos are available — update photo field when new shots come in
- Pet photos served from: `public/pets/`
- Story/ONG photos served from: `public/story/`
- Source/working photos (NOT served): `src/components/pets/` and `src/components/stock images/`
- Portrait/video-frame photos need square-cropping before commit — use PIL: `python3 -c "from PIL import Image; img=Image.open('src.jpg'); img.crop((left,top,right,bottom)).save('public/pets/name.jpg', quality=90)"`

## Key files
- `src/app/page.tsx` — home, sections in prototype order: Hero → Próximo mutirão → Por que castrar → Escolha o seu jeito (6 cards) → Eles esperam por uma família (4 pets) → Callout empresas + apadrinhadores → Impacto (dark stats) → Casos extremos (Nala) → Depoimentos → Fale com a gente
- `src/components/blocks.tsx` — shared server blocks: MutiraoProximo, MetaMutirao, ResultadosMutiroes, Stats, Depoimentos, PetCard, PetsDestaque, Parceiros, Checklist, Faq (+FAQPage schema), card icons
- `src/data/site.json` — numbers (indicadores), donation data (PIX, values, international bank), testimonials
- `src/lib/pets.ts` — Pet type, availablePets/listedPets/adoptedPets, petAge, petMeta, featuredPets
- `src/components/forms/Forms.tsx` — PreInscricaoForm, ApadrinhamentoForm, VoluntariadoForm, ContatoForm (all via WhatsAppForm)
- `src/app/doe/page.tsx` — donation page (Stripe widget in the hero + PIX + IBAN, reference values)
- `src/app/doe/sucesso/page.tsx` — donation success page (noindex, conversion tracking fires here)
- `src/app/quem-somos/page.tsx` — about page (missão, fundadora, frentes, cinco razões, números, equipe, alerta 2026, depoimentos). `/sobre` redirects here
- `src/app/como-ajudar/page.tsx` — 6 ways to help, volunteer roles + form, apadrinhar um animal, divulgar. `/voluntarie` redirects here
- `src/app/adote/page.tsx` — gallery with species/sex filters (`src/components/pets/PetGrid.tsx`) + circular adopted grid ("Mais de 700 adoções desde 2013")
- `src/app/parceria/page.tsx` — B2B food/ração partnership page (SEO for fabricantes/distribuidores/pet shops)
- `src/app/api/checkout/route.ts` — Stripe Checkout Session API route
- `src/components/ui/DonationWidget.tsx` — client donation widget
- `src/components/layout/Header.tsx` — sticky header with official logo + nav, includes UrgencyBar
- `src/components/layout/UrgencyBar.tsx` — purple campaign bar (evergreen: month from JS Date, dismiss stored per year+month)
- `src/components/layout/Footer.tsx` — 4 columns (marca + FEBRACA, Participe, Institucional, Contato)
- `src/components/pets/AdoptButton.tsx` — opens WhatsApp with pre-filled "Quero adotar [Nome]" message + Google Ads conversion tracking
## Stripe integration
- One-time: card (BR + INTL) — PIX code ready but not yet activated in Stripe Dashboard
- Recurring: card only
- Env vars: `STRIPE_SECRET_KEY` (server), `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` (client)
- Success redirect: `/doe/sucesso`

## Donation pricing anchors (ONG, 2026-12)
- R$50 = 1 vacina antirrábica
- R$190 = castração de 1 gato/gata no mutirão (clínica: R$210 gato, R$240 gata)
- R$260 = castração de cão no mutirão, "a partir de", conforme o peso (clínica: a partir de R$350)
- Never write "R$190 = 1 castração" without saying it is for cats; the cost table lives in `castracao.json → custos` (`CustosCastracao` block on /castracao)
- Donation presets (DonationWidget + site.json valores): 50, 190, 260, 500

## Balanço anual
- `src/data/balanco.json` → `BalancoAno` block on /castracao#resultados and /transparencia; home Impacto links to it
- 2026 as posted by the ONG: total 658, but the four fronts (521 + 198 + 63 + 54) sum to 836 — published as given; ask the ONG before changing either number

## WhatsApp numbers
- ONG general: `WHATSAPP` 5573999214880 (`src/lib/site.ts`)
- Mutirão pre-registration form, "Inscrever pelo WhatsApp" button and waiting list: `WHATSAPP_MUTIRAO` 5573982248902 (`waLink(text, numero)`)

## ONG mission hierarchy (important for copy)
1. Castração e esterilização — primary focus
2. Educação — primary focus
3. Resgate e tratamento — only when no alternative; NOT the main mission
- NEVER use "Resgatar" as a mission pillar — use "Proteger" instead

## Volunteer photo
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
- /quem-somos title: "Quem Somos — ONG Anjos d'Ajuda, Arraial d'Ajuda BA"
- /contato title: "Contato — Anjos d'Ajuda, Arraial d'Ajuda (BA)"
- /doe/sucesso: noindex, nofollow (conversion page, not meant for search)
- Keywords for food/ração corporate partnerships in layout.tsx + /parceria page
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
- Nav order: Castração → Adote → Apadrinhamento PET → Como ajudar (/como-ajudar) → Quem somos → Contato
- `src/app/castracao/page.tsx` — mutirões agenda, meta, pré-inscrição, FAQ (+FAQPage schema). Data: `src/data/mutiroes.json` (`situacao`: em_breve | abertas | esgotadas | realizado) and `src/data/castracao.json`
- `src/app/apadrinhamento/page.tsx` — business sponsorship of castrations (R$190 = 1 castração). Separate from ração (/parceria). Partners in `src/data/parceiros.json`, shown only with `autorizado: true` (fields: nome, instagram, link, foto → `public/parceiros/`, optional logo). Vitrine (`Parceiros` in blocks.tsx) appears on home, /apadrinhamento and /transparencia. 7 apadrinhadores published 2026-12-15 with photos the ONG sent: Aquarela Hotel, Maitei Hotel, Pousada Coqueiros, Pousada Tororão, Vila Mangaba, Cerâmica Libardi, Rede Torres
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
