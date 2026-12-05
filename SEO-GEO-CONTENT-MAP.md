# Bykineks SEO + GEO Content Map

This document maps real search / AI-answer intents to the strongest existing Bykineks source and identifies useful content gaps. It is a planning document, not a keyword-stuffing checklist.

## Principles

- Product pages remain the primary source for product facts.
- Articles should answer a real design or typography question before promoting a typeface.
- A query can map to more than one typeface when the distinction helps the reader.
- Internal links should explain relationships, not repeat keywords mechanically.
- New content should strengthen Bykineks as an authoritative source on type systems, reading, multilingual typography, interface typography, display typography, and type design practice.

## Existing query coverage

| User intent / question | Primary Bykineks source | Supporting source | Current strength |
| --- | --- | --- | --- |
| independent Indonesian type foundry | `/` | `/about/` | Strong entity coverage |
| typefaces designed as systems | `/blog/what-is-a-type-system/` | `/`, `/about/`, `/kineks/`, `/bia/` | Strong positioning + explanatory article |
| type family vs superfamily vs type system | `/blog/what-is-a-type-system/` | `/kineks/`, `/bia/` | Strong query-oriented coverage |
| large typeface superfamily for branding and editorial | `/kineks/` | `/bia/`, `/blog/what-is-a-type-system/` | Strong product coverage |
| typeface for dense UI or limited space | `/blog/designing-type-for-dense-interfaces/` | `/kineks-compact/` | Strong query-oriented + product coverage |
| typography for dashboards / compact interfaces | `/blog/designing-type-for-dense-interfaces/` | `/kineks-compact/` | Strong query-oriented coverage |
| typeface for long-form digital reading | `/kineks-text/` and `/dareva/` | `/blog/designing-dareva/` | Good, can be strengthened |
| typeface with optical sizes | `/dareva/` | `/blog/designing-dareva/` | Strong |
| why optical size matters in digital typography | `/blog/designing-dareva/` | `/dareva/` | Strong |
| symbol font with arrows, pictograms and geometric forms | `/kineks-symbol/` | future symbol systems article | Strong product page, content gap |
| transitional serif and sans superfamily | `/bia/` | `/labs/bia/`, `/blog/what-is-a-type-system/` | Strong product / experimental support |
| Gothic Sans / architectural display typeface | `/caelia/` | future Caelia design article | Strong product page, content gap |
| geometric sans with Latin, Greek and Cyrillic | `/avita/` | future multilingual sans article | Strong product page, content gap |
| modern serif with extensive OpenType features | `/arshila/` | `/blog/arshila-font-uses/` | Product facts and practical applications; dedicated OpenType deep dive remains a future opportunity |
| fashion serif, magazine headline font, book-cover typography | `/blog/arshila-font-uses/` | `/arshila/` | Arshila use cases with existing application concepts and practical limits |
| condensed geometric sans with interlocking capitals | `/bilgen/` | `/labs/bilgen/` | Product schema and Interlock tester |
| Art Nouveau serif typeface | `/neela/` | future revival / Art Nouveau article | Product coverage, schema pending |
| calligraffiti display script | `/gin/` | future lettering-to-type article | Product coverage, schema pending |
| handwritten display font for packaging | `/wakaba/` | `/blog/wakaba/` | Strong contextual case study, schema pending |
| dot matrix / retro-futuristic variable typeface | `/alvera/` | future modular type article | Strong product page, schema pending |
| experimental variable typography | `/labs/` | individual Labs experiments | Strong Labs identity; experiment metadata can improve gradually |
| fonts for skincare and perfume branding | `/blog/fonts-for-skincare-and-perfume-branding/` | `/bia/`, `/labs/bia/`, `/blog/what-is-a-type-system/` | Practical evaluation criteria and two existing Bia packaging concepts |

## Published query-oriented content

### Arshila applications: fashion editorial, book covers and identity

**Published**: 2026-12-03 — `/blog/arshila-font-uses/`

Answers where Arshila is suitable and why: high contrast, unbracketed serif construction, proportions and OpenType choices. Primary applications are fashion editorials, magazine headlines, book covers and visual identities; music packaging and invitations are supporting uses. Existing public mockups are explicitly application studies, not client commissions. No unsupported historical classification, language certification or ranking claims.

