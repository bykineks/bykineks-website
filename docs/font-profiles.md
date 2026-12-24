# Font routing profiles

These profiles guide discovery; they do not replace inspection of the current font files. User-specified strengths are design priorities. Repository marketing claims must be verified before being presented as audited facts. Update only the font being worked on.

## Bia

- Page/assets: `bia/index.html`, `css/bia.css`, `js/bia.js`, `assets/fonts/Bia-VF.woff2`, `Bia-SerifLowBold.woff2`.
- Strength: four related Serif/Sans × Low/High contrast voices and variable exploration.
- Verified in the 2026-11-04 audit: five axes SERF/CNTR/wght/wdth/ital; 200 named instances; version 2.100; 1,038 internal glyphs including .notdef. The approved product count is 1,037 excluding that placeholder. 791 preview entries.
- See `bia-revision-qc.md` for axis coordinates, actual feature examples and limitations. Bia's feature exclusions and counts apply only to Bia.

- Current Bia playground: standalone Four voices cards removed. Family selector preserves the four SERF/CNTR pairs, alongside synchronized Weight/Width/Style/OpenType selectors. All 200 named combinations verified against Bia-VF. Intermediate axes show Custom; Save & share was subsequently removed at user request; the toolbar OpenType selector remains.

- Opening specimen: viewport-height Bia wordmark using the existing variable font and verified axes. Animation pauses when the specimen leaves view. The About section follows the opening specimen.

## Arshila

- Opening specimen: near-full-screen Arshila wordmark with existing OpenType treatments and variable animation. The full-width tester retains the OpenType selector, with variable axes available on demand.

- Page/assets: arshila/index.html, css/arshila.css, js/arshila.js; original Arshila-VF.woff2 and Arshila-Black.woff2 preserved.
- User priority: extensive OpenType exploration. Main experience now uses verified before/after looks, grouped controls, an advanced combination option and application mockups supplied by BYKINEKS.
- Binary audit 2026-11-04: variable version 2.000, 54 named instances (9 weights × 3 widths × 2 italic states), 2,501 internal glyphs / 1,319 Unicode mappings. Product count 2,500 excludes .notdef. The static Black asset differs: 2,502 internal glyphs / 1,321 mappings; do not silently assume identical assets.
- Actual axes: wght 100–900, wdth 75–125, ital 0–1. All preview text code points and all original liga/dlig sequences were verified against the variable font.
- c2sc is a smaller petite-cap design in this font (A.c2sc cap height 508 vs a.smcp 558 at default coordinates); preserve the family-specific Petite Caps label. salt offers alternate lists; it is not a universal Sans Serif switch. titl provides double-struck forms.
- The old ALTERNATES grid repeated 82 base characters with aalt, which could not address each advertised alternate. It now contains 21 explicitly mapped swsh/ss04/ss05/ss08/fina examples. The displayed total is 1,225 preview entries, not the complete font glyph count. Preview clones each cell's feature setting.
- Existing 110 language names retained; full linguistic coverage is not independently certified. See arshila-revision-qc.md for limitations and conversion details.

- Wardrobe follow-up: 23 grouped off/on examples verified with HarfBuzz; ordinal a/o require preceding numerals, fina is not end-only, and sinf/subs share numeral forms. Explicit example actions load matching text.

- Unified workspace follow-up: the 17 retained wardrobe presets now share the live variable specimen. Feature selection preserves text, axes and interpolation; only Use feature sample replaces text. Swashes scope to first/last capital A.

- Named-style toolbar follow-up: Text selector removed; Weight (100–900), Width (75/100/125) and Style (ital 0/1) are synchronized with the variable sliders. All 54 combinations match original named instances. Off-instance values show Custom; 17 OpenType presets remain independent.

## Bilgen

- Page/assets: `bilgen/index.html`, `css/bilgen.css`, `js/bilgen.js`; 27 static WOFF2 styles plus the Bilgen Lab variable font (Weight and Slant).
- User priority: interlocking capitals. Existing page describes paired capitals and a Mix option; preserve working composition behavior.
- First audit join triggers, sets, mixed combinations, unsupported pairs and style availability. A pair/word builder with verified examples is more relevant than Bia's voice cards.
- Current HTML claims 27 styles and nine weights with upright/left/right styles; verify package inventory and axis coordinates before adding controls or counts.

