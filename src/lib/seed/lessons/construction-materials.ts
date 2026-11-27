import type { SeedLesson } from "../types.ts";

// Sprint 1 · Construction Materials: original bilingual lessons.
// Code values follow IS 1077, IS 383, IS 456:2000, IS 10262 and IS 13311 (concepts, no reproduced text).

export const materialsLessons: SeedLesson[] = [
  {
    topic: "cmm-bricks-stones",
    slug: "bricks-and-building-stones",
    difficulty: "beginner",
    minutes: 30,
    title: "Bricks & Building Stones: Manufacture, Classification & Tests",
    summary: "Brick-earth composition, moulding and burning (clamps and kilns), standard sizes, classes and field and lab tests; the geological classification of stones, their tests and quarrying.",
    intro: String.raw`Bricks and stones are the oldest masonry materials and still feature in almost every SSC JE paper: composition of brick earth, the standard size, the kilns, and which test checks which property.`,
    objectives: ["State the constituents of good brick earth and their roles", "Describe moulding and burning of bricks", "Recall the standard size, classes and acceptance tests", "Classify stones geologically and match each test to its purpose"],
    prerequisites: ["None"],
    shortNotes: String.raw`
- Brick earth: **silica 50–60%**, **alumina 20–30%**, lime up to ~10%, magnesia < 1%, iron oxide 5–6% (red colour).
- Excess alumina → cracking and warping on drying; excess silica → brittle; lumps of lime → splitting; alkalis → **efflorescence**.
- Manufacture: preparation of clay → moulding → drying → burning (about 1000–1200 °C).
- Kilns: clamp (intermittent); **Bull's trench** and **Hoffman** kilns (continuous).
- Modular size **190 × 90 × 90 mm** (nominal 200 × 100 × 100 mm with mortar); weight ≈ 3–3.5 kg.
- Water absorption ≤ **20%** of dry weight for common burnt bricks (lower for higher classes).
- Stones: **igneous** (granite, basalt), **sedimentary** (sandstone, limestone, laterite), **metamorphic** (marble ← limestone, quartzite ← sandstone, slate ← shale, gneiss ← granite).
- Smith's test → soluble earthy matter; acid test → weathering resistance; attrition test → wear resistance.
`,
    body: String.raw`
## Brick earth
| Constituent | Typical share | Role and effect of excess |
|---|---|---|
| Silica | 50–60% | Prevents shrinkage and cracking; excess makes bricks brittle |
| Alumina | 20–30% | Gives plasticity for moulding; excess causes shrinkage and warping |
| Lime | up to ~10% | Helps silica fuse; lumps cause splitting (lime "bursts") |
| Iron oxide | 5–6% | Fusing; gives the red colour |
| Magnesia | < 1% | Yellow tint; excess causes decay |

**Harmful ingredients:** lumps of lime, alkalis (efflorescence), pebbles, organic matter, iron pyrites.

## Manufacture
1. **Preparation of clay:** unsoiling, digging, cleaning, weathering, blending and **tempering** (in a pug mill).
2. **Moulding:** hand moulding (ground or table) or machine moulding. A **frog** (depression) on the face gives a key for mortar.
3. **Drying:** to reduce moisture before burning.
4. **Burning:** in **clamps** (intermittent, cheap, uneven) or **kilns**: Bull's trench and Hoffman kilns are **continuous** and give more uniform bricks.

## Size, classes and tests
- **Modular brick:** 190 × 90 × 90 mm; with 10 mm mortar joints the nominal size is 200 × 100 × 100 mm.
- **Classes** (IS 1077) are named by minimum average compressive strength, from 3.5 to 35 N/mm².
- Traditional grading: first class (well burnt, metallic ring, sharp edges), second class, third class, and over-burnt **jhama** bricks (used as aggregate).

| Test | Checks |
|---|---|
| Compressive strength | Load-carrying class |
| Water absorption (24 h immersion) | Density and burning; ≤ 20% for common bricks |
| Efflorescence | Soluble salts (nil, slight, moderate, heavy, serious) |
| Dimension tolerance (20 bricks together) | Size uniformity |
| Hardness, soundness (field) | Scratch with a nail; metallic ring when struck together |

**Special bricks:** fire bricks (refractory, high alumina/silica), fly-ash bricks, engineering bricks, perforated and hollow bricks.

## Building stones
**Geological classification:**
- **Igneous:** cooled from magma: granite, basalt, trap.
- **Sedimentary:** deposited in layers: sandstone, limestone, laterite, shale.
- **Metamorphic:** altered by heat and pressure: marble (from limestone), quartzite (sandstone), slate (shale), gneiss (granite).

**Physical classification:** stratified (sedimentary, split along layers), unstratified (igneous), foliated (metamorphic).
**Chemical classification:** siliceous, argillaceous (clay-rich), calcareous (lime-rich).

**Qualities of good stone:** high crushing strength, water absorption < 5%, durability, hardness, toughness, workability, good appearance; specific gravity about 2.4–2.8.

| Test | Checks |
|---|---|
| Crushing strength | Strength |
| Water absorption | Porosity |
| Attrition (Deval) | Wear and abrasion resistance |
| Hardness (Mohs scale) | Scratch hardness |
| Impact | Toughness |
| Smith's test | Soluble earthy and mineral matter |
| Acid test | Weathering resistance (calcareous content) |
| Crystallisation test | Durability against salts |

**Quarrying:** by hand tools (wedging), heating, or blasting. **Seasoning:** stones are left exposed for 6–12 months so the **quarry sap** dries out. **Dressing** shapes the stone (rough, hammer-dressed, ashlar).
`,
    examples: String.raw`
**Q.** A brick sample weighs 3.00 kg dry and 3.54 kg after 24 h immersion. Is it acceptable as a common burnt clay brick?

*Solution:* water absorption $= \dfrac{3.54 - 3.00}{3.00}\times100 = 18\%$, which is ≤ 20%, so it passes.

**Q.** Marble is formed by metamorphism of which rock?

*Answer:* **Limestone** (sedimentary, calcareous).
`,
    applications: String.raw`
- Load-bearing walls, partition walls, brick-on-edge flooring and drains.
- Stones for foundations, masonry, flooring (marble, granite, Kota stone) and as coarse aggregate.
`,
    mistakes: String.raw`
- Saying alumina prevents shrinkage. Silica does; alumina gives plasticity and causes shrinkage in excess.
- Confusing the modular size (190 × 90 × 90) with the nominal size (200 × 100 × 100).
- Calling clamp burning continuous. Bull's trench and Hoffman kilns are continuous.
`,
    tips: String.raw`
- Silica ≈ half, alumina ≈ a quarter of brick earth.
- Metamorphic pairs: lime→**m**arble, sand→quart**z**ite, shale→**sl**ate, granite→**g**neiss.
`,
    recap: String.raw`Good brick earth is mostly silica with a quarter alumina; bricks are tempered, moulded, dried and burnt (clamps or continuous kilns). Modular size 190 × 90 × 90 mm; check strength, absorption (≤ 20%) and efflorescence. Stones are igneous, sedimentary or metamorphic; each test targets one property.`,
    checklist: ["I know the brick-earth constituents and their roles", "I can describe brick manufacture and the kiln types", "I know the modular and nominal brick sizes", "I can match brick and stone tests to their purpose", "I can classify stones and name metamorphic pairs"],
    hi: {
      title: "ईंट एवं भवन-पत्थर: निर्माण, वर्गीकरण एवं परीक्षण",
      summary: "ईंट मिट्टी का संघटन, ढलाई व पकाई (क्लैंप व भट्ठे), मानक आकार, श्रेणियाँ तथा क्षेत्र व प्रयोगशाला परीक्षण; पत्थरों का भूवैज्ञानिक वर्गीकरण, परीक्षण और उत्खनन।",
      intro: String.raw`ईंट और पत्थर सबसे पुरानी चिनाई सामग्रियाँ हैं और लगभग हर SSC JE प्रश्नपत्र में आती हैं: ईंट मिट्टी का संघटन, मानक आकार, भट्ठे, और कौन-सा परीक्षण कौन-सा गुण जाँचता है।`,
      objectives: ["अच्छी ईंट मिट्टी के घटक व उनकी भूमिका बताना", "ईंटों की ढलाई व पकाई समझाना", "मानक आकार, श्रेणियाँ व स्वीकृति परीक्षण याद करना", "पत्थरों का भूवैज्ञानिक वर्गीकरण व हर परीक्षण का उद्देश्य मिलाना"],
      prerequisites: ["कोई नहीं"],
      shortNotes: String.raw`
- ईंट मिट्टी: **सिलिका 50–60%**, **एलुमिना 20–30%**, चूना लगभग 10% तक, मैग्नीशिया < 1%, आयरन ऑक्साइड 5–6% (लाल रंग)।
- अधिक एलुमिना → सूखने पर दरारें व ऐंठन; अधिक सिलिका → भंगुर; चूने की गाँठें → फटना; क्षार → **लवण-उत्फुल्लन (efflorescence)**।
- निर्माण: मिट्टी की तैयारी → ढलाई → सुखाना → पकाना (लगभग 1000–1200 °C)।
- भट्ठे: क्लैंप (आंतरायिक); **बुल्स ट्रेंच** व **हॉफमैन** भट्ठे (सतत)।
- मॉड्यूलर आकार **190 × 90 × 90 mm** (मसाले सहित नाममात्र 200 × 100 × 100 mm); भार ≈ 3–3.5 kg।
- सामान्य पकी ईंटों का जल अवशोषण शुष्क भार का ≤ **20%** (उच्च श्रेणियों हेतु कम)।
- पत्थर: **आग्नेय** (ग्रेनाइट, बेसाल्ट), **अवसादी** (बलुआ पत्थर, चूना पत्थर, लैटेराइट), **कायांतरित** (संगमरमर ← चूना पत्थर, क्वार्टज़ाइट ← बलुआ पत्थर, स्लेट ← शेल, नीस ← ग्रेनाइट)।
- स्मिथ परीक्षण → घुलनशील मिट्टी पदार्थ; अम्ल परीक्षण → अपक्षय प्रतिरोध; घर्षण (attrition) परीक्षण → घिसाव प्रतिरोध।
`,
      body: String.raw`
## ईंट मिट्टी
| घटक | सामान्य अंश | भूमिका व अधिकता का प्रभाव |
|---|---|---|
| सिलिका | 50–60% | संकुचन व दरारें रोकती है; अधिकता से ईंट भंगुर |
| एलुमिना | 20–30% | ढलाई हेतु सुघट्यता देती है; अधिकता से संकुचन व ऐंठन |
| चूना | लगभग 10% तक | सिलिका को पिघलने में सहायक; गाँठें ईंट को फाड़ती हैं |
| आयरन ऑक्साइड | 5–6% | द्रवण; लाल रंग देता है |
| मैग्नीशिया | < 1% | पीली आभा; अधिकता से क्षय |

**हानिकारक अवयव:** चूने की गाँठें, क्षार (लवण-उत्फुल्लन), कंकड़, कार्बनिक पदार्थ, आयरन पाइराइट।

## निर्माण
1. **मिट्टी की तैयारी:** ऊपरी मिट्टी हटाना, खुदाई, सफ़ाई, अपक्षयन, मिश्रण और **टेम्परिंग** (पग मिल में)।
2. **ढलाई:** हाथ से (भूमि या मेज़ पर) या मशीन से। सतह पर **फ्रॉग** (गड्ढा) मसाले हेतु पकड़ देता है।
3. **सुखाना:** पकाने से पहले नमी कम करना।
4. **पकाना:** **क्लैंप** (आंतरायिक, सस्ता, असमान) या **भट्ठों** में: बुल्स ट्रेंच व हॉफमैन भट्ठे **सतत** हैं और अधिक एकसमान ईंटें देते हैं।

## आकार, श्रेणियाँ एवं परीक्षण
- **मॉड्यूलर ईंट:** 190 × 90 × 90 mm; 10 mm मसाला जोड़ सहित नाममात्र आकार 200 × 100 × 100 mm।
- **श्रेणियाँ** (IS 1077) न्यूनतम औसत संपीडन सामर्थ्य से नामित, 3.5 से 35 N/mm² तक।
- पारंपरिक श्रेणी: प्रथम श्रेणी (अच्छी पकी, धात्विक खनक, तीखे किनारे), द्वितीय, तृतीय, और अधिक पकी **झामा** ईंटें (एग्रीगेट के रूप में प्रयुक्त)।

| परीक्षण | जाँचता है |
|---|---|
| संपीडन सामर्थ्य | भार-वहन श्रेणी |
| जल अवशोषण (24 h डुबोकर) | घनत्व व पकाई; सामान्य ईंटों हेतु ≤ 20% |
| लवण-उत्फुल्लन | घुलनशील लवण (शून्य, हल्का, मध्यम, भारी, गंभीर) |
| आयाम सहनशीलता (20 ईंटें एक साथ) | आकार की एकरूपता |
| कठोरता, सुदृढ़ता (क्षेत्र) | नाखून से खरोंच; आपस में टकराने पर धात्विक खनक |

**विशेष ईंटें:** अग्नि ईंटें (दुर्गलनीय, उच्च एलुमिना/सिलिका), फ्लाई-ऐश ईंटें, इंजीनियरिंग ईंटें, छिद्रित व खोखली ईंटें।

## भवन-पत्थर
**भूवैज्ञानिक वर्गीकरण:**
- **आग्नेय:** मैग्मा के ठंडा होने से: ग्रेनाइट, बेसाल्ट, ट्रैप।
- **अवसादी:** परतों में जमे: बलुआ पत्थर, चूना पत्थर, लैटेराइट, शेल।
- **कायांतरित:** ताप व दाब से परिवर्तित: संगमरमर (चूना पत्थर से), क्वार्टज़ाइट (बलुआ पत्थर), स्लेट (शेल), नीस (ग्रेनाइट)।

**भौतिक वर्गीकरण:** स्तरित (अवसादी, परतों के साथ फटते), अस्तरित (आग्नेय), पत्रित (कायांतरित)।
**रासायनिक वर्गीकरण:** सिलिकामय, मृण्मय (मिट्टी-प्रधान), चूनेदार।

**अच्छे पत्थर के गुण:** उच्च संपीडन सामर्थ्य, जल अवशोषण < 5%, टिकाऊपन, कठोरता, चीमड़पन, सुकार्यता, अच्छा रूप; विशिष्ट गुरुत्व लगभग 2.4–2.8।

| परीक्षण | जाँचता है |
|---|---|
| संपीडन सामर्थ्य | सामर्थ्य |
| जल अवशोषण | सरंध्रता |
| घर्षण (डेवल) | घिसाव प्रतिरोध |
| कठोरता (मोह्स पैमाना) | खरोंच कठोरता |
| संघट्ट (Impact) | चीमड़पन |
| स्मिथ परीक्षण | घुलनशील मिट्टी व खनिज पदार्थ |
| अम्ल परीक्षण | अपक्षय प्रतिरोध (चूनेदार अंश) |
| क्रिस्टलीकरण परीक्षण | लवणों के विरुद्ध टिकाऊपन |

**उत्खनन:** हाथ के औज़ारों (वेजिंग), ताप, या विस्फोटन द्वारा। **संशोषण:** पत्थरों को 6–12 महीने खुला छोड़ा जाता है ताकि **खदान रस (quarry sap)** सूख जाए। **गढ़ाई** पत्थर को आकार देती है (खुरदरी, हथौड़ा-गढ़ी, एश्लर)।
`,
      examples: String.raw`
**प्रश्न।** एक ईंट का शुष्क भार 3.00 kg और 24 h डुबोने के बाद 3.54 kg है। क्या यह सामान्य पकी मिट्टी की ईंट के रूप में स्वीकार्य है?

*हल:* जल अवशोषण $= \dfrac{3.54 - 3.00}{3.00}\times100 = 18\%$, जो ≤ 20% है, अतः स्वीकार्य।

**प्रश्न।** संगमरमर किस चट्टान के कायांतरण से बनता है?

*उत्तर:* **चूना पत्थर** (अवसादी, चूनेदार)।
`,
      applications: String.raw`
- भार-वाही दीवारें, विभाजक दीवारें, ईंट-किनारा फ़र्श और नालियाँ।
- नींव, चिनाई, फ़र्श (संगमरमर, ग्रेनाइट, कोटा पत्थर) तथा मोटे एग्रीगेट हेतु पत्थर।
`,
      mistakes: String.raw`
- यह कहना कि एलुमिना संकुचन रोकती है; सिलिका रोकती है, एलुमिना सुघट्यता देती है और अधिकता में संकुचन लाती है।
- मॉड्यूलर आकार (190 × 90 × 90) को नाममात्र आकार (200 × 100 × 100) से भ्रमित करना।
- क्लैंप पकाई को सतत कहना; बुल्स ट्रेंच व हॉफमैन भट्ठे सतत हैं।
`,
      tips: String.raw`
- ईंट मिट्टी में सिलिका ≈ आधी, एलुमिना ≈ एक-चौथाई।
- कायांतरित जोड़े: चूना→संगमरमर, बालू→क्वार्टज़ाइट, शेल→स्लेट, ग्रेनाइट→नीस।
`,
      recap: String.raw`अच्छी ईंट मिट्टी में अधिकांश सिलिका और एक-चौथाई एलुमिना होती है; ईंटें टेम्पर, ढाली, सुखाई और पकाई जाती हैं (क्लैंप या सतत भट्ठे)। मॉड्यूलर आकार 190 × 90 × 90 mm; सामर्थ्य, अवशोषण (≤ 20%) व लवण-उत्फुल्लन जाँचें। पत्थर आग्नेय, अवसादी या कायांतरित होते हैं; हर परीक्षण एक गुण जाँचता है।`,
      checklist: ["मुझे ईंट मिट्टी के घटक व उनकी भूमिका पता है", "मैं ईंट निर्माण व भट्ठों के प्रकार समझा सकता हूँ", "मुझे मॉड्यूलर व नाममात्र ईंट आकार पता हैं", "मैं ईंट व पत्थर परीक्षणों को उद्देश्य से मिला सकता हूँ", "मैं पत्थरों का वर्गीकरण कर कायांतरित जोड़े बता सकता हूँ"],
    },
  },
  {
    topic: "cmm-aggregates-mortar",
    slug: "aggregates-grading-mortar",
    difficulty: "beginner",
    minutes: 30,
    title: "Aggregates: Grading, Fineness Modulus, Bulking & Mortar",
    summary: "Fine and coarse aggregates, sieve analysis and fineness modulus, bulking of sand, shape indices, mechanical tests with IS 383 limits, and types and proportions of mortar.",
    intro: String.raw`Aggregates make up roughly three-quarters of the volume of concrete, so their grading, shape and strength control workability, economy and durability. Mortar binds masonry units. Expect numericals on fineness modulus and bulking, and factual questions on test limits.`,
    objectives: ["Classify aggregates by size, shape and grading", "Compute the fineness modulus from sieve analysis", "Explain bulking of sand and correct for it", "Recall aggregate test limits and mortar proportions"],
    prerequisites: ["Basic percentages"],
    shortNotes: String.raw`
- Fine aggregate passes the **4.75 mm** sieve; coarse aggregate is retained on it.
- **Fineness modulus** = (sum of cumulative % retained on the standard sieves) / 100. Sand: fine 2.2–2.6, medium 2.6–2.9, coarse 2.9–3.2.
- **Bulking of sand:** moist sand occupies more volume; maximum at about **4–6% moisture**, up to 20–40% increase (more for fine sand). Saturated sand shows no bulking.
- **Flaky:** least dimension < **0.6** × mean size. **Elongated:** greatest dimension > **1.8** × mean size.
- IS 383 limits for wearing surfaces / others: crushing value **30% / 45%**, impact value **30% / 45%**, Los Angeles abrasion **30% / 50%**.
- Specific gravity of normal aggregates ≈ 2.6–2.7.
- Mortar: masonry 1:4 to 1:6 (cement:sand), plaster 1:4 to 1:6, pointing 1:2 to 1:3.
`,
    body: String.raw`
## Classification of aggregates
- **By size:** fine (< 4.75 mm) and coarse (> 4.75 mm); all-in aggregate contains both.
- **By shape:** rounded (river gravel: best workability, weaker bond), irregular, **angular** (crushed stone: better bond and strength, needs more paste), flaky and elongated (undesirable).
- **By origin and density:** natural, crushed, lightweight (pumice, expanded clay), heavyweight (barytes, for radiation shielding).

## Grading and fineness modulus
**Grading** is the particle-size distribution, found by **sieve analysis**. Standard IS sieves: 80, 40, 20, 10, 4.75, 2.36, 1.18 mm and 600, 300, 150 µm.

$$FM = \frac{\sum \text{cumulative \% retained on standard sieves}}{100}$$

A higher FM means a coarser aggregate.
- **Well graded:** all sizes present; fewest voids.
- **Uniformly graded:** a narrow range of sizes.
- **Gap graded:** some intermediate sizes missing.

IS 383 places fine aggregates in **grading zones I–IV**, with zone I the coarsest.

## Bulking of sand
Thin films of water around particles push them apart, so **damp sand occupies more volume** than dry sand. Bulking peaks at about 4–6% moisture (20–40% increase, more for finer sand) and **vanishes when the sand is saturated**. Volume batching must allow for it, or the mix will be short of sand.

$$\text{Bulking (\%)} = \frac{h_{\text{moist}} - h_{\text{saturated}}}{h_{\text{saturated}}}\times100$$

## Shape and mechanical tests
| Property | Test / index | Limit (wearing / other) |
|---|---|---|
| Flakiness | Least dimension < 0.6 × mean | Usually ≤ 25–30% combined |
| Elongation | Greatest dimension > 1.8 × mean | |
| Crushing strength | Aggregate crushing value | ≤ 30% / ≤ 45% |
| Toughness | Aggregate impact value | ≤ 30% / ≤ 45% |
| Hardness / wear | Los Angeles abrasion | ≤ 30% / ≤ 50% |
| Soundness | Sodium / magnesium sulphate cycles | Loss ≤ 12% / 18% |

Deleterious materials: clay lumps, silt, organic impurities, coal, mica; alkali-reactive silica (causes **alkali–aggregate reaction**).

## Mortar
**Mortar** = binder (cement, lime or mud) + fine aggregate + water. Functions: bind units, distribute load, fill joints and seal against weather.
| Use | Typical cement : sand |
|---|---|
| Load-bearing masonry | 1:4 to 1:6 |
| Plastering | 1:4 to 1:6 (1:3 for exposed or ceiling work) |
| Pointing | 1:2 to 1:3 |

Other types: lime mortar (slow setting, workable), **mud mortar** (cheap, low strength), gauged mortar (cement–lime), and lightweight, fire-resistant or packing mortars.
`,
    examples: String.raw`
**Example 1: fineness modulus.** Cumulative % retained on the standard sieves (4.75 mm down to 150 µm): 2, 10, 30, 55, 80, 98. On 10 mm and larger: 0.

$$FM = \frac{2 + 10 + 30 + 55 + 80 + 98}{100} = 2.75\ \text{(medium sand)}$$

**Example 2: bulking.** Damp sand fills a jar to 150 mm; flooded with water it settles to 125 mm:

$$\text{Bulking} = \frac{150 - 125}{125}\times100 = 20\%$$

So to place 1 m³ of dry-equivalent sand by volume, measure 1.20 m³ of this damp sand.
`,
    applications: String.raw`
- Selecting sand zones and coarse aggregate grading for concrete mix design.
- Correcting volume batching for bulking on small sites.
- Choosing aggregates for wearing courses (pavements, floors) by abrasion and impact tests.
`,
    mistakes: String.raw`
- Thinking saturated sand bulks most. Bulking disappears at saturation.
- Including non-standard sieves when calculating FM.
- Mixing up flakiness (0.6) and elongation (1.8) factors.
`,
    tips: String.raw`
- "**30–45–30–50**": crushing, impact (30/45) and abrasion (30/50) limits.
- FM of medium sand is near 2.6–2.9.
`,
    recap: String.raw`Aggregates are fine (< 4.75 mm) or coarse; grading by sieve analysis gives FM = Σ cumulative % retained / 100. Damp sand bulks up to 20–40% (none when saturated). Flaky < 0.6, elongated > 1.8 mean size. Wearing-surface aggregates need crushing and impact ≤ 30%, abrasion ≤ 30%. Masonry mortar is about 1:4–1:6.`,
    checklist: ["I know the size boundary between fine and coarse aggregate", "I can compute fineness modulus", "I can explain and correct for bulking", "I know the flakiness and elongation definitions", "I know the IS 383 test limits and mortar proportions"],
    hi: {
      title: "एग्रीगेट: श्रेणीकरण, सूक्ष्मता मापांक, फूलना एवं मसाला",
      summary: "महीन व मोटे एग्रीगेट, छलनी विश्लेषण व सूक्ष्मता मापांक, रेत का फूलना, आकार सूचकांक, IS 383 सीमाओं सहित यांत्रिक परीक्षण, तथा मसाले के प्रकार व अनुपात।",
      intro: String.raw`कंक्रीट के आयतन का लगभग तीन-चौथाई एग्रीगेट होता है, इसलिए उनका श्रेणीकरण, आकार और सामर्थ्य सुकार्यता, मितव्ययिता व टिकाऊपन तय करते हैं। मसाला चिनाई इकाइयों को जोड़ता है। सूक्ष्मता मापांक व फूलने पर संख्यात्मक तथा परीक्षण सीमाओं पर तथ्यात्मक प्रश्न अपेक्षित हैं।`,
      objectives: ["आकार, आकृति व श्रेणीकरण से एग्रीगेट वर्गीकृत करना", "छलनी विश्लेषण से सूक्ष्मता मापांक निकालना", "रेत का फूलना समझाना व उसका संशोधन करना", "एग्रीगेट परीक्षण सीमाएँ व मसाला अनुपात याद करना"],
      prerequisites: ["मूल प्रतिशत"],
      shortNotes: String.raw`
- महीन एग्रीगेट **4.75 mm** छलनी से निकल जाता है; मोटा एग्रीगेट उस पर रुकता है।
- **सूक्ष्मता मापांक** = (मानक छलनियों पर संचयी % रुका का योग) / 100। रेत: महीन 2.2–2.6, मध्यम 2.6–2.9, मोटी 2.9–3.2।
- **रेत का फूलना:** नम रेत अधिक आयतन घेरती है; लगभग **4–6% नमी** पर अधिकतम, 20–40% तक वृद्धि (महीन रेत में अधिक)। संतृप्त रेत में फूलना नहीं।
- **चपटा:** न्यूनतम विमा < **0.6** × माध्य आकार। **लंबा:** अधिकतम विमा > **1.8** × माध्य आकार।
- घिसाव सतहों / अन्य हेतु IS 383 सीमाएँ: क्रशिंग मान **30% / 45%**, इम्पैक्ट मान **30% / 45%**, लॉस एंजिल्स घर्षण **30% / 50%**।
- सामान्य एग्रीगेट का विशिष्ट गुरुत्व ≈ 2.6–2.7।
- मसाला: चिनाई 1:4 से 1:6 (सीमेंट:रेत), प्लास्टर 1:4 से 1:6, टीपकारी (pointing) 1:2 से 1:3।
`,
      body: String.raw`
## एग्रीगेट का वर्गीकरण
- **आकार से:** महीन (< 4.75 mm) व मोटा (> 4.75 mm); ऑल-इन एग्रीगेट में दोनों।
- **आकृति से:** गोल (नदी बजरी: सर्वोत्तम सुकार्यता, कमज़ोर बंधन), अनियमित, **कोणीय** (कुचला पत्थर: बेहतर बंधन व सामर्थ्य, अधिक पेस्ट चाहिए), चपटे व लंबे (अवांछनीय)।
- **उत्पत्ति व घनत्व से:** प्राकृतिक, कुचले, हल्के (प्यूमिस, फैली मिट्टी), भारी (बैराइट, विकिरण अवरोध हेतु)।

## श्रेणीकरण एवं सूक्ष्मता मापांक
**श्रेणीकरण** कण-आकार वितरण है, जो **छलनी विश्लेषण** से मिलता है। मानक IS छलनियाँ: 80, 40, 20, 10, 4.75, 2.36, 1.18 mm तथा 600, 300, 150 µm।

$$FM = \frac{\sum \text{मानक छलनियों पर संचयी \% रुका}}{100}$$

अधिक FM अर्थात मोटा एग्रीगेट।
- **सुश्रेणित:** सभी आकार उपस्थित; न्यूनतम रिक्तियाँ।
- **एकसमान श्रेणित:** आकारों की संकरी सीमा।
- **अंतराल श्रेणित:** कुछ मध्यवर्ती आकार अनुपस्थित।

IS 383 महीन एग्रीगेट को **श्रेणीकरण क्षेत्र I–IV** में रखता है, क्षेत्र I सबसे मोटा।

## रेत का फूलना
कणों के चारों ओर जल की पतली परतें उन्हें अलग धकेलती हैं, अतः **नम रेत सूखी रेत से अधिक आयतन घेरती है**। फूलना लगभग 4–6% नमी पर अधिकतम (20–40% वृद्धि, महीन रेत में अधिक) होता है और **रेत संतृप्त होने पर समाप्त** हो जाता है। आयतन-मापन में इसका ध्यान रखना होता है, अन्यथा मिश्रण में रेत कम पड़ेगी।

$$\text{फूलना (\%)} = \frac{h_{\text{नम}} - h_{\text{संतृप्त}}}{h_{\text{संतृप्त}}}\times100$$

## आकृति एवं यांत्रिक परीक्षण
| गुण | परीक्षण / सूचकांक | सीमा (घिसाव / अन्य) |
|---|---|---|
| चपटापन | न्यूनतम विमा < 0.6 × माध्य | सामान्यतः संयुक्त ≤ 25–30% |
| लंबापन | अधिकतम विमा > 1.8 × माध्य | |
| कुचलन सामर्थ्य | एग्रीगेट क्रशिंग मान | ≤ 30% / ≤ 45% |
| चीमड़पन | एग्रीगेट इम्पैक्ट मान | ≤ 30% / ≤ 45% |
| कठोरता / घिसाव | लॉस एंजिल्स घर्षण | ≤ 30% / ≤ 50% |
| सुदृढ़ता | सोडियम / मैग्नीशियम सल्फेट चक्र | हानि ≤ 12% / 18% |

हानिकारक पदार्थ: मिट्टी की गाँठें, गाद, कार्बनिक अशुद्धियाँ, कोयला, अभ्रक; क्षार-अभिक्रियाशील सिलिका (**क्षार–एग्रीगेट अभिक्रिया** उत्पन्न करती है)।

## मसाला (मोर्टार)
**मसाला** = बंधक (सीमेंट, चूना या मिट्टी) + महीन एग्रीगेट + जल। कार्य: इकाइयों को जोड़ना, भार वितरित करना, जोड़ भरना और मौसम से सील करना।
| उपयोग | सामान्य सीमेंट : रेत |
|---|---|
| भार-वाही चिनाई | 1:4 से 1:6 |
| प्लास्टर | 1:4 से 1:6 (खुले या छत कार्य हेतु 1:3) |
| टीपकारी | 1:2 से 1:3 |

अन्य प्रकार: चूना मसाला (धीमा जमाव, सुकार्य), **मिट्टी मसाला** (सस्ता, कम सामर्थ्य), गॉज्ड मसाला (सीमेंट–चूना), तथा हल्के, अग्निरोधी या पैकिंग मसाले।
`,
      examples: String.raw`
**उदाहरण 1: सूक्ष्मता मापांक।** मानक छलनियों (4.75 mm से 150 µm तक) पर संचयी % रुका: 2, 10, 30, 55, 80, 98। 10 mm व बड़ी पर: 0।

$$FM = \frac{2 + 10 + 30 + 55 + 80 + 98}{100} = 2.75\ \text{(मध्यम रेत)}$$

**उदाहरण 2: फूलना।** नम रेत जार में 150 mm तक भरती है; जल से भरने पर 125 mm तक बैठ जाती है:

$$\text{फूलना} = \frac{150 - 125}{125}\times100 = 20\%$$

अतः आयतन से 1 m³ शुष्क-समतुल्य रेत डालने हेतु इस नम रेत का 1.20 m³ मापें।
`,
      applications: String.raw`
- कंक्रीट मिश्रण अभिकल्पन हेतु रेत क्षेत्र व मोटे एग्रीगेट का श्रेणीकरण चुनना।
- छोटे स्थलों पर आयतन-मापन में फूलने का संशोधन।
- घिसाव परतों (फ़ुटपाथ, फ़र्श) हेतु घर्षण व इम्पैक्ट परीक्षण से एग्रीगेट चुनना।
`,
      mistakes: String.raw`
- यह सोचना कि संतृप्त रेत सबसे अधिक फूलती है; संतृप्ति पर फूलना समाप्त हो जाता है।
- FM निकालते समय अमानक छलनियाँ शामिल करना।
- चपटेपन (0.6) व लंबेपन (1.8) गुणकों को उलटना।
`,
      tips: String.raw`
- "**30–45–30–50**": क्रशिंग, इम्पैक्ट (30/45) व घर्षण (30/50) सीमाएँ।
- मध्यम रेत का FM लगभग 2.6–2.9।
`,
      recap: String.raw`एग्रीगेट महीन (< 4.75 mm) या मोटे होते हैं; छलनी विश्लेषण से FM = Σ संचयी % रुका / 100। नम रेत 20–40% तक फूलती है (संतृप्त पर नहीं)। चपटा < 0.6, लंबा > 1.8 माध्य आकार। घिसाव-सतह एग्रीगेट हेतु क्रशिंग व इम्पैक्ट ≤ 30%, घर्षण ≤ 30%। चिनाई मसाला लगभग 1:4–1:6।`,
      checklist: ["मुझे महीन व मोटे एग्रीगेट की आकार सीमा पता है", "मैं सूक्ष्मता मापांक निकाल सकता हूँ", "मैं फूलना समझाकर उसका संशोधन कर सकता हूँ", "मुझे चपटेपन व लंबेपन की परिभाषा पता है", "मुझे IS 383 परीक्षण सीमाएँ व मसाला अनुपात पता हैं"],
    },
  },
  {
    topic: "cmm-concrete-technology",
    slug: "concrete-workability-mix-design-testing",
    difficulty: "intermediate",
    minutes: 40,
    title: "Concrete Technology: Workability, Curing, Admixtures, Mix Design & Testing",
    summary: "Abrams' law, workability tests and when to use each, segregation and bleeding, curing, admixtures, grades of concrete, the IS 10262 mix-design steps, sampling and testing of hardened concrete, NDT and durability.",
    intro: String.raw`Good concrete comes from the right water-cement ratio, adequate workability and proper curing. The 2026 notice adds **concrete mix design** and **testing of concrete** explicitly, so expect questions on target mean strength, test selection and NDT ranges.`,
    objectives: ["Apply Abrams' law and the role of w/c ratio", "Pick the right workability test for a mix", "Explain curing and the main admixture types", "Compute target mean strength and outline mix design", "Describe sampling, cube tests and NDT methods"],
    prerequisites: ["Cement (composition and tests)", "Aggregates and grading"],
    shortNotes: String.raw`
- **Abrams' law:** strength depends on the w/c ratio; lower w/c → higher strength, provided the concrete is fully compacted.
- Workability tests: **slump** (medium–high workability, site), **compacting factor** (low workability, lab; 0.78–0.95), **Vee-Bee** (very low workability, seconds), flow table (high workability).
- **Segregation:** separation of coarse aggregate; **bleeding:** water rising to the surface.
- Curing (IS 456): at least **7 days** for OPC; **10 days** with mineral admixtures or in hot, dry weather.
- Admixtures: accelerators (CaCl₂: not for reinforced concrete), retarders (gypsum, sugar), plasticisers and **superplasticisers** (water reduction), air-entraining agents (frost resistance).
- Grades (IS 456): ordinary **M10–M20**, standard **M25–M55**, high strength **M60–M80**.
- Target mean strength $f'_{ck} = f_{ck} + 1.65\,s$.
- Cube 150 mm; 7-day strength ≈ 65–70% of 28-day. Flexural strength $f_{cr} = 0.7\sqrt{f_{ck}}$.
- UPV (IS 13311): > 4.5 km/s excellent, 3.5–4.5 good, 3.0–3.5 medium, < 3.0 doubtful.
`,
    body: String.raw`
## Water–cement ratio and Abrams' law
For fully compacted concrete, strength depends mainly on the w/c ratio:

$$S = \frac{A}{B^{\,w/c}}$$

where $A$ and $B$ are empirical constants. Only about **0.23** (by weight) water is needed chemically for hydration, plus about **0.15** held as gel water. So w/c of about **0.38** is the minimum for full hydration; extra water improves workability but leaves capillary pores that reduce strength and durability.

## Workability
| Test | Suited to | Remark |
|---|---|---|
| Slump cone | Medium–high workability; site use | True, shear and collapse slumps; 300 mm cone |
| Compacting factor | Low workability; lab | Ratio of partially to fully compacted weight (about 0.78–0.95) |
| Vee-Bee consistometer | Very low workability | Time in seconds to remould |
| Flow table | High workability / flowing mixes | % spread |

**Factors:** water content (most important), aggregate shape (rounded > angular), grading, admixtures, cement fineness and temperature.

**Segregation** is the separation of coarse aggregate from mortar, caused by excess water, dropping from height or over-vibration. **Bleeding** is water rising to the top, leaving laitance and weak top layers; reduce it by using finer cement, air entrainment or less water.

## Curing
Curing keeps concrete moist and warm so hydration continues. Methods: ponding, wet coverings (hessian), spraying, membrane-curing compounds, steam curing (precast), and covering with polythene.

IS 456: exposed surfaces kept moist for at least **7 days** (OPC), and **10 days** where mineral admixtures or blended cements are used; at least 10 days in hot weather is recommended.

## Admixtures
| Type | Example | Use |
|---|---|---|
| Accelerator | Calcium chloride | Early strength, cold weather (not for RCC or prestressed: corrosion) |
| Retarder | Gypsum, sugar, lignosulphonates | Hot weather, long hauls, mass pours |
| Plasticiser | Lignosulphonates | 5–15% water reduction |
| **Superplasticiser** | SNF, PCE | 20–30% water reduction; flowing and self-compacting concrete |
| Air-entraining | Vinsol resin | Freeze–thaw resistance |
| Mineral admixtures | Fly ash, GGBS, silica fume | Durability, lower heat |

## Grades of concrete (IS 456:2000)
- **Ordinary:** M10, M15, M20.
- **Standard:** M25 to M55.
- **High strength:** M60 to M80.

The number is the characteristic 28-day cube strength in N/mm². The minimum for RCC is **M20** (mild exposure).

## Mix design (IS 10262 outline)
1. **Target mean strength:** $f'_{ck} = f_{ck} + 1.65\,s$. Assumed standard deviation: **3.5** N/mm² for M10–M15, **4.0** for M20–M25, **5.0** for M30 and above.
2. **Water–cement ratio** from the strength relationship, checked against the durability maximum in IS 456 for the exposure class.
3. **Water content** for the maximum aggregate size and slump; adjust for admixtures.
4. **Cement content** = water / (w/c), checked against minimum and maximum limits.
5. **Proportions of coarse and fine aggregate** from the zone of sand and the w/c ratio.
6. **Trial mixes** to confirm workability and strength.

Nominal mixes (e.g. M20 ≈ 1:1.5:3) are allowed only for M20 and below.

## Testing of hardened concrete
- **Cube test:** 150 mm cubes, cured in water and tested at 7 and 28 days. Seven-day strength is roughly 65–70% of 28-day strength.
- **Sampling (IS 456):** 1–5 m³ → 1 sample; 6–15 → 2; 16–30 → 3; 31–50 → 4; above 50 → 4 plus one per additional 50 m³. Each sample is **three cubes**.
- **Cylinder strength** ≈ 0.8 × cube strength. **Flexural strength** $= 0.7\sqrt{f_{ck}}$. **Split-tensile** test on cylinders.
- **NDT:** rebound hammer (surface hardness → estimated strength), **ultrasonic pulse velocity** (uniformity and cracks), core tests (most reliable in situ).

| UPV (km/s) | Quality (IS 13311) |
|---|---|
| > 4.5 | Excellent |
| 3.5 – 4.5 | Good |
| 3.0 – 3.5 | Medium |
| < 3.0 | Doubtful |

## Durability
Controlled by low permeability: low w/c, adequate cement content, good compaction and curing, and nominal **cover** for the exposure class (mild, moderate, severe, very severe, extreme). Threats: sulphate attack, chloride-induced corrosion, carbonation, alkali–aggregate reaction and freeze–thaw.
`,
    examples: String.raw`
**Example 1: target mean strength.** M25 concrete, assumed $s$ = 4.0 N/mm²:

$$f'_{ck} = 25 + 1.65 \times 4 = 31.6\ \text{N/mm}^2$$

**Example 2: cement content.** Water 186 kg/m³ and w/c = 0.45:

$$\text{Cement} = \frac{186}{0.45} = 413\ \text{kg/m}^3$$

**Example 3: sampling.** A 40 m³ pour needs **4 samples** (12 cubes).

**Example 4: flexural strength** of M25: $0.7\sqrt{25} = 3.5$ N/mm².
`,
    applications: String.raw`
- Writing site mix proportions, batching and checking slump at the pour.
- Choosing admixtures for hot weather, pumping or early stripping of formwork.
- Acceptance testing and investigating doubtful concrete with NDT and cores.
`,
    mistakes: String.raw`
- Using the slump test for very dry mixes. Use the compacting factor or Vee-Bee test.
- Adding calcium chloride to reinforced or prestressed concrete.
- Using 2.33 or 1.96 in place of 1.65 for target mean strength.
- Assuming more water always gives better concrete. It improves workability but lowers strength.
`,
    tips: String.raw`
- Workability tests by stiffness: **Vee-Bee (very low) → CF (low) → slump (medium/high) → flow (very high)**.
- Standard deviations: **3.5 / 4 / 5**.
`,
    recap: String.raw`Strength falls as w/c rises (Abrams). Pick slump, CF, Vee-Bee or flow by workability; cure at least 7 days (OPC). Use admixtures for specific needs. Target mean strength $= f_{ck} + 1.65s$; test 150 mm cubes (three per sample) and use rebound hammer, UPV or cores for in-situ assessment.`,
    checklist: ["I can state Abrams' law", "I can choose the right workability test", "I know IS 456 curing periods", "I can match admixtures to their purpose", "I can compute target mean strength and cement content", "I know the sampling rule and UPV ranges"],
    hi: {
      title: "कंक्रीट प्रौद्योगिकी: सुकार्यता, तराई, मिश्रक, मिश्रण अभिकल्पन एवं परीक्षण",
      summary: "अब्राम्स नियम, सुकार्यता परीक्षण व हर एक का उपयोग, पृथक्करण व रिसाव, तराई, मिश्रक, कंक्रीट की श्रेणियाँ, IS 10262 मिश्रण-अभिकल्पन चरण, नमूनाकरण व कठोर कंक्रीट परीक्षण, NDT और टिकाऊपन।",
      intro: String.raw`अच्छा कंक्रीट सही जल-सीमेंट अनुपात, पर्याप्त सुकार्यता और उचित तराई से बनता है। 2026 की अधिसूचना **कंक्रीट मिश्रण अभिकल्पन** व **कंक्रीट परीक्षण** को स्पष्ट रूप से जोड़ती है, अतः लक्ष्य माध्य सामर्थ्य, परीक्षण चयन और NDT सीमाओं पर प्रश्न अपेक्षित हैं।`,
      objectives: ["अब्राम्स नियम व w/c अनुपात की भूमिका लागू करना", "मिश्रण हेतु सही सुकार्यता परीक्षण चुनना", "तराई व मुख्य मिश्रक प्रकार समझाना", "लक्ष्य माध्य सामर्थ्य निकालना व मिश्रण अभिकल्पन की रूपरेखा", "नमूनाकरण, घन परीक्षण व NDT विधियाँ बताना"],
      prerequisites: ["सीमेंट (संघटन व परीक्षण)", "एग्रीगेट व श्रेणीकरण"],
      shortNotes: String.raw`
- **अब्राम्स नियम:** सामर्थ्य w/c अनुपात पर निर्भर; कम w/c → अधिक सामर्थ्य, बशर्ते कंक्रीट पूर्णतः संहत हो।
- सुकार्यता परीक्षण: **स्लंप** (मध्यम–उच्च सुकार्यता, स्थल), **संहनन गुणांक** (कम सुकार्यता, प्रयोगशाला; 0.78–0.95), **वी-बी** (बहुत कम सुकार्यता, सेकंड), फ्लो टेबल (उच्च सुकार्यता)।
- **पृथक्करण:** मोटे एग्रीगेट का अलग होना; **रिसाव (Bleeding):** जल का सतह पर आना।
- तराई (IS 456): OPC हेतु कम से कम **7 दिन**; खनिज मिश्रकों सहित या गर्म-शुष्क मौसम में **10 दिन**।
- मिश्रक: त्वरक (CaCl₂: प्रबलित कंक्रीट हेतु नहीं), मंदक (जिप्सम, शर्करा), सुघट्यकारी व **अति-सुघट्यकारी** (जल में कमी), वायु-प्रवेशी (पाला प्रतिरोध)।
- श्रेणियाँ (IS 456): साधारण **M10–M20**, मानक **M25–M55**, उच्च सामर्थ्य **M60–M80**।
- लक्ष्य माध्य सामर्थ्य $f'_{ck} = f_{ck} + 1.65\,s$।
- घन 150 mm; 7-दिवसीय सामर्थ्य ≈ 28-दिवसीय का 65–70%। आनमन सामर्थ्य $f_{cr} = 0.7\sqrt{f_{ck}}$।
- UPV (IS 13311): > 4.5 km/s उत्कृष्ट, 3.5–4.5 अच्छा, 3.0–3.5 मध्यम, < 3.0 संदिग्ध।
`,
      body: String.raw`
## जल–सीमेंट अनुपात एवं अब्राम्स नियम
पूर्णतः संहत कंक्रीट में सामर्थ्य मुख्यतः w/c अनुपात पर निर्भर है:

$$S = \frac{A}{B^{\,w/c}}$$

जहाँ $A$ व $B$ आनुभविक नियतांक हैं। जलयोजन हेतु रासायनिक रूप से केवल लगभग **0.23** (भार से) जल चाहिए, और लगभग **0.15** जेल जल के रूप में रहता है। अतः पूर्ण जलयोजन हेतु w/c लगभग **0.38** न्यूनतम है; अतिरिक्त जल सुकार्यता बढ़ाता है पर केशिका रंध्र छोड़ता है जो सामर्थ्य व टिकाऊपन घटाते हैं।

## सुकार्यता
| परीक्षण | किसके लिए उपयुक्त | टिप्पणी |
|---|---|---|
| स्लंप शंकु | मध्यम–उच्च सुकार्यता; स्थल पर | वास्तविक, कर्तन व ढहन स्लंप; 300 mm शंकु |
| संहनन गुणांक | कम सुकार्यता; प्रयोगशाला | आंशिक से पूर्ण संहत भार का अनुपात (लगभग 0.78–0.95) |
| वी-बी कंसिस्टोमीटर | बहुत कम सुकार्यता | पुनर्ढलाई का समय सेकंड में |
| फ्लो टेबल | उच्च सुकार्यता / बहने वाले मिश्रण | % फैलाव |

**कारक:** जल की मात्रा (सबसे महत्वपूर्ण), एग्रीगेट आकृति (गोल > कोणीय), श्रेणीकरण, मिश्रक, सीमेंट की सूक्ष्मता व ताप।

**पृथक्करण** मोटे एग्रीगेट का मसाले से अलग होना है, जो अधिक जल, ऊँचाई से गिराने या अति-कंपन से होता है। **रिसाव** जल का ऊपर आना है, जिससे लैटेंस व कमज़ोर ऊपरी परतें बनती हैं; महीन सीमेंट, वायु-प्रवेश या कम जल से इसे घटाएँ।

## तराई
तराई कंक्रीट को नम व गर्म रखती है ताकि जलयोजन जारी रहे। विधियाँ: पोंडिंग, गीले आवरण (टाट), छिड़काव, झिल्ली-तराई यौगिक, भाप तराई (पूर्वढलित), और पॉलीथीन से ढकना।

IS 456: खुली सतहें कम से कम **7 दिन** (OPC) नम रखें, और खनिज मिश्रकों या मिश्रित सीमेंट पर **10 दिन**; गर्म मौसम में कम से कम 10 दिन अनुशंसित।

## मिश्रक
| प्रकार | उदाहरण | उपयोग |
|---|---|---|
| त्वरक | कैल्शियम क्लोराइड | शीघ्र सामर्थ्य, ठंडा मौसम (RCC या पूर्वप्रतिबलित हेतु नहीं: संक्षारण) |
| मंदक | जिप्सम, शर्करा, लिग्नोसल्फोनेट | गर्म मौसम, लंबी ढुलाई, विशाल ढलाई |
| सुघट्यकारी | लिग्नोसल्फोनेट | 5–15% जल में कमी |
| **अति-सुघट्यकारी** | SNF, PCE | 20–30% जल में कमी; बहने वाला व स्व-संहनन कंक्रीट |
| वायु-प्रवेशी | विन्सोल रेज़िन | हिमीकरण–द्रवण प्रतिरोध |
| खनिज मिश्रक | फ्लाई ऐश, GGBS, सिलिका फ्यूम | टिकाऊपन, कम ऊष्मा |

## कंक्रीट की श्रेणियाँ (IS 456:2000)
- **साधारण:** M10, M15, M20।
- **मानक:** M25 से M55।
- **उच्च सामर्थ्य:** M60 से M80।

संख्या N/mm² में 28-दिवसीय अभिलाक्षणिक घन सामर्थ्य है। RCC हेतु न्यूनतम **M20** (सौम्य अनावरण)।

## मिश्रण अभिकल्पन (IS 10262 रूपरेखा)
1. **लक्ष्य माध्य सामर्थ्य:** $f'_{ck} = f_{ck} + 1.65\,s$। कल्पित मानक विचलन: M10–M15 हेतु **3.5** N/mm², M20–M25 हेतु **4.0**, M30 व अधिक हेतु **5.0**।
2. सामर्थ्य संबंध से **जल–सीमेंट अनुपात**, अनावरण वर्ग हेतु IS 456 की टिकाऊपन अधिकतम सीमा से जाँचा गया।
3. अधिकतम एग्रीगेट आकार व स्लंप हेतु **जल की मात्रा**; मिश्रकों हेतु समायोजन।
4. **सीमेंट मात्रा** = जल / (w/c), न्यूनतम व अधिकतम सीमाओं से जाँची गई।
5. रेत के क्षेत्र व w/c अनुपात से **मोटे व महीन एग्रीगेट का अनुपात**।
6. सुकार्यता व सामर्थ्य की पुष्टि हेतु **परीक्षण मिश्रण**।

नाममात्र मिश्रण (जैसे M20 ≈ 1:1.5:3) केवल M20 व उससे नीचे हेतु अनुमत।

## कठोर कंक्रीट का परीक्षण
- **घन परीक्षण:** 150 mm घन, जल में तराई कर 7 व 28 दिन पर परीक्षित। 7-दिवसीय सामर्थ्य लगभग 28-दिवसीय का 65–70%।
- **नमूनाकरण (IS 456):** 1–5 m³ → 1 नमूना; 6–15 → 2; 16–30 → 3; 31–50 → 4; 50 से अधिक → 4 तथा हर अतिरिक्त 50 m³ पर एक। हर नमूना **तीन घन**।
- **बेलन सामर्थ्य** ≈ 0.8 × घन सामर्थ्य। **आनमन सामर्थ्य** $= 0.7\sqrt{f_{ck}}$। बेलनों पर **विभाजन-तनन** परीक्षण।
- **NDT:** रिबाउंड हैमर (सतह कठोरता → अनुमानित सामर्थ्य), **पराश्रव्य स्पंद वेग** (एकरूपता व दरारें), कोर परीक्षण (स्थल पर सबसे विश्वसनीय)।

| UPV (km/s) | गुणवत्ता (IS 13311) |
|---|---|
| > 4.5 | उत्कृष्ट |
| 3.5 – 4.5 | अच्छी |
| 3.0 – 3.5 | मध्यम |
| < 3.0 | संदिग्ध |

## टिकाऊपन
कम पारगम्यता से नियंत्रित: कम w/c, पर्याप्त सीमेंट मात्रा, अच्छा संहनन व तराई, और अनावरण वर्ग (सौम्य, मध्यम, गंभीर, अति गंभीर, चरम) हेतु नाममात्र **आवरण**। ख़तरे: सल्फेट आक्रमण, क्लोराइड-जनित संक्षारण, कार्बनीकरण, क्षार–एग्रीगेट अभिक्रिया तथा हिमीकरण–द्रवण।
`,
      examples: String.raw`
**उदाहरण 1: लक्ष्य माध्य सामर्थ्य।** M25 कंक्रीट, कल्पित $s$ = 4.0 N/mm²:

$$f'_{ck} = 25 + 1.65 \times 4 = 31.6\ \text{N/mm}^2$$

**उदाहरण 2: सीमेंट मात्रा।** जल 186 kg/m³ व w/c = 0.45:

$$\text{सीमेंट} = \frac{186}{0.45} = 413\ \text{kg/m}^3$$

**उदाहरण 3: नमूनाकरण।** 40 m³ ढलाई हेतु **4 नमूने** (12 घन)।

**उदाहरण 4:** M25 का **आनमन सामर्थ्य**: $0.7\sqrt{25} = 3.5$ N/mm²।
`,
      applications: String.raw`
- स्थल मिश्रण अनुपात लिखना, बैचिंग और ढलाई पर स्लंप जाँचना।
- गर्म मौसम, पंपिंग या शीघ्र साँचा हटाने हेतु मिश्रक चुनना।
- स्वीकृति परीक्षण तथा NDT व कोर से संदिग्ध कंक्रीट की जाँच।
`,
      mistakes: String.raw`
- बहुत सूखे मिश्रण हेतु स्लंप परीक्षण लेना; संहनन गुणांक या वी-बी लें।
- प्रबलित या पूर्वप्रतिबलित कंक्रीट में कैल्शियम क्लोराइड मिलाना।
- लक्ष्य माध्य सामर्थ्य में 1.65 के स्थान पर 2.33 या 1.96 लेना।
- यह मानना कि अधिक जल सदा बेहतर कंक्रीट देता है; यह सुकार्यता बढ़ाता पर सामर्थ्य घटाता है।
`,
      tips: String.raw`
- कठोरता क्रम से सुकार्यता परीक्षण: **वी-बी (बहुत कम) → CF (कम) → स्लंप (मध्यम/उच्च) → फ्लो (बहुत उच्च)**।
- मानक विचलन: **3.5 / 4 / 5**।
`,
      recap: String.raw`w/c बढ़ने पर सामर्थ्य घटता है (अब्राम्स)। सुकार्यता अनुसार स्लंप, CF, वी-बी या फ्लो चुनें; कम से कम 7 दिन (OPC) तराई करें। विशिष्ट आवश्यकताओं हेतु मिश्रक लें। लक्ष्य माध्य सामर्थ्य $= f_{ck} + 1.65s$; 150 mm घन (प्रति नमूना तीन) परीक्षित करें और स्थल मूल्यांकन हेतु रिबाउंड हैमर, UPV या कोर लें।`,
      checklist: ["मैं अब्राम्स नियम बता सकता हूँ", "मैं सही सुकार्यता परीक्षण चुन सकता हूँ", "मुझे IS 456 तराई अवधियाँ पता हैं", "मैं मिश्रकों को उनके उद्देश्य से मिला सकता हूँ", "मैं लक्ष्य माध्य सामर्थ्य व सीमेंट मात्रा निकाल सकता हूँ", "मुझे नमूनाकरण नियम व UPV सीमाएँ पता हैं"],
    },
  },
  {
    topic: "cmm-timber-misc",
    slug: "timber-steel-plastics-glass-paints",
    difficulty: "beginner",
    minutes: 30,
    title: "Timber, Steel, Plastics, Polymers, Glass, Paints & Bitumen",
    summary: "Timber structure, seasoning, defects and preservation; engineered wood; ferrous metals and reinforcement grades; thermoplastics vs thermosets; types of glass; constituents of paint; bitumen vs tar.",
    intro: String.raw`The notice lists timber, steel, plastics, polymers and glass alongside the traditional materials. Questions are mostly one-liners: a defect's name, a seasoning method, a carbon percentage or a type of glass. This lesson gathers them in one place.`,
    objectives: ["Explain timber seasoning and recognise its defects", "Compare hardwoods, softwoods and engineered wood", "Recall carbon content of ferrous metals and rebar grades", "Distinguish thermoplastics and thermosets, and types of glass", "List paint constituents and compare bitumen and tar"],
    prerequisites: ["None"],
    shortNotes: String.raw`
- Seasoning reduces moisture to about **10–12%** (furniture) or 12–15% (structural). **Kiln seasoning** is fast and controlled; air seasoning is slow and cheap.
- Natural defects: **knots**, **shakes** (heart, cup, star, radial), twisted fibres, upsets. Seasoning defects: warping, bowing, cupping, checks, **case hardening**, honeycombing.
- Decay: **dry rot** (fungus in poorly ventilated timber) and wet rot; termites.
- Timber is strongest **along the grain**.
- Hardwoods: teak, sal, sheesham (deciduous, broad leaves). Softwoods: deodar, chir, pine (conifers).
- Plywood: **odd number** of veneers with grain at right angles.
- Carbon: wrought iron < ~0.15% (purest); mild steel up to 0.25%; cast iron 2–4.5%.
- Rebar: Fe 250 (mild steel), **Fe 415, Fe 500, Fe 550** (HYSD / TMT).
- **Thermoplastics** (PVC, polythene) soften again on heating; **thermosets** (bakelite, epoxy) do not.
- **Toughened** glass breaks into small blunt pieces; **laminated** glass has a PVB interlayer.
- Paint: base, vehicle (linseed oil), drier, thinner (turpentine), pigment.
- **Bitumen:** from petroleum distillation; **tar:** destructive distillation of coal or wood.
`,
    body: String.raw`
## Timber
**Structure of a tree** (outside in): bark → cambium layer (new growth) → **sapwood** (light, living) → **heartwood** (dark, strong, durable) → pith. **Annual rings** show yearly growth; **medullary rays** run radially.

**Seasoning** removes moisture to prevent shrinkage, decay and warping.
| Method | Notes |
|---|---|
| Air (natural) | Stacked under cover; slow (months), cheap |
| Water seasoning | Logs immersed to wash out sap, then air-dried |
| Kiln | Controlled heat and humidity; fast, uniform |
| Chemical, boiling, electrical | Special cases |

**Defects**
- **Natural:** knots (dead knots are weak), shakes: **heart** (centre, from shrinkage of heartwood), **cup** (between annual rings), **star** (from bark inward), **radial**; twisted fibres; upsets; rind galls.
- **Fungal:** **dry rot** (in damp, unventilated places; turns timber to powder) and wet rot.
- **Insects:** termites, beetles.
- **Seasoning:** warping (bow, cup, twist), checks, splits, **case hardening** (outer layer dries and sets before the inside), honeycombing.
- **Conversion:** wane, diagonal grain.

**Preservation:** creosote, coal tar, chemical salts such as **ASCU** (arsenic–copper–chromium); applied by brushing, spraying, dipping or **pressure impregnation** (most effective).

**Engineered wood:** **plywood** (odd number of veneers, grain alternately at 90°), block board, particle board, fibre board (hardboard, MDF), glulam.

## Ferrous metals and steel
| Material | Carbon | Character |
|---|---|---|
| Wrought iron | < ~0.15% | Purest; ductile, fibrous |
| Mild steel | 0.1–0.25% | Ductile, weldable; structural sections |
| Medium / high-carbon steel | 0.25–1.5% | Harder, less ductile; rails, tools |
| Cast iron | 2–4.5% | Brittle, strong in compression; pipes, columns |

**Reinforcement:** Fe 250 (plain mild steel), **Fe 415, Fe 500, Fe 550, Fe 600** HYSD/TMT bars (the number is the characteristic yield or 0.2% proof stress in N/mm²). Structural steel: E250 and higher grades.

## Plastics and polymers
- **Thermoplastics:** soften on heating and can be remoulded: PVC, polyethylene, polypropylene, polystyrene, acrylic.
- **Thermosetting plastics:** set permanently on curing: bakelite (phenol formaldehyde), epoxy, polyester, melamine.
- Building uses: pipes and fittings (PVC, HDPE, CPVC), sheets, water tanks, doors, damp-proof membranes, **FRP**, geosynthetics, sealants.
- Advantages: light, corrosion-resistant, easy to fabricate. Limits: low fire resistance, UV degradation, high thermal expansion.

## Glass
Main ingredients: silica (sand), soda ash and lime.
| Type | Use / property |
|---|---|
| Soda-lime glass | Window and sheet glass |
| Borosilicate (Pyrex) | Heat resistant: lab ware |
| Lead (flint) glass | High brilliance: optical, decorative |
| **Toughened (tempered)** | 4–5 times stronger; breaks into small blunt pieces |
| **Laminated** | PVB interlayer holds pieces together: safety, windscreens |
| Wired glass | Wire mesh inside: fire resistance |
| Tinted / reflective | Solar control |

## Paints, varnishes and bitumen
**Paint constituents:**
- **Base:** white lead, zinc oxide, red lead (primer on steel), titanium dioxide.
- **Vehicle:** linseed oil.
- **Drier:** litharge.
- **Thinner/solvent:** turpentine, naphtha.
- **Pigment:** colour.

**Varnish** is resin dissolved in oil, spirit or turpentine (transparent). **Distemper** is a water-based paint with chalk and glue. **Enamel** is a paint with varnish as vehicle.

**Bitumen** is obtained by **fractional distillation of crude petroleum**. **Tar** comes from the **destructive distillation** of coal or wood. Bitumen is more resistant to weathering; tar is more temperature-sensitive. Cutback bitumen = bitumen + volatile solvent; emulsion = bitumen dispersed in water.
`,
    examples: String.raw`
**Q.** A timber shows cracks running from the bark towards the centre. Name the defect.

*Answer:* **Star shake.** Heart shakes run from the pith outward; cup shakes follow the annual rings.

**Q.** Which glass should be used in a shopfront door so that, if broken, it does not form sharp shards?

*Answer:* **Toughened (tempered) glass.** It breaks into small, blunt pieces. Laminated glass is chosen where the pieces must stay in place.
`,
    applications: String.raw`
- Doors, windows and formwork (timber, plywood); roof trusses.
- TMT reinforcement, structural steel sections, cast-iron pipes.
- PVC and HDPE plumbing; glazing; protective painting of steel; bitumen for roads and waterproofing.
`,
    mistakes: String.raw`
- Saying cast iron is the purest form of iron. **Wrought iron** is.
- Confusing thermoplastics (remouldable) with thermosets (not remouldable).
- Saying tar comes from petroleum. **Bitumen** does; tar is from coal or wood.
- Thinking plywood uses an even number of plies. It's **odd**, to stay balanced.
`,
    tips: String.raw`
- Shakes: **heart** = centre out, **star** = bark in, **cup** = along rings.
- Carbon ladder: wrought < mild < high-carbon < cast iron.
`,
    recap: String.raw`Season timber to about 10–15% moisture (kiln fastest) and know its natural, fungal and seasoning defects; preserve it under pressure. Wrought iron is purest, mild steel ≤ 0.25% C, cast iron 2–4.5% C; rebars Fe 415–550. Thermoplastics remould, thermosets don't. Toughened glass breaks blunt, laminated holds together. Paint = base + vehicle + drier + thinner + pigment; bitumen from petroleum, tar from coal.`,
    checklist: ["I can list seasoning methods and timber defects", "I can name hardwoods and softwoods", "I know the carbon content of iron and steel", "I can distinguish thermoplastics and thermosets", "I know the main types of glass", "I can list paint constituents and compare bitumen and tar"],
    hi: {
      title: "लकड़ी, इस्पात, प्लास्टिक, बहुलक, काँच, पेंट एवं बिटुमेन",
      summary: "लकड़ी की संरचना, संशोषण, दोष व परिरक्षण; अभियांत्रिक लकड़ी; लौह धातुएँ व सरिया श्रेणियाँ; थर्मोप्लास्टिक बनाम थर्मोसेट; काँच के प्रकार; पेंट के घटक; बिटुमेन बनाम टार।",
      intro: String.raw`अधिसूचना पारंपरिक सामग्रियों के साथ लकड़ी, इस्पात, प्लास्टिक, बहुलक और काँच को सूचीबद्ध करती है। प्रश्न अधिकतर एक-पंक्ति वाले होते हैं: किसी दोष का नाम, संशोषण विधि, कार्बन प्रतिशत या काँच का प्रकार। यह पाठ इन्हें एक स्थान पर संकलित करता है।`,
      objectives: ["लकड़ी का संशोषण समझाना व उसके दोष पहचानना", "कठोर लकड़ी, नरम लकड़ी व अभियांत्रिक लकड़ी की तुलना", "लौह धातुओं का कार्बन अंश व सरिया श्रेणियाँ याद करना", "थर्मोप्लास्टिक व थर्मोसेट तथा काँच के प्रकारों में अंतर", "पेंट के घटक बताना व बिटुमेन तथा टार की तुलना"],
      prerequisites: ["कोई नहीं"],
      shortNotes: String.raw`
- संशोषण नमी को लगभग **10–12%** (फ़र्नीचर) या 12–15% (संरचनात्मक) तक घटाता है। **भट्ठा संशोषण** तेज़ व नियंत्रित; वायु संशोषण धीमा व सस्ता।
- प्राकृतिक दोष: **गाँठें**, **दरारें (shakes)** (हृदय, कप, तारा, अरीय), मुड़े रेशे, अपसेट। संशोषण दोष: ऐंठन, बोइंग, कपिंग, चेक, **केस हार्डनिंग**, हनीकॉम्बिंग।
- क्षय: **शुष्क विगलन (dry rot)** (कम हवादार लकड़ी में कवक) व आर्द्र विगलन; दीमक।
- लकड़ी **रेशों की दिशा में** सबसे मज़बूत होती है।
- कठोर लकड़ी: सागौन, साल, शीशम (पर्णपाती, चौड़ी पत्तियाँ)। नरम लकड़ी: देवदार, चीड़, पाइन (शंकुधारी)।
- प्लाईवुड: रेशे समकोण पर रखे **विषम संख्या** के विनियर।
- कार्बन: पिटवाँ लोहा < ~0.15% (शुद्धतम); मृदु इस्पात 0.25% तक; ढलवाँ लोहा 2–4.5%।
- सरिया: Fe 250 (मृदु इस्पात), **Fe 415, Fe 500, Fe 550** (HYSD / TMT)।
- **थर्मोप्लास्टिक** (PVC, पॉलीथीन) गर्म करने पर फिर नरम होते हैं; **थर्मोसेट** (बैकेलाइट, एपॉक्सी) नहीं।
- **कठोरीकृत (toughened)** काँच छोटे भोथरे टुकड़ों में टूटता है; **परतदार (laminated)** काँच में PVB अंतर्परत होती है।
- पेंट: आधार, वाहक (अलसी तेल), शोषक (drier), तनुकारक (तारपीन), वर्णक।
- **बिटुमेन:** पेट्रोलियम आसवन से; **टार:** कोयले या लकड़ी के भंजक आसवन से।
`,
      body: String.raw`
## लकड़ी
**वृक्ष की संरचना** (बाहर से अंदर): छाल → एधा (कैंबियम) परत (नई वृद्धि) → **रसकाष्ठ (sapwood)** (हल्का, जीवित) → **अंतःकाष्ठ (heartwood)** (गहरा, मज़बूत, टिकाऊ) → मज्जा। **वार्षिक वलय** वार्षिक वृद्धि दिखाते हैं; **मज्जा किरणें** अरीय दिशा में चलती हैं।

**संशोषण** नमी हटाकर संकुचन, क्षय व ऐंठन रोकता है।
| विधि | टिप्पणी |
|---|---|
| वायु (प्राकृतिक) | छाया में चट्टे लगाकर; धीमा (महीनों), सस्ता |
| जल संशोषण | लट्ठों को डुबोकर रस धोना, फिर वायु में सुखाना |
| भट्ठा | नियंत्रित ताप व आर्द्रता; तेज़, एकसमान |
| रासायनिक, उबालना, विद्युत | विशेष स्थितियाँ |

**दोष**
- **प्राकृतिक:** गाँठें (मृत गाँठें कमज़ोर), दरारें: **हृदय दरार** (केंद्र में, अंतःकाष्ठ के संकुचन से), **कप दरार** (वार्षिक वलयों के बीच), **तारा दरार** (छाल से अंदर की ओर), **अरीय**; मुड़े रेशे; अपसेट; रिंड गॉल।
- **कवकीय:** **शुष्क विगलन** (नम, बिना हवादार स्थानों में; लकड़ी को चूर्ण बना देता है) व आर्द्र विगलन।
- **कीट:** दीमक, भृंग।
- **संशोषण:** ऐंठन (बो, कप, ट्विस्ट), चेक, विभाजन, **केस हार्डनिंग** (बाहरी परत भीतर से पहले सूखकर जम जाती है), हनीकॉम्बिंग।
- **रूपांतरण:** वेन, तिरछे रेशे।

**परिरक्षण:** क्रियोसोट, कोलतार, रासायनिक लवण जैसे **ASCU** (आर्सेनिक–कॉपर–क्रोमियम); ब्रश, छिड़काव, डुबोकर या **दाब संसेचन** (सबसे प्रभावी) से।

**अभियांत्रिक लकड़ी:** **प्लाईवुड** (विषम संख्या के विनियर, रेशे बारी-बारी 90° पर), ब्लॉक बोर्ड, पार्टिकल बोर्ड, फ़ाइबर बोर्ड (हार्डबोर्ड, MDF), ग्लुलैम।

## लौह धातुएँ एवं इस्पात
| सामग्री | कार्बन | स्वभाव |
|---|---|---|
| पिटवाँ लोहा | < ~0.15% | शुद्धतम; तन्य, रेशेदार |
| मृदु इस्पात | 0.1–0.25% | तन्य, वेल्डनीय; संरचनात्मक खंड |
| मध्यम / उच्च-कार्बन इस्पात | 0.25–1.5% | कठोर, कम तन्य; रेल, औज़ार |
| ढलवाँ लोहा | 2–4.5% | भंगुर, संपीडन में मज़बूत; पाइप, स्तंभ |

**प्रबलन:** Fe 250 (सादा मृदु इस्पात), **Fe 415, Fe 500, Fe 550, Fe 600** HYSD/TMT सरिए (संख्या N/mm² में अभिलाक्षणिक पराभव या 0.2% प्रूफ़ प्रतिबल है)। संरचनात्मक इस्पात: E250 व उच्च श्रेणियाँ।

## प्लास्टिक एवं बहुलक
- **थर्मोप्लास्टिक:** गर्म करने पर नरम होकर पुनः ढाले जा सकते हैं: PVC, पॉलीएथिलीन, पॉलीप्रोपिलीन, पॉलीस्टाइरीन, ऐक्रिलिक।
- **थर्मोसेटिंग प्लास्टिक:** उपचार पर स्थायी रूप से जम जाते हैं: बैकेलाइट (फ़ीनॉल फ़ॉर्मेल्डिहाइड), एपॉक्सी, पॉलिएस्टर, मेलामाइन।
- भवन उपयोग: पाइप व फ़िटिंग (PVC, HDPE, CPVC), चादरें, पानी की टंकियाँ, दरवाज़े, नमी-रोधी झिल्लियाँ, **FRP**, भू-संश्लेषित, सीलेंट।
- लाभ: हल्के, संक्षारण-प्रतिरोधी, गढ़ने में आसान। सीमाएँ: कम अग्नि-प्रतिरोध, UV क्षरण, उच्च तापीय प्रसार।

## काँच
मुख्य घटक: सिलिका (रेत), सोडा ऐश और चूना।
| प्रकार | उपयोग / गुण |
|---|---|
| सोडा-लाइम काँच | खिड़की व शीट काँच |
| बोरोसिलिकेट (पाइरेक्स) | ताप-प्रतिरोधी: प्रयोगशाला पात्र |
| लेड (फ़्लिंट) काँच | उच्च चमक: प्रकाशीय, सजावटी |
| **कठोरीकृत (टेम्पर्ड)** | 4–5 गुना मज़बूत; छोटे भोथरे टुकड़ों में टूटता |
| **परतदार** | PVB अंतर्परत टुकड़ों को जोड़े रखती है: सुरक्षा, विंडस्क्रीन |
| तार-युक्त काँच | भीतर तार जाली: अग्नि-प्रतिरोध |
| रंगीन / परावर्तक | सौर नियंत्रण |

## पेंट, वार्निश एवं बिटुमेन
**पेंट के घटक:**
- **आधार:** सफ़ेद सीसा, ज़िंक ऑक्साइड, लाल सीसा (इस्पात पर प्राइमर), टाइटेनियम डाइऑक्साइड।
- **वाहक:** अलसी का तेल।
- **शोषक (Drier):** लिथार्ज।
- **तनुकारक/विलायक:** तारपीन, नेफ़्था।
- **वर्णक:** रंग।

**वार्निश** तेल, स्पिरिट या तारपीन में घुला रेज़िन है (पारदर्शी)। **डिस्टेंपर** चॉक व गोंद वाला जल-आधारित पेंट है। **एनामेल** वार्निश वाहक वाला पेंट है।

**बिटुमेन** **कच्चे पेट्रोलियम के प्रभाजी आसवन** से मिलता है। **टार** कोयले या लकड़ी के **भंजक आसवन** से आता है। बिटुमेन अपक्षय के प्रति अधिक प्रतिरोधी है; टार ताप के प्रति अधिक संवेदनशील। कटबैक बिटुमेन = बिटुमेन + वाष्पशील विलायक; इमल्शन = जल में परिक्षिप्त बिटुमेन।
`,
      examples: String.raw`
**प्रश्न।** लकड़ी में छाल से केंद्र की ओर जाती दरारें दिखती हैं। दोष का नाम बताइए।

*उत्तर:* **तारा दरार।** हृदय दरारें मज्जा से बाहर की ओर जाती हैं; कप दरारें वार्षिक वलयों के साथ चलती हैं।

**प्रश्न।** दुकान के दरवाज़े में कौन-सा काँच लगाएँ ताकि टूटने पर नुकीले टुकड़े न बनें?

*उत्तर:* **कठोरीकृत (टेम्पर्ड) काँच।** यह छोटे, भोथरे टुकड़ों में टूटता है। जहाँ टुकड़ों को अपनी जगह बने रहना हो, वहाँ परतदार काँच चुना जाता है।
`,
      applications: String.raw`
- दरवाज़े, खिड़कियाँ व साँचे (लकड़ी, प्लाईवुड); छत कैंची।
- TMT प्रबलन, संरचनात्मक इस्पात खंड, ढलवाँ लोहे के पाइप।
- PVC व HDPE नलसाज़ी; काँच लगाना; इस्पात की सुरक्षात्मक पेंटिंग; सड़कों व जलरोधन हेतु बिटुमेन।
`,
      mistakes: String.raw`
- ढलवाँ लोहे को लोहे का शुद्धतम रूप कहना; **पिटवाँ लोहा** शुद्धतम है।
- थर्मोप्लास्टिक (पुनः ढलने योग्य) को थर्मोसेट (पुनः न ढलने योग्य) से भ्रमित करना।
- टार को पेट्रोलियम से बना कहना; **बिटुमेन** पेट्रोलियम से है, टार कोयले या लकड़ी से।
- यह सोचना कि प्लाईवुड में सम संख्या की परतें होती हैं; संतुलन हेतु **विषम** होती हैं।
`,
      tips: String.raw`
- दरारें: **हृदय** = केंद्र से बाहर, **तारा** = छाल से अंदर, **कप** = वलयों के साथ।
- कार्बन क्रम: पिटवाँ < मृदु < उच्च-कार्बन < ढलवाँ लोहा।
`,
      recap: String.raw`लकड़ी को लगभग 10–15% नमी तक संशोषित करें (भट्ठा सबसे तेज़) और उसके प्राकृतिक, कवकीय व संशोषण दोष जानें; दाब से परिरक्षित करें। पिटवाँ लोहा शुद्धतम, मृदु इस्पात ≤ 0.25% C, ढलवाँ लोहा 2–4.5% C; सरिए Fe 415–550। थर्मोप्लास्टिक पुनः ढलते हैं, थर्मोसेट नहीं। कठोरीकृत काँच भोथरे टुकड़ों में टूटता है, परतदार जुड़ा रहता है। पेंट = आधार + वाहक + शोषक + तनुकारक + वर्णक; बिटुमेन पेट्रोलियम से, टार कोयले से।`,
      checklist: ["मैं संशोषण विधियाँ व लकड़ी के दोष बता सकता हूँ", "मैं कठोर व नरम लकड़ियों के नाम बता सकता हूँ", "मुझे लोहे व इस्पात का कार्बन अंश पता है", "मैं थर्मोप्लास्टिक व थर्मोसेट में अंतर कर सकता हूँ", "मुझे काँच के मुख्य प्रकार पता हैं", "मैं पेंट के घटक बताकर बिटुमेन व टार की तुलना कर सकता हूँ"],
    },
  },
];