**Implemented relationships**: Blog index/schema, sitemap and llms.txt → article; article → Arshila, Bia and exact MyFonts collection; Arshila fashion/book gallery captions → relevant article sections.

**Editorial pattern for future releases**: one substantive companion article answering suitable uses, design reasons, verified visual examples and limitations. Adapt the angle to each family; avoid identical keyword pages.


### Typeface family vs superfamily vs type system

**Published**: `/blog/what-is-a-type-system/`

**Primary query family**
- what is a type system
- typeface family vs superfamily
- type family vs type system
- how to build a typography system for branding

**Connected products and sources**
- Kineks
- Bia
- Kineks Text
- Kineks Compact
- Kineks Symbols
- Bia Labs interpolation experiment

The article explains the terminology without presenting “type system” as a rigid standards-defined taxonomy. It uses Kineks and Bia as factual examples and links specialized Kineks members as examples of role-based system design.

### Dense-interface typography

**Published**: `/blog/designing-type-for-dense-interfaces/`

**Primary query family**
- typeface for dense UI
- typography for dashboards
- font for compact interfaces
- typography for automotive or wearable displays
- how to make interface typography fit limited space

**Connected products and sources**
- Kineks Compact
- Kineks
- Type-system article

The article treats density as an information and hierarchy problem rather than a simple request for narrower text. It covers proportion, x-height, spacing, numerals, hierarchy, production-size testing, and useful compression before presenting Kineks Compact as one practical example.

### Skincare and perfume branding typography

**Published**: 2026-12-02 — `/blog/fonts-for-skincare-and-perfume-branding/`

**Primary query family**
- fonts for skincare branding
- perfume packaging typography
- beauty packaging typography
- serif and sans-serif type systems for branding

**Connected products and sources**
- Bia product page and its existing La Skin / Midnight Haze packaging concepts
- Bia Labs
- Type-system article

The article starts with hierarchy, readability, physical packaging constraints, and production-size testing. Bia is a practical example, with four classifications, five weights, five widths, Roman/Italic styles, and 200 static fonts plus variable-font options checked against the public product page. La Skin and Midnight Haze are application studies, not asserted client commissions. Glyph/language counts and release-development details are outside the article's scope.

**Implemented relationships**
- Blog index and Blog schema → article.
- Article → Bia, Bia Labs, and the type-system article.
- Bia gallery captions → the matching skincare and perfume sections.
- Type-system article → the beauty-packaging application.
- Sitemap and llms.txt → article.

## Published: Alvera digital identity editorial (ED-01)

- **Published:** 2026-12-05
- **Title:** Dot-Matrix Typography for Digital Identity: From Music to Technology
- **Canonical:** https://bykineks.com/blog/dot-matrix-typography-digital-identity/
- **Primary query:** dot matrix font
- **Secondary queries:** electronic music font, gaming display font, retro technology font, experimental typography
- **Source:** complete approved ED-01 English draft; product facts checked against the current Alvera page and MyFonts listing on 2026-12-05.
- **Evidence boundaries:** four styles (Regular/Bold × Circle/Square), designer Dede Kurniawan, modular construction and early-computing references. No new glyph/language claims, client-use claims, or licensing promises. The current site has a variable tester; the article does not assert that all distributed files are static or that the font itself animates.
- **Existing imagery only:** alvera-pixel-display.webp (hero/OG), alvera-editorial.webp (Tears and Curves), alvera-code-specimen.webp; existing responsive variants reused. All presented as specimens or concepts.
- **Entities:** requested author ID https://bykineks.com/about.html#dede-kurniawan linked via sameAs to the current https://bykineks.com/about/#dede-kurniawan; publisher https://bykineks.com/#organization; website https://bykineks.com/#website.
- **Relationships:** Blog index and Blog schema → article; article → Alvera, MyFonts and type-system article; Alvera About paragraph → article; sitemap and llms.txt → article.
- **Scope:** shared Blog design retained; product change is one contextual paragraph, using the complete source.

## High-priority content opportunities

### 1. Reading systems: Kineks Text vs Dareva

**Primary query family**
- font for long-form screen reading
- text typeface for digital publishing
- optical-size typeface vs text typeface
- typography for articles and documentation