## Caelia

- Page/assets: `caelia/index.html`, `css/caelia.css`, `js/caelia-character-set.js`, `assets/fonts/Caelia-*.woff2`.
- Caelia v2.0 web specimen uses the supplied Caelia VF.ttf. The font contains 2,839 glyphs including .notdef, 2,175 Unicode mappings, and five named instances on one weight axis (300–700). The character browser exposes 2,151 visible mappings, with separate Armenian, Coptic, Han, Hiragana and Katakana groups.
- User priority: multiscript. Begin by mapping actual scripts and shaping support; emphasize script-specific specimens and mixed-script hierarchy.
- Previous binary audit: five weight assets, 1,932 glyphs and 1,607 Unicode mappings per file. Previous displayed repertoire: 1,273 entries. Recheck current assets; preview coverage is a selection.
- Existing categories include Latin, IPA, Cyrillic, Greek, ligatures and symbols. Native-script labels and appropriate samples should replace a Latin-only default where useful. Verify language claims independently; do not copy Bia's 102-language list.

## Kineks Symbols

- Opening specimen: static composition using the existing wheelchair, toilet, and restroom outlines. Section navigation leads to the existing category browser, gallery, and licensing.

- Page/assets: `kineks-symbol/index.html`, `css/kineks-symbol.css`, `js/kineks-symbol.js`, `Kineks-Symbol.woff2`.
- Role: functional symbols and visual communication. User confirmed sole style Bold (internal weight 700). WOFF2 name and head tables report version 1.0.
- Previous audit: 356 glyphs, 354 Unicode mappings, 351 displayed SVG outlines; omitted mappings are carriage return and spaces. Verify SVG outlines remain aligned with the current font.
- Emphasize category discovery, shape/proportion and practical symbol compositions; no fabricated text-font axes or paragraph presets.

## Kineks Compact

- Page/assets: `kineks-compact/index.html`, `css/kineks-compact.css`, `js/kineks-compact.js`, `assets/fonts/KineksCompact-VF.woff2` (user-supplied binary, unchanged).
- Binary audit 2026-11-05: version 1.000; 388 internal glyphs including .notdef, 367 Unicode mappings; existing product count 388 retained. Ten named instances agree with the existing ten-style inventory: five weights 300/400/500/600/700, upright and oblique.
- Actual axes: wght 300–700 (font default 700; playground starts at Regular 400), slnt 0–9.600006103515625. Preserve the positive slnt coordinate in this particular font; no synthetic italic or width control.
- GSUB tags: aalt, case, hist, liga, locl, ordn, salt, ss01, ss02, sups. HarfBuzz verified ss01 affects A/n/y, ss02 affects a/n and liga handles fi/fl/ff/ffi/ffl/long-s+t. The focused toolbar offers Original, alternate sets 1/2, and Ligatures off. It does not claim every GSUB feature is exposed.
- Character browser: 370 entries = 364 visible encoded characters plus six verified ligature sequences. Categories generated from the supplied font cmap, not copied from Arshila. Unicode/category search restores prior selection and expansion on clear.
- Layout follows Arshila's hierarchy with a simpler two-axis workspace, 8/10/12 pt samples and six user-supplied interface concepts. Each image has 2000×1000 and 1000×500 WebP variants. The full-resolution lightbox supports outside click, close button and Escape.
- Axis animation: explicit Animate/Pause, manual axis/preset and Reset axes stop it; hidden tabs stop it. Reduced-motion preference uses a slower, explicitly requested cycle.
- Existing 90-language list and licensing/trial/PDF destinations preserved. Full linguistic coverage, Safari/iOS and download contents are not independently certified. See `kineks-compact-revision-qc.md` for verification scope.

## Kineks Text

