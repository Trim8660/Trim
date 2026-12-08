// ============================================================
// Product + category database.
// Maintained editorial catalogue. See the linked guides for product and label sources.
// No price feed, test scores or performance ranking is used.
// skinTypes: oily | dry | combo | sensitive | acne
// concerns:  acne | aging | brightening | hydration | redness
// ============================================================

const CATEGORIES = {
  "pimple-patches": {
    name: "Pimple Patches",
    h1: "Korean Pimple Patches: Compare Covers and Pack Options",
    answerBlock: "Start with the type of cover and the patch sizes, rather than a promise to clear every breakout. COSRX Acne Pimple Master Patch is a hydrocolloid option with mixed sizes. Compare the other packs by their exact label, count and dimensions. A surface patch can cover an individual spot; it is not a treatment for deep or recurring acne. These choices are based on product information, not an adhesion or makeup wear test.",
    criteria: ["Patch type on the exact pack", "Patch diameters and usable count", "Added ingredients on the label", "Thickness and visibility preference", "Application and removal directions"],
    faqs: [
      { q: "Do pimple patches work on deep, closed bumps?", a: "A surface hydrocolloid patch is most useful where there is fluid at the surface to absorb. It cannot drain a deep lump from below. Do not squeeze a spot to make a patch work; seek advice for persistent or painful breakouts." },
      { q: "Can I wear a pimple patch under makeup?", a: "Check the directions for the exact patch. Thickness and visibility vary, and we have not compared these packs under makeup. Apply the patch to clean, dry skin before skincare or makeup, then work carefully around it." },
      { q: "How long should I leave a pimple patch on?", a: "Follow the pack's directions rather than using one wear time for every patch. Remove it sooner if it loosens or becomes uncomfortable. Replace a saturated or soiled patch as directed, and peel it off gently." },
      { q: "How should I compare patch packs?", a: "Check the number of patches in the sizes you will actually use. Match the patch type and added ingredients too: similarly named packs may differ. A large count alone says nothing about adhesion, visibility or how your skin will tolerate the adhesive." },
    ],
  },
  "korean-sunscreen": {
    name: "Korean Sunscreens",
    h1: "Korean Sunscreens: Choose a Texture and Check the Label",
    answerBlock: "Consider Beauty of Joseon Relief Sun if you prefer a creamy, dewy sunscreen, or Round Lab Birch Juice if you want a moisture-focused formula. If you shop the SKIN1004 Hyalu-Cica range, check whether the label says Water-Fit Sun Serum or Tone Brightening. Compare the selected sunscreen's protection label, ingredients and finish. These are product-information choices, not tests of white cast, eye comfort or wear.",
    criteria: ["Protection label on the selected version", "Water-resistance statement and directions", "Cream, gel or serum-style preference", "Full ingredient list and known sensitivities", "Appearance at the directed application amount"],
    faqs: [
      { q: "Is a Korean sunscreen automatically a better choice?", a: "Choose the exact product by its protection label, directions and a texture you will use consistently. Country of origin alone does not tell you whether a sunscreen meets your needs. Check the selected formula rather than relying on the brand name." },
      { q: "Will these sunscreens leave a white cast?", a: "Appearance varies with the formula, skin tone, amount and products underneath. Compare unfiltered photos on skin similar to yours, and assess the directed amount rather than a thin swatch. We have not tested these products across skin tones." },
      { q: "How do I choose sunscreen for sensitive skin?", a: "Check the current ingredient list against ingredients you know bother your skin. Rice, centella or birch in a product name does not guarantee comfort. Introduce a new formula on its own and stop using it if it irritates your skin." },
      { q: "How should I apply and reapply sunscreen?", a: "Follow the product's directions and apply generously to exposed skin before makeup. When outdoors, reapply about every two hours and after swimming or sweating. For water exposure, choose a sunscreen explicitly labeled water resistant. Use shade and protective clothing too." },
    ],
  },
  "sheet-masks": {
    name: "Sheet Masks",
    h1: "Korean Sheet Masks: Compare Formulas and Formats",
    answerBlock: "Mediheal N.M.F Nude Gel is a hydrogel option; Torriden Dive-In is a sheet mask with a watery essence described by the brand. Compare these if you want an optional hydration step. Anua Peach and Some By Mi Retinol Intense have different ingredient themes, so check the full formula and directions before choosing. A mask can offer temporary comfort, but it does not replace moisturizer or promise an overnight change in tone or texture.",
    criteria: ["Hydrogel or sheet format", "Full formula, including scented botanicals", "Packet directions and wear time", "Single-use or shared-pack handling", "Selected pack count and essence amount"],
    faqs: [
      { q: "How often should I use a sheet mask?", a: "There is no need to mask every day. Follow the particular formula's directions and choose a frequency your skin tolerates. A product called Daily is not a reason to add it automatically to an existing routine, especially one with treatment ingredients." },
      { q: "What can I expect from a hydrating sheet mask?", a: "A hydrating mask may leave skin temporarily softer or more comfortable. The effect varies with the formula and your skin. It is an optional extra, not a replacement for a regular moisturizer or a treatment for acne and other skin conditions." },
      { q: "Should I rinse after a sheet mask?", a: "Follow the packet. Mediheal Nude Gel and Torriden Dive-In direct users to pat in remaining essence, but other masks may differ. Remove the mask and gently rinse off the product if it stings or burns. Do not reuse a single-use sheet." },
    ],
  },
  "snail-serum": {
    name: "Snail Mucin Serums",
    h1: "Snail Mucin Serums and Essences: Compare Optional Layers",
    answerBlock: "Consider COSRX Snail 96 if you want an optional hydrating layer and enjoy an elastic gel texture. Beauty of Joseon Revive combines ginseng with snail mucin for a different formula to compare. Jumiso pairs snail mucin with peptides; check the bottle size you select. If you browse the Purito results, confirm the exact product and ingredient list first. None of these choices comes with a tested promise to repair marks, firm skin or layer without pilling.",
    criteria: ["Exact product and ingredient identity", "Texture preference and settling time", "What the layer adds to your existing routine", "Animal-derived ingredient preference", "Selected bottle or set size"],
    faqs: [
      { q: "What is a realistic reason to try snail mucin?", a: "An optional hydrating layer is a practical starting point. The COSRX ingredient guide describes a gel-like formula with humectants. Choose by comfort and texture, rather than expecting the percentage in a product name to predict changes in marks or wrinkles. You can skip it if your moisturizer already does the job." },
      { q: "Is snail mucin vegan or cruelty-free?", a: "Snail secretion filtrate is animal-derived, so a formula containing it is not vegan. Animal-welfare and collection claims are a separate question. If those details affect your choice, ask the brand for current sourcing and auditing information for the exact product." },
      { q: "Can I add an essence to a routine with retinol or vitamin C?", a: "Follow the directions for each product and introduce one new item at a time. There is no single layering order or settling time for every formula. Keep layers modest if you notice pilling, and do not use an essence as a reason to continue a routine that irritates your skin." },
    ],
  },
  "lip-tint": {
    name: "Lip Tints",
    h1: "Korean Lip Tints: Choose Your Finish and Shade",
    answerBlock: "For a glossy look, compare the updated Rom&nd The Juicy Lasting Tint linked here. For a less glossy, blurred direction, look at Peripera Ink Airy Velvet or the linked 3CE Plush version. Choose the exact shade using lip swatches close to your natural lip color. Shade numbers can differ between versions, and neither the name nor finish guarantees meal-proof wear, even fading or a match for every skin tone.",
    criteria: ["Glossy or blurred finish preference", "Exact line, version and shade name", "Lip swatches near your natural lip color", "Comfort and ingredient sensitivities", "Touch-up needs and transfer expectations"],
    faqs: [
      { q: "How can I apply a lip tint evenly?", a: "If your lips feel dry, let a little balm settle and blot excess before applying tint. Start with a small amount, blend to the edge you want, and build gradually. Check the result after it settles. Bring the tint for touch-ups instead of expecting a fixed all-day wear time." },
      { q: "How should I compare water, velvet and glossy tints?", a: "Use those terms as finish clues, then check the exact formula and shade. A velvet-style tint is a direction for a softer, less glossy look; a glossy tint emphasizes shine. The words alone do not establish comfort, stain strength or transfer resistance on your lips." },
    ],
  },
  "cushion-foundation": {
    name: "Cushion Foundations",
    h1: "Korean Cushion Foundations: Match Shade, Finish and Coverage",
    answerBlock: "Consider CLIO Mesh Glow Essential if you want the luminous, medium-coverage look described in our cushion guide. Compare a velvet or semi-matte direction if you prefer less shine. Match depth and undertone in the exact range before choosing a compact: the linked CLIO, Rom&nd and Hera listings do not support blanket claims about deep shades. We have not tested wear or color changes. Check set contents and refill compatibility separately.",
    criteria: ["Exact formula and current shade options", "Depth and undertone on relevant swatches", "Coverage and finish as separate preferences", "Compact, refill or set contents", "Puff care and package directions"],
    faqs: [
      { q: "How do I check whether a cushion shade will match?", a: "Compare depth first, then undertone, using daylight swatches on skin similar to yours. Shade numbers are not universal across brands or formulas. If the selected range has no close match, skip it rather than assuming its darkest shade will work. Let a swatch settle before judging the color." },
      { q: "Should I choose a cushion or a liquid foundation?", a: "A cushion is a portable format for application and touch-ups. Choose the formula by coverage, finish and shade rather than assuming the format sets those qualities. Use a separate sunscreen before makeup; a few taps of cushion are not a dependable way to achieve its labeled SPF." },
      { q: "How do I choose and care for a cushion refill?", a: "Check that the refill matches the exact compact, formula and shade. A set name alone does not establish its contents. Keep the puff clean and let it dry fully before storage. Follow the product's expiry and opening guidance rather than assuming a fixed number of months per compact." },
    ],
  },
};