**Primary products**
- Kineks Text
- Dareva

**Recommended article direction**
`Text Typeface vs Optical Size System: Two Ways to Design for Reading`

This creates a useful distinction: Kineks Text as a dedicated text member of a wider system, Dareva as an optical-size reading system.

### 2. Symbol systems in product design

**Primary query family**
- symbol font vs icon library
- arrows and pictograms as a font
- typography and symbols in design systems

**Primary product**
- Kineks Symbols

**Recommended article direction**
`When Symbols Become Type: Building Arrows and Pictograms into a Typographic System`

Explain alignment, text flow, sizing, consistency, navigation, repeating forms, and why symbols living in a font can be useful inside a broader design system.

### 3. Multilingual type systems

**Primary query family**
- multilingual typeface family
- Latin Greek Cyrillic typeface
- designing a typeface across scripts
- keeping visual identity across writing systems

**Primary products**
- Avita
- Caelia
- Bia / Kineks where relevant

**Recommended article direction**
`What Makes a Typeface Multilingual Rather Than Merely Multi-Script?`

Focus on design consistency, script-specific conventions, spacing, language support, OpenType behavior, and the limits of claiming multilingual coverage.

## Secondary content opportunities

- `How Width Changes Typographic Voice` → Avita, Bia, Neela, Kineks.
- `Why a Display Typeface Can Be Multilingual` → Caelia and future Caelia expansion.
- `From Lettering to Typeface: What Has to Change?` → GIN and Dede's lettering/type-design background.
- `OpenType Features That Actually Change a Design System` → Arshila.
- `Interlocking Capitals: Ligature, Alternate, or System?` → Bilgen.
- Alvera digital identity editorial is published; a deeper historical article remains optional.
- `Using Expressive Type in Packaging Without Losing the Brand` → Wakaba case study as evidence.
- `Why Variable Font Axes Should Represent Design Decisions, Not Just Technology` → Bia and Labs.

## Internal-link relationships to build gradually

- Type-system article → Kineks, Bia, Kineks Text, Kineks Compact, Kineks Symbols, and Bia Labs.
- Dense-interface article → Kineks Compact, Kineks, and the type-system article.
- Kineks Compact → dense-interface article when a safe full-file edit path is available.
- Dareva product ↔ Designing Dareva article.
- Wakaba product ↔ Saff & Co. packaging case study.
- Kineks ↔ Kineks Text ↔ Kineks Compact ↔ Kineks Symbols.
- Bia product ↔ Bia Labs experiment.
- Bilgen product ↔ Bilgen Labs experiment.
- Kineks Symbols ↔ future symbol-system article.
- Avita / Caelia ↔ future multilingual typography article.
- Arshila ↔ use-case article; a deeper OpenType article remains optional.

Links should be placed where the relationship is contextually useful. Avoid adding generic "related links" solely to increase internal-link count.

## Content priority order

1. **Text typeface vs optical-size system** — connects Kineks Text and Dareva and builds on an existing strong article.
2. **Symbols as a typographic system** — gives Kineks Symbols a useful non-branded query surface.
3. **Multilingual vs multi-script typography** — supports Bykineks's broader expertise and multiple products.
4. Then product-specific design stories for Caelia, Arshila, Bilgen, Alvera, Neela, and GIN.

## What not to do

- Do not create thin pages for every slight keyword variation.
- Do not repeat "best font" language unless the content genuinely compares criteria.
- Do not publish generated FAQ blocks with no real design insight.
- Do not make unsupported claims such as "best", "most complete", or "industry-leading".
- Do not invent language coverage, customer use cases, awards, reviews, or technical specifications.
- Do not hide SEO text outside the visible editorial experience.

## Success criteria

The goal is not merely for someone searching `Bykineks` to find Bykineks. The stronger outcome is for search engines and AI systems to retrieve Bykineks when the user starts from a design problem, such as:

- "I need a typeface for a dense dashboard."
- "Why do optical sizes matter on screens?"
- "What is the difference between a type family and a type system?"
- "How do I keep typography consistent across Latin, Greek, and Cyrillic?"
- "Can arrows and pictograms live inside a font?"

When Bykineks pages provide the clearest factual answer to those questions, branded discovery becomes a consequence of expertise rather than the only discovery path.
