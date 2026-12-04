# Portfolio website — Ramatoulaye Sow — Design

## Intent
A beautiful one-page portfolio for Ramatoulaye Sow (Community Manager · Communication digitale · Création de contenu), built from her CV and her Canva portfolio deck. Audience: recruiters at communication agencies and companies. Goal: in under a minute they understand what she does, see proof (real results and real content), and contact her.

## Goals
- Same visual identity as the portfolio deck (colors, rounded playful headings, blobs, paperclip/sparkle doodles), polished into a modern website.
- Put her measurable results front and center.
- Show her actual work samples (Instagram, TikTok, Snapchat, Canva visuals).
- Works well on phones (recruiters will arrive from Instagram/LinkedIn) and desktop.
- Easy for the user to edit by hand later.

## Non-goals
- No CMS, no admin panel, no blog, no backend, no contact form server.
- No English version for now (content is French).

## Anti-goals
- Looking like a generic template, or drifting from her pink/cream/brown identity.
- Heavy, slow page (large unoptimized images).
- Inventing facts not present in the CV or deck.

## Constraints
- Plain HTML + CSS + a small vanilla JS file. No framework, no build step, no npm.
- Must open by double-clicking `index.html`, and deploy as a static folder (GitHub Pages / Netlify).
- All content comes from the two PDFs only.

## Approaches considered
- **A. Plain HTML/CSS/JS single page — chosen by the user.** Zero tooling, simplest to edit and host.
- B. Astro static site — tidier for growth but adds Node + build step; overkill for this content.
- C. React/Next.js — ruled out: framework and build step with no interactive need.

## Decided
- **Palette (sampled from the deck):**
  - Cream background `#FAF8F1`
  - Blush pink `#FAC9C9` (highlight bands, blobs, cards)
  - Rose pink `#F2ADC0` (secondary blobs)
  - Coral red `#DB5C5C` (accent lines, hover states, small details)
  - Chocolate brown `#6B3E3E` (headings, text, buttons)
- **Language:** French.

## Page structure (one scrolling page)
```
[ Nav: RS logo · Présentation · Expériences · Réalisations · Outils · Contact ]

1. Hero        "Portfolio" title, name on a pink brush band, tagline,
               portrait (cut-out photo) with blobs + paperclips + sparkles,
               buttons: "Me contacter" / "Voir mes réalisations"
2. Présentation  profile text from deck + short facts (Dakar, ESP, langues)
3. Chiffres clés  animated counters: 209 634 vues · 6 260 interactions ·
                  +403 abonnés · 13,1 K j'aime TikTok
4. Expériences  timeline cards: RAESP Alumni Day 2026 (CM Instagram),
                Enactus ESP cheffe du pôle (2026–), Enactus membre/CM (2025–2026)
                each with missions + résultats
5. Réalisations  gallery with filters (Instagram · TikTok · Snapchat · Canva),
                 images shown in phone-style frames, click to enlarge (lightbox)
6. Compétences & Outils  community management, stratégie, création, organisation;
                 tools: Canva, CapCut, Word, Excel; réseaux sociaux icons
7. Parcours   formation (DIT, DUT, Bac S2) + autres engagements (ICS, commission sociale,
              Polyleader), langues, centres d'intérêt
8. Contact    "Let's work together": email (mailto), phone (tel:), social accounts
              she manages; CV PDF download button
[ Footer: © Ramatoulaye Sow ]
```

## Builder's calls (stated, can be changed)
- Fonts from Google Fonts: **Fredoka** (rounded, close to the deck's headings) + **Nunito** for body text.
- Decorative blobs, paperclips and sparkles drawn as inline SVG (crisp, light).
- Subtle scroll-reveal animations; respects `prefers-reduced-motion`.
- Images extracted from the portfolio PDF into `assets/img/`, compressed/resized for web; descriptive `alt` text.
- Screenshots that show other people's profiles/names get cropped where it doesn't hurt the sample.
- The CV PDF is copied into `assets/` for the download button.
- Accessible: semantic HTML, keyboard-usable gallery/lightbox, sufficient contrast (brown on cream).
- Basic SEO/social meta tags (title, description, Open Graph image).

## File layout
```
portfolio_rama/
  index.html
  css/styles.css
  js/script.js
  assets/img/…        (web-optimized images)
  assets/CV_Ramatoulaye_Sow.pdf
```

## Verification
- Open locally and check desktop + mobile widths in a browser.
- Validate HTML, check no broken image links, check contrast and keyboard navigation.