const SKIN_PROFILES = {
  "sensitive": {
    path: "sensitive-skin",
    navName: "Sensitive Skin",
    menuDescription: "Formula-conscious starting points",
    h1: "Sensitive Skin: Korean Beauty Choices to Compare",
    description: "A shortlist across sun care, hydration and spot care, drawn from our sensitive-skin catalogue tags. Check each formula against your own sensitivities.",
    principles: ["Fragrance-conscious choices", "Comfort before aggressive actives", "Introduce one product at a time"],
    categories: ["korean-sunscreen", "snail-serum", "pimple-patches"],
    match: ["sensitive"],
  },
  "oily": {
    path: "oily-acne-prone-skin",
    navName: "Oily & Acne-Prone",
    menuDescription: "Lightweight hydration and spot care",
    h1: "Oily & Acne-Prone Skin: Lightweight K-Beauty Picks",
    description: "A shortlist for comparing spot covers, sunscreen and makeup finishes, drawn from existing oily or acne-prone tags. Choose by formula and finish rather than expecting guaranteed wear or clearer skin.",
    principles: ["Lightweight layers", "Target spots without overdoing actives", "Comfort through the day"],
    categories: ["pimple-patches", "korean-sunscreen", "cushion-foundation"],
    match: ["oily", "acne"],
  },
  "dry": {
    path: "dry-dehydrated-skin",
    navName: "Dry & Dehydrated",
    menuDescription: "Hydration and texture preferences",
    h1: "Dry & Dehydrated Skin: Hydrating K-Beauty Picks",
    description: "A hydration-focused shortlist drawn from existing dry-skin tags. Compare textures and decide whether an extra layer adds anything to your usual moisturizer.",
    principles: ["Hydrate before adding more actives", "Seal in lightweight layers", "Prioritize a comfortable finish"],
    categories: ["snail-serum", "sheet-masks", "korean-sunscreen"],
    match: ["dry"],
  },
  "combo": {
    path: "combination-skin",
    navName: "Combination Skin",
    menuDescription: "Balanced routines without heavy layers",
    h1: "Combination Skin: Balanced Korean Beauty Picks",
    description: "A shortlist drawn from existing combination-skin tags. Compare finish and texture, then adjust how much you layer on different areas of your face.",
    principles: ["Balance hydration and weight", "Adjust layers by area", "Keep the core routine simple"],
    categories: ["korean-sunscreen", "cushion-foundation", "snail-serum"],
    match: ["combo"],
  },
};