- Page/assets: kineks-text/index.html, css/kineks-text.css, js/kineks-text.js; original `assets/fonts/Kineks Text-VF.woff2` and static KineksText assets retained unchanged.
- Audit 2026-11-07: variable and Regular have 389 internal glyphs (including .notdef), 365 cmap entries, version 1.000. Ten named instances match five weights (300/400/500/600/700), upright and oblique. Variable font default weight 700; playground starts at 400.
- Actual axes wght 300–700 and slnt 0–12, distinct from Compact's 0–9.600006103515625. No synthetic italic or copied Compact axis bound.
- Original ss01 substitutions A/n/y, ss02 a/n and standard ligatures ff/fi/fl/ffi/ffl/long-s+t verified via GSUB and HarfBuzz. Toolbar uses Original, the two alternate sets, and Ligatures off.
- Character study regenerated from Text cmap: 362 visible encoded characters plus six ligature sequences = 368 preview entries; spaces/control characters excluded. Every displayed codepoint is supported by this font. Total internal glyph count is separate from preview count.
- Compact structure adapted to extended reading: editable variable specimen, synchronized named styles, explicit axis animation, 12/14/16 pt samples. Playground size is in real CSS pt, minimum 12 pt (16 CSS px), default 24 pt.
- Six supplied 2000×1000 PNGs converted unchanged in composition to 2000×1000 and 1000×500 WebP variants. Grid/lightbox follows Compact; captions describe reading/editorial concepts rather than client work.
- Existing 90-language list and licensing/demo/PDF destinations retained. Full linguistic coverage, commercial download inventory and Safari/iOS are not independently certified. See kineks-text-revision-qc.md.

## Kineks

- Opening specimen: static Kineks Bold Sans. The centered tester reveals Style and Type controls on demand, using the existing static files and OpenType settings.

- Page: kineks/index.html; original 90 static WOFF2 files mapped by js/kineks-data.js, unchanged. No variable assets or axes.
- Audit 2026-11-07: 3 voices (Sans/Serif/Slab), 5 weights, 3 widths, upright/italic = 90 complete combinations. Each has 387 internal glyphs including .notdef, 365 common cmap entries, version 1.000.
- ss01 affects A/a/n/y; ss02 affects a/n. Both sets and standard ligature samples shape differently when enabled across all 90 assets, verified using HarfBuzz. Do not copy Text's ss01 repertoire.
- Character set: 362 visible encoded characters plus six standard ligature sequences, 368 preview entries. Selected static style follows into the character study.
- Static family/weight/width/style selectors preserve user text. No axis controls, animation or synthetic font styles. Six supplied mockups have full and mobile WebP variants with a grid/lightbox.
- Existing language list and download/licensing links preserved; full linguistic coverage and download contents are not independently certified. See kineks-revision-qc.md.

## Avita

- Page: avita/index.html, css/avita.css and js/avita.js. The tester points to 54 distinct WOFF2 files, all verified static (no fvar).
- Regular has 737 internal glyphs including .notdef and 659 Unicode mappings. The existing Character Set has 732 visible glyph entries and includes outline previews. Latin, Greek, Cyrillic and representative celestial symbols were checked in Regular cmap.
- Language Support compares the common 659 Unicode mappings across all 54 tester WOFF2 files against Fontconfig 2.16.0 orthographies. Lists are grouped by script and report character coverage.
- The Avita in use gallery presents six supplied studies, including celestial symbols, Greek lettering, interface and packaging concepts, as full and smaller WebPs.

## Alvera

- Page: alvera/index.html. Alvera-VF.woff2 reports Version 1.000, 1,060 internal glyphs and 1,018 Unicode mappings.
- Weight 400–700 and Grade 64–100, defaults 400 and 64. Four named instances: Regular and Bold, each in Circle and Square. The tester uses the original VF.
- Character Set has 971 entries, 970 unique strings, all supported by the VF cmap. The existing language list was retained without a new orthography audit.
- Four supplied application studies are available as responsive WebP images.

## Other fonts / new family

Dareva, Gin, and future products have no verified capability profile in this benchmark yet. Inspect their actual page and assets before assigning a main experience. Do not derive specifications or use cases solely from names or visual similarity. Add a compact evidence-backed profile when first audited, following the fields in `font-page-benchmark.md`.


## Neela

The product page and assets/fonts/neela expose 27 WOFF2 styles across three widths and nine weights. The tester switches between those files and uses the same editable headline to compare proportions. The existing gallery shows book covers, stationery, packaging and posters. Keep the existing glyph browser and licensing destinations.

## Wakaba

The page loads one display style from assets/fonts/Wakaba.woff2. Its editable tester toggles standard ligatures with the existing “office, fine flowers” example. The gallery shows the mug and summer shirt applications. Retain the glyph browser and existing licensing links.