// Copy is based on existing product records and guides, not personal wear tests.
const PRODUCTS = [
  // ---- Pimple patches ----
  { id: "cosrx-patch", cat: "pimple-patches", brand: "COSRX", name: "Acne Pimple Master Patch", slug: "cosrx-acne-pimple-master-patch-24-patches", pid: "1052684647", size: "24 patches", skinTypes: ["oily","combo","acne"], concerns: ["acne"], tags: ["Hydrocolloid","Mixed sizes","Spot cover"], pros: ["Mixed sizes let you choose a cover larger than the spot","A straightforward hydrocolloid option to compare"], cons: ["Do not confuse this pack with the thinner Clear Fit line","A surface cover cannot drain a deep, closed lump"] },
  { id: "oy-careplus", cat: "pimple-patches", brand: "Olive Young", name: "Care Plus Spot Patch", search: "Olive Young Care Plus", size: "Confirm pack count", skinTypes: ["oily","combo","acne"], concerns: ["acne"], tags: ["Spot patches","Pack check"], pros: ["A spot-cover pack to compare by patch size and count"], cons: ["Select the exact Care Plus pack from the search results","Check the label for patch type and added ingredients"] },
  { id: "sbm-miracle", cat: "pimple-patches", brand: "Some By Mi", name: "30 Days Miracle Clear Spot Patch", slug: "some-by-mi-30-days-miracle-clear-spot-patch-2023-version-18-pcs", pid: "1126677476", size: "18 patches", skinTypes: ["sensitive","acne"], concerns: ["acne","redness"], tags: ["Clear spot cover","2023 listing","18-patch pack"], pros: ["A smaller-count pack if you do not want a bulk option","Direct listing identifies the Clear Spot Patch version"], cons: ["Check this patch's label rather than the brand's toner ingredients","The Miracle name does not establish a result or wear time"] },
  { id: "pyunkang-patch", cat: "pimple-patches", brand: "Pyunkang Yul", name: "Calming Clear Spot Patch", slug: "pyunkang-yul-calming-clear-spot-patch-intensive-care-165-patches", pid: "1122127595", size: "165 patches", skinTypes: ["dry","sensitive"], concerns: ["acne","redness"], tags: ["Intensive Care listing","165-patch pack"], pros: ["A larger-count option if you expect repeated use","Direct listing distinguishes the Intensive Care pack"], cons: ["Check usable patch sizes before choosing a bulk pack","Check the adhesive and ingredient label against your sensitivities"] },
  { id: "anua-patch", cat: "pimple-patches", brand: "Anua", name: "Ultra-Thin Spot Cover Patch", slug: "anua-ultra-thin-spot-cover-patch-75-patches", pid: "1137905586", size: "75 patches", skinTypes: ["combo","sensitive","acne"], concerns: ["acne","redness"], tags: ["Ultra-Thin line","75-patch pack"], pros: ["A thin-cover option to compare if visibility matters","Linked pack offers an alternative to smaller-count packs"], cons: ["Check actual patch dimensions and directions on the pack","Thinness alone does not establish adhesion or skin comfort"] },

  // ---- Sunscreen ----
  { id: "boj-sun", cat: "korean-sunscreen", brand: "Beauty of Joseon", name: "Relief Sun: Rice + Probiotics", slug: "beauty-of-joseon-relief-sun-50ml", pid: "1137908658", size: "50ml", skinTypes: ["dry","combo","sensitive"], concerns: ["aging","brightening"], tags: ["Creamy texture","Dewy direction","Version check"], pros: ["Brand describes a creamy, lightweight texture","Consider it if you enjoy a moisturizer-like, dewy finish"], cons: ["A dewy finish may not suit your preference for less shine","Packaging may say Rice + Niacinamide; check the selected version"] },
  { id: "skin1004-sun", cat: "korean-sunscreen", brand: "Skin1004", name: "Hyalu-Cica Tone Brightening Sunscreen", search: "Skin1004 Hyalu-Cica", size: "Confirm selected size", skinTypes: ["oily","combo"], concerns: ["brightening","redness"], tags: ["Hyalu-Cica range","Exact-product check"], pros: ["A range to compare if you are considering a serum-style sunscreen"], cons: ["Confirm the full product name: Water-Fit and Tone Brightening are different names","Check the selected formula's label before relying on texture or ingredient descriptions"] },
  { id: "roundlab-sun", cat: "korean-sunscreen", brand: "Round Lab", name: "Birch Juice Moisturizing Sunscreen", slug: "round-lab-birch-juice-moisturizing-sunscreen-50ml", pid: "1122974582", size: "50ml", skinTypes: ["dry","sensitive"], concerns: ["hydration","aging"], tags: ["Moisture-focused","Birch Juice line","Formula check"], pros: ["Our ingredient guide lists birch sap and hyaluronic acid in the linked formula","Consider it if you want a moisture-focused sunscreen layer"], cons: ["Check the full formula for ingredients you know bother your skin","Try it with your usual moisturizer and makeup rather than assuming smooth layering"] },
  { id: "isntree-sun", cat: "korean-sunscreen", brand: "Isntree", name: "Hyaluronic Acid Watery Sun Gel", search: "Isntree Hyaluronic Sun Gel", size: "Confirm selected size", skinTypes: ["dry","combo"], concerns: ["hydration"], tags: ["Watery Sun Gel line","Hydration focus"], pros: ["A gel-style direction to compare with creamier sunscreens"], cons: ["Select the exact Watery Sun Gel rather than another Isntree sun product","A watery description does not guarantee a matte look or pilling-free makeup"] },
  { id: "anua-sun", cat: "korean-sunscreen", brand: "Anua", name: "Heartleaf Silky Moisture Sunscreen", slug: "anua-heartleaf-silky-moisture-sun-cream-50ml", pid: "1135246649", size: "50ml", skinTypes: ["sensitive","combo"], concerns: ["redness","hydration"], tags: ["Heartleaf line","Sun cream format"], pros: ["A moisture-focused sun cream to compare if you prefer that format","Direct listing identifies the Silky Moisture line"], cons: ["Check the full ingredient list rather than choosing by Heartleaf alone","Assess the finish with your usual layers; shine control has not been tested here"] },

  // ---- Sheet masks ----
  { id: "mediheal-nmf", cat: "sheet-masks", brand: "Mediheal", name: "N.M.F Nude Gel Mask Set", slug: "mediheal-n-m-f-nude-gel-mask-set-30ml-x-10-sheets", pid: "1138037593", size: "10 masks", skinTypes: ["dry","combo","oily"], concerns: ["hydration"], tags: ["Hydrogel format","Hydration focus","10-sheet listing"], pros: ["Transparent hydrogel format for readers who prefer gel to a fabric sheet","Our ingredient guide lists glycerin and hyaluronic acid in the published formula"], cons: ["Published formula includes rose flower water and ylang-ylang flower oil","Follow the packet's timer rather than leaving it on overnight"] },
  { id: "torriden-mask", cat: "sheet-masks", brand: "Torriden", name: "Dive-In Low Molecular Hyaluronic Acid Mask", search: "Torriden Dive-In Mask", size: "Confirm pack count", skinTypes: ["sensitive","dry"], concerns: ["hydration","redness"], tags: ["Sheet mask","Watery essence direction","Hydration focus"], pros: ["Brand describes a watery essence and soft, flexible sheet","A sheet-format alternative to Mediheal's hydrogel example"], cons: ["Select the exact mask pack rather than the Dive-In serum","Review the full label, including botanical extracts, for your sensitivities"] },
  { id: "anua-peach", cat: "sheet-masks", brand: "Anua", name: "Peach 70% Niacin Serum Mask", slug: "anua-peach-70-niacin-serum-mask-kpop-demon-hunters-collaboration-25ml", pid: "1137266762", size: "Confirm pack count", skinTypes: ["combo","oily","dry"], concerns: ["brightening"], tags: ["Peach Niacin line","Collaboration listing"], pros: ["A Peach Niacin formula to compare with hydration-focused mask options","Direct link identifies the collaboration listing"], cons: ["Confirm how many masks are included in the selected option","Try a new formula before an event rather than expecting one-use brightening"] },
  { id: "abib-mask", cat: "sheet-masks", brand: "Abib", name: "Gummy Sheet Mask Hyaluron Sticker", search: "Abib Gummy Sheet Mask", size: "Confirm pack count", skinTypes: ["dry","sensitive"], concerns: ["hydration","aging"], tags: ["Gummy Sheet Mask line","Hyaluron variant check"], pros: ["A sheet-mask line to compare if fit is a priority"], cons: ["Choose the Hyaluron Sticker variant from the search results","Fit and slipping have not been compared here; follow the pack's wear directions"] },
  { id: "somebymi-mask", cat: "sheet-masks", brand: "Some By Mi", name: "Retinol Intense Daily Mask", slug: "some-by-mi-retinol-intense-daily-mask-30-sheets", pid: "1125958170", size: "30 masks", skinTypes: ["combo","oily"], concerns: ["aging","acne"], tags: ["Retinol Intense line","30-sheet listing","Routine check"], pros: ["A multi-sheet option if you prefer one pack over separate pouches"], cons: ["Review how this formula fits with treatment products already in your routine","Daily in the name is not a reason to assume daily use will suit your skin","Follow the pack's handling and closing instructions"] },

  // ---- Snail serum ----
  { id: "cosrx-snail", cat: "snail-serum", brand: "COSRX", name: "Advanced Snail 96 Mucin Power Essence", slug: "cosrx-advanced-snail-96-mucin-power-essence-100ml", pid: "1052684695", size: "100ml", skinTypes: ["oily","combo","dry","sensitive"], concerns: ["acne","hydration","redness"], tags: ["Snail filtrate","Elastic gel","Optional hydration"], pros: ["An optional hydrating layer if your routine needs one","Our ingredient guide describes an elastic gel and no added fragrance"], cons: ["The texture can feel tacky while it settles","Contains animal-derived snail filtrate","Skip an extra layer if your moisturizer already keeps skin comfortable"] },
  { id: "boj-snail", cat: "snail-serum", brand: "Beauty of Joseon", name: "Revive Serum: Ginseng + Snail Mucin", slug: "beauty-of-joseon-revive-serum", pid: "1106273718", size: "30ml", skinTypes: ["dry","combo","sensitive"], concerns: ["aging","redness"], tags: ["Ginseng + snail","Serum format"], pros: ["Combines ginseng and snail mucin in a serum option","A different formula to compare with a snail-focused essence"], cons: ["Choose by the full formula rather than expecting tested firming benefits","Contains animal-derived snail mucin"] },
  { id: "mizon-snail", cat: "snail-serum", brand: "Mizon", name: "Snail Repair Intensive Ampoule", slug: "mizon-snail-repair-intensive-ampoule-30ml-30ml", pid: "1052813627", size: "Confirm set contents", skinTypes: ["dry","sensitive"], concerns: ["aging","hydration"], tags: ["Ampoule format","Set check"], pros: ["An ampoule-format option to compare with the listed essences"], cons: ["Confirm the selected bottle or set quantity before ordering","Check the current formula for fragrance and other known sensitivities","Repair in the name does not establish a measured repair result"] },
  { id: "jumiso-snail", cat: "snail-serum", brand: "Jumiso", name: "Snail Mucin 95 + Peptide Essence", slug: "jumiso-snail-mucin-95-peptide-facial-essence-140ml", pid: "1129690857", size: "Confirm selected size", skinTypes: ["combo","oily"], concerns: ["aging","acne"], tags: ["Snail + peptide line","Size check"], pros: ["A snail-and-peptide formula to compare if that combination interests you"], cons: ["Check the bottle size on the selected listing before comparing it with another essence","Peptide in the name does not establish a collagen result or a lighter texture"] },
  { id: "purito-snail", cat: "snail-serum", brand: "Purito", name: "Seoul Snail Repair Essence", search: "Purito Snail", size: "Confirm exact product", skinTypes: ["sensitive","dry"], concerns: ["hydration","redness"], tags: ["Product identity check","Formula check"], pros: ["Check the retailer’s search results if you are looking for a specific Purito essence"], cons: ["Confirm the full product name and current ingredient list","The search results alone cannot tell you whether a formula is vegan or contains snail filtrate"] },

  // ---- Lip tint ----
  { id: "romand-juicy", cat: "lip-tint", brand: "Rom&nd", name: "Juicy Lasting Tint", slug: "romand-the-juicy-lasting-tint-23-colors-01-pomelo-skin", pid: "1134228333", size: "Confirm selected size", skinTypes: ["dry","combo","oily"], concerns: [], tags: ["Glossy direction","Updated The Juicy line","Shade check"], pros: ["Brand describes the linked updated line as high-shine","Consider it if visible gloss is part of the look you want"], cons: ["Linked item is The Juicy Lasting Tint; older shade numbers may differ","Plan to refresh shine after eating or drinking"] },
  { id: "peripera-airy", cat: "lip-tint", brand: "Peripera", name: "Ink Airy Velvet Tint", slug: "peripera-ink-airy-velvet-ad-15-colors-15-soft-coral", pid: "1072397089", size: "Confirm selected size", skinTypes: ["oily","combo"], concerns: [], tags: ["Velvet direction","AD listing","Shade check"], pros: ["A velvet-style option if you prefer a less glossy lip","Compare a small amount for a softer color edge"], cons: ["Match swatches to the exact AD version and shade","Check how the finish sits on dry areas rather than expecting instant smoothing"] },
  { id: "3ce-velvet", cat: "lip-tint", brand: "3CE", name: "Velvet Lip Tint", slug: "3ce-velvet-lip-tint-plush-19-colors-01-speak-up-4g", pid: "1136365210", size: "4g", skinTypes: ["dry","combo"], concerns: [], tags: ["Velvet direction","Plush listing","Shade check"], pros: ["A velvet-style direction to compare with glossy tints","Direct listing identifies the Plush version"], cons: ["Use Plush-specific swatches rather than assuming older Velvet shades match","Choose by your natural lip color rather than a skin-tone suitability claim"] },
  { id: "dasique-water", cat: "lip-tint", brand: "Dasique", name: "Water Blur Tint", search: "Dasique Water Blur Tint", size: "Confirm selected size", skinTypes: ["combo","sensitive"], concerns: [], tags: ["Water Blur line","Shade check"], pros: ["A blur-finish direction to compare if you prefer a softer lip edge"], cons: ["Select the exact Water Blur line and shade from the search results","Check the lip outline in a mirror rather than assuming effortless application"] },
  { id: "etude-glow", cat: "lip-tint", brand: "Etude", name: "Dear Darling Water Gel Tint", search: "Etude Dear Darling Tint", size: "Confirm selected size", skinTypes: ["oily","acne"], concerns: [], tags: ["Water Gel line","Variant check"], pros: ["A water-gel format to compare with the glossy and velvet options"], cons: ["Choose the Water Gel variant rather than another Dear Darling product","Apply a light layer first and check the color after it settles"] },

  // ---- Cushion ----
  { id: "clio-mesh", cat: "cushion-foundation", brand: "Clio", name: "Kill Cover Mesh Glow Cushion", slug: "clio-kill-cover-mesh-glow-essential-cushion-set-5-colors-19c-light", pid: "1133919457", size: "Confirm set contents", skinTypes: ["combo","dry","oily"], concerns: ["brightening"], tags: ["Mesh Glow Essential","Luminous direction","Medium coverage description"], pros: ["Our ingredient guide lists a luminous finish and medium coverage","Consider it if you want a reflective rather than flat-looking base"], cons: ["Use the linked Essential shade range, not another Kill Cover chart","Confirm the shade and included refill before choosing a set"] },
  { id: "espoir-velvet", cat: "cushion-foundation", brand: "Espoir", name: "Pro Tailor Be Velvet Cushion", search: "Espoir Pro Tailor Be Velvet", size: "Confirm set contents", skinTypes: ["oily","combo","acne"], concerns: ["acne"], tags: ["Be Velvet line","Less-shiny direction","Version check"], pros: ["A velvet-finish direction to compare if you prefer less shine"], cons: ["Select the exact version before comparing shades and refills","Assess it over your usual skincare rather than expecting a fixed wear time"] },
  { id: "romand-bare", cat: "cushion-foundation", brand: "Rom&nd", name: "Bare Water Cushion", slug: "romand-bare-water-cushion-5-colors-05-sand-25", pid: "1118904716", size: "Confirm selected size", skinTypes: ["combo","dry","sensitive"], concerns: ["redness"], tags: ["Bare Water line","Exact-shade check"], pros: ["A Bare Water compact to compare if you prefer a lighter-looking base"], cons: ["Check the actual Sand 25 swatch; the shade name does not establish a deep-skin match","Let a swatch settle rather than relying on a no-oxidation claim"] },
  { id: "hera-black", cat: "cushion-foundation", brand: "Hera", name: "Black Foundation Cushion", slug: "hera-black-cushion-foundation-set-9-colors-2024-version-27n1", pid: "1102378508", size: "Confirm set contents", skinTypes: ["combo","oily"], concerns: ["aging"], tags: ["Black Cushion line","2024 listing","Semi-matte direction"], pros: ["A semi-matte direction to compare with luminous cushions","Direct listing identifies a version and shade for swatch matching"], cons: ["Match swatches to the selected 2024 version and shade","Check the linked range and set contents rather than relying on a brand-wide shade count"] },
  { id: "naming-cushion", cat: "cushion-foundation", brand: "NAMING.", name: "Layered Fit Cushion", search: "NAMING Cushion", size: "Confirm selected size", skinTypes: ["dry","sensitive"], concerns: ["hydration"], tags: ["Layered Fit line","Formula and shade check"], pros: ["A Layered Fit compact to compare if you are looking at a dewy base"], cons: ["Confirm the exact line, finish and shade from the search results","Check the formula against your sensitivities and verify refill compatibility"] },
];
