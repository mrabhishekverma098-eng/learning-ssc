import type { SeedLesson } from "../types.ts";

// Sprint 1 · Surveying: original bilingual lessons. Numbers worked by hand.

export const surveyingLessons: SeedLesson[] = [
  {
    topic: "sur-chain",
    slug: "chain-surveying-tape-corrections",
    difficulty: "beginner",
    minutes: 30,
    title: "Principles of Surveying, Chaining & Tape Corrections",
    summary: "The two principles of surveying, plane vs geodetic surveys, chains and tapes, ranging and offsets, the four tape corrections, and errors from an incorrect chain length.",
    intro: String.raw`All surveying rests on two simple principles, and the first measurement on most sites is still a linear one with a chain or tape. SSC regularly asks about chain types, tape corrections and the "incorrect chain" formula.`,
    objectives: ["State the principles of surveying", "Distinguish plane and geodetic surveys", "Apply temperature, pull, sag and slope corrections", "Correct lengths and areas measured with a wrong chain"],
    prerequisites: ["Basic geometry and trigonometry"],
    shortNotes: String.raw`
- Principles: **work from whole to part**; locate a point by **at least two measurements** from known points.
- Plane surveying ignores earth's curvature (areas up to about 250 km²); geodetic surveying accounts for it.
- Metric chains: **20 m (100 links)** and **30 m (150 links)**; Gunter's chain = 66 ft = 100 links.
- Temperature $C_t = \alpha L(T_m - T_0)$; pull $C_p = \dfrac{(P - P_0)L}{AE}$; sag $C_s = -\dfrac{W^2L}{24P^2}$ (always −); slope $C_{sl} = -\dfrac{h^2}{2L}$.
- **Normal tension:** the pull at which pull and sag corrections cancel.
- Wrong chain: true length = $\dfrac{L'}{L}\times$ measured length; true area = $\left(\dfrac{L'}{L}\right)^2\times$ measured area.
`,
    body: String.raw`
## Principles and classification
1. **Whole to part:** establish a framework of main control points first, then fill in details. Errors stay local instead of accumulating.
2. **Two measurements:** a new point is fixed by two measurements from known points (two distances, a distance and an angle, or two angles).

**Plane vs geodetic:** plane surveys treat the earth as flat and are used for most engineering works (areas up to about 250 km²); geodetic surveys correct for curvature over large areas.

## Chains, tapes and ranging
| Instrument | Notes |
|---|---|
| Metric chain | 20 m (100 links) or 30 m (150 links); tallies every 5 m |
| Steel tape | Accurate; for most engineering measurement |
| Invar tape | Very low α (nickel-steel); baselines |
| Metallic (linen) tape | Offsets and short measurements |

**Ranging** is putting intermediate points on the chain line: **direct** when the ends are intervisible, **indirect (reciprocal)** over a hill. **Offsets** are perpendicular (set with a cross-staff or optical square) or oblique.

## Tape corrections
| Correction | Formula | Sign |
|---|---|---|
| Absolute / standardisation | $L\cdot\dfrac{c}{l}$ | ± |
| Temperature | $\alpha L(T_m - T_0)$ | + if hotter than standard |
| Pull (tension) | $\dfrac{(P - P_0)L}{AE}$ | + if pull > standard |
| Sag | $-\dfrac{W^2 L}{24 P^2}$ | always − |
| Slope | $-\dfrac{h^2}{2L}$ (or $-L(1 - \cos\theta)$) | always − |

## Incorrect chain length
If a chain of nominal length $L$ is actually $L'$:

$$\text{True length} = \frac{L'}{L}\times\text{measured length}, \qquad \text{True area} = \left(\frac{L'}{L}\right)^2\times\text{measured area}$$

A chain that's **too long** gives a measured value that is **too small**, so the correction is positive.
`,
    examples: String.raw`
**Example 1: long chain.** A 30 m chain is found to be 10 cm too long. A line measured as 600 m:

$$\text{True} = \frac{30.1}{30}\times 600 = 602\ \text{m}$$

The same chain measured an area of 100 ha: true area $= (30.1/30)^2 \times 100 = 100.67$ ha.

**Example 2: slope correction.** A 30 m tape length rises 1.5 m:

$$C_{sl} = -\frac{1.5^2}{2\times30} = -0.0375\ \text{m}$$
`,
    applications: String.raw`
- Setting out building lines, plot boundaries and road centre-lines.
- Base-line measurement for triangulation (with invar tape and all corrections).
`,
    mistakes: String.raw`
- Giving sag correction a positive sign. It is always negative.
- Squaring the ratio for length (squared only for area).
- Thinking a too-long chain over-measures. It **under-measures**.
`,
    tips: String.raw`
- "Long chain, short reading": the true value is larger.
- Sag and slope corrections are always **subtractive**.
`,
    recap: String.raw`Survey from whole to part, fixing each point by two measurements. Correct taped lengths for temperature, pull, sag (−) and slope (−); with a wrong chain multiply lengths by $L'/L$ and areas by $(L'/L)^2$.`,
    checklist: ["I can state both principles of surveying", "I know metric chain lengths and links", "I can apply all four tape corrections with signs", "I can correct lengths and areas for a wrong chain"],
    hi: {
      title: "सर्वेक्षण के सिद्धांत, जरीबन एवं फीता संशोधन",
      summary: "सर्वेक्षण के दो सिद्धांत, समतल बनाम भूगणितीय सर्वेक्षण, जरीब व फीते, रेखांकन व ऑफसेट, चार फीता संशोधन, और गलत जरीब लंबाई से त्रुटियाँ।",
      intro: String.raw`सारा सर्वेक्षण दो सरल सिद्धांतों पर टिका है, और अधिकांश स्थलों पर पहला माप आज भी जरीब या फीते से रैखिक माप होता है। SSC नियमित रूप से जरीब के प्रकार, फीता संशोधन और "गलत जरीब" सूत्र पूछता है।`,
      objectives: ["सर्वेक्षण के सिद्धांत बताना", "समतल व भूगणितीय सर्वेक्षण में अंतर", "ताप, खिंचाव, झोल व ढलान संशोधन लगाना", "गलत जरीब से मापी लंबाई व क्षेत्रफल संशोधित करना"],
      prerequisites: ["मूल ज्यामिति एवं त्रिकोणमिति"],
      shortNotes: String.raw`
- सिद्धांत: **पूर्ण से अंश की ओर कार्य**; किसी बिंदु को ज्ञात बिंदुओं से **कम से कम दो मापों** से स्थापित करें।
- समतल सर्वेक्षण पृथ्वी की वक्रता की उपेक्षा करता है (लगभग 250 km² तक); भूगणितीय सर्वेक्षण इसे शामिल करता है।
- मीट्रिक जरीब: **20 m (100 कड़ियाँ)** और **30 m (150 कड़ियाँ)**; गुंटर जरीब = 66 फुट = 100 कड़ियाँ।
- ताप $C_t = \alpha L(T_m - T_0)$; खिंचाव $C_p = \dfrac{(P - P_0)L}{AE}$; झोल $C_s = -\dfrac{W^2L}{24P^2}$ (सदा −); ढलान $C_{sl} = -\dfrac{h^2}{2L}$।
- **सामान्य तनाव:** वह खिंचाव जिस पर खिंचाव व झोल संशोधन एक-दूसरे को निरस्त करें।
- गलत जरीब: वास्तविक लंबाई = $\dfrac{L'}{L}\times$ मापी लंबाई; वास्तविक क्षेत्रफल = $\left(\dfrac{L'}{L}\right)^2\times$ मापा क्षेत्रफल।
`,
      body: String.raw`
## सिद्धांत एवं वर्गीकरण
1. **पूर्ण से अंश:** पहले मुख्य नियंत्रण बिंदुओं का ढाँचा बनाएँ, फिर विवरण भरें। त्रुटियाँ स्थानीय रहती हैं, संचित नहीं होतीं।
2. **दो माप:** नया बिंदु ज्ञात बिंदुओं से दो मापों (दो दूरियाँ, एक दूरी व एक कोण, या दो कोण) से स्थापित होता है।

**समतल बनाम भूगणितीय:** समतल सर्वेक्षण पृथ्वी को सपाट मानता है और अधिकांश अभियांत्रिकी कार्यों (लगभग 250 km² तक) हेतु प्रयुक्त होता है; भूगणितीय सर्वेक्षण बड़े क्षेत्रों में वक्रता का संशोधन करता है।

## जरीब, फीते एवं रेखांकन
| उपकरण | टिप्पणी |
|---|---|
| मीट्रिक जरीब | 20 m (100 कड़ियाँ) या 30 m (150 कड़ियाँ); हर 5 m पर टैली |
| इस्पात फीता | सटीक; अधिकांश अभियांत्रिकी माप हेतु |
| इनवार फीता | बहुत कम α (निकल-इस्पात); आधार रेखाएँ |
| धात्विक (लिनन) फीता | ऑफसेट व छोटे माप |

**रेखांकन (Ranging)** जरीब रेखा पर मध्यवर्ती बिंदु लगाना है: सिरे परस्पर दृश्य हों तो **प्रत्यक्ष**, पहाड़ी के पार **अप्रत्यक्ष (व्युत्क्रम)**। **ऑफसेट** लंबवत (क्रॉस-स्टाफ या प्रकाशीय वर्ग से) या तिरछे होते हैं।

## फीता संशोधन
| संशोधन | सूत्र | चिह्न |
|---|---|---|
| निरपेक्ष / मानकीकरण | $L\cdot\dfrac{c}{l}$ | ± |
| ताप | $\alpha L(T_m - T_0)$ | मानक से गर्म हो तो + |
| खिंचाव (तनाव) | $\dfrac{(P - P_0)L}{AE}$ | खिंचाव मानक से अधिक हो तो + |
| झोल | $-\dfrac{W^2 L}{24 P^2}$ | सदा − |
| ढलान | $-\dfrac{h^2}{2L}$ (या $-L(1 - \cos\theta)$) | सदा − |

## गलत जरीब लंबाई
यदि नाममात्र लंबाई $L$ की जरीब वास्तव में $L'$ है:

$$\text{वास्तविक लंबाई} = \frac{L'}{L}\times\text{मापी लंबाई}, \qquad \text{वास्तविक क्षेत्रफल} = \left(\frac{L'}{L}\right)^2\times\text{मापा क्षेत्रफल}$$

**बहुत लंबी** जरीब मापा मान **बहुत छोटा** देती है, अतः संशोधन धनात्मक है।
`,
      examples: String.raw`
**उदाहरण 1: लंबी जरीब।** 30 m की जरीब 10 cm अधिक लंबी पाई गई। 600 m मापी गई रेखा:

$$\text{वास्तविक} = \frac{30.1}{30}\times 600 = 602\ \text{m}$$

उसी जरीब से मापा क्षेत्रफल 100 ha: वास्तविक क्षेत्रफल $= (30.1/30)^2 \times 100 = 100.67$ ha।

**उदाहरण 2: ढलान संशोधन।** 30 m फीता लंबाई में 1.5 m चढ़ाई:

$$C_{sl} = -\frac{1.5^2}{2\times30} = -0.0375\ \text{m}$$
`,
      applications: String.raw`
- भवन रेखाएँ, भूखंड सीमाएँ और सड़क केंद्र-रेखाएँ अंकित करना।
- त्रिभुजन हेतु आधार-रेखा मापन (इनवार फीता व सभी संशोधनों सहित)।
`,
      mistakes: String.raw`
- झोल संशोधन को धनात्मक चिह्न देना; यह सदा ऋणात्मक है।
- लंबाई हेतु अनुपात का वर्ग करना (वर्ग केवल क्षेत्रफल हेतु)।
- यह सोचना कि लंबी जरीब अधिक मापती है; वह **कम** मापती है।
`,
      tips: String.raw`
- "लंबी जरीब, छोटा पाठ्यांक": वास्तविक मान बड़ा होता है।
- झोल व ढलान संशोधन सदा **घटाए** जाते हैं।
`,
      recap: String.raw`पूर्ण से अंश की ओर सर्वेक्षण करें, हर बिंदु दो मापों से स्थापित करें। फीते से मापी लंबाई का ताप, खिंचाव, झोल (−) व ढलान (−) हेतु संशोधन करें; गलत जरीब हेतु लंबाई को $L'/L$ और क्षेत्रफल को $(L'/L)^2$ से गुणा करें।`,
      checklist: ["मैं सर्वेक्षण के दोनों सिद्धांत बता सकता हूँ", "मुझे मीट्रिक जरीब की लंबाई व कड़ियाँ पता हैं", "मैं चारों फीता संशोधन चिह्न सहित लगा सकता हूँ", "मैं गलत जरीब हेतु लंबाई व क्षेत्रफल संशोधित कर सकता हूँ"],
    },
  },
  {
    topic: "sur-errors-maps",
    slug: "survey-errors-maps-scales-coordinates",
    difficulty: "beginner",
    minutes: 25,
    title: "Errors & Their Adjustment, Map Scales and Coordinate Systems",
    summary: "Gross, systematic and random errors, precision vs accuracy, most probable value and weights, representing map scales (RF, shrunk scale), and plane, geographic and UTM coordinates.",
    intro: String.raw`No measurement is exact. Knowing **which** errors cancel and which accumulate decides how surveys are planned and adjusted. Once measured, the survey is drawn to **scale** and tied to a **coordinate system**. The 2026 notice lists all three explicitly.`,
    objectives: ["Classify errors and know how each behaves", "Distinguish precision and accuracy", "Find the most probable value with weights", "Work with RF, shrunk scales and coordinate systems"],
    prerequisites: ["Basic statistics (mean)"],
    shortNotes: String.raw`
- **Gross errors** (mistakes) are detected by checks; **systematic** errors have constant sign and accumulate ∝ n; **random** errors compensate and grow ∝ √n.
- **Accuracy** = closeness to the true value; **precision** = closeness of repeated readings to each other.
- Weight ∝ $1/\sigma^2$; weighted mean = $\sum wx / \sum w$.
- Triangle angles: total error is distributed **equally** among equally weighted angles, or in inverse proportion to the weights.
- RF = map distance / ground distance (same units). 1 cm = 50 m → RF 1/5000.
- Shrunk scale = original scale × shrinkage factor.
- UTM: 60 zones of **6° longitude**; India lies in zones 42–47; datum WGS-84.
`,
    body: String.raw`
## Kinds of error
| Type | Cause | Behaviour | Remedy |
|---|---|---|---|
| Gross (blunders) | Carelessness: misreading, wrong booking | Large, irregular | Independent checks |
| Systematic (cumulative) | Instrument or natural cause, e.g. wrong tape length or temperature | Same sign every time; ∝ n | Calibrate and apply corrections |
| Random (accidental / compensating) | Small unavoidable variations | Both signs; ∝ √n; follow normal law | Repeat and average; adjust |

**Accuracy vs precision:** a well-made but wrongly calibrated tape can give **precise** but **inaccurate** readings.

## Most probable value and adjustment
For equal weights the MPV is the arithmetic mean. With unequal weights:

$$\bar x = \frac{\sum w_i x_i}{\sum w_i}, \qquad w \propto \frac{1}{\sigma^2}$$

The probable error of the mean of $n$ equal observations is $e/\sqrt n$. In a triangle the angles must sum to 180°; the misclosure is distributed equally (equal weights) or inversely as the weights.

## Map scales
- **Engineer's scale:** 1 cm = 50 m.
- **Representative fraction:** RF = 1/5000 (unit-free).
- **Graphical scale:** a bar drawn on the map, which survives photocopying and shrinkage.

**Large scale** (e.g. 1:500) shows small areas in detail; **small scale** (1:250 000) shows large areas. A **shrunk map** needs a shrunk scale: original scale × shrinkage factor (shrunk length / original length).

Scales for measuring: plain, **diagonal** (reads three dimensions, e.g. m, dm, cm) and vernier.

## Coordinate systems
- **Plane rectangular:** northing and easting from a local origin (traverses, sites).
- **Geographic:** latitude and longitude on a datum (WGS-84 for GPS).
- **UTM:** 60 north–south zones each 6° of longitude wide, with a Transverse Mercator projection; India spans zones 42–47.
`,
    examples: String.raw`
**Example 1: RF.** 1 cm = 50 m → RF $= \dfrac{1}{5000}$.

**Example 2: shrunk map.** A map drawn at 1 cm = 10 m has shrunk so that a 15 cm line now measures 14.5 cm. Shrinkage factor $= 14.5/15 = 0.9667$. A distance of 8 cm on the shrunk map represents

$$\frac{8}{0.9667}\times10 = 82.8\ \text{m}$$

**Example 3: weighted mean.** An angle is measured as 30°00′10″ (weight 2) and 30°00′20″ (weight 1): MPV $= 30°00′ + \dfrac{2(10) + 1(20)}{3}″ = 30°00′13.3″$.
`,
    applications: String.raw`
- Planning survey precision (e.g. 1 in 5000 for town surveys) and choosing instruments.
- Digitising old shrunk paper maps for GIS.
- Linking site drawings to GPS coordinates.
`,
    mistakes: String.raw`
- Saying random errors accumulate in proportion to n. They grow as **√n**.
- Writing RF with units ("1 cm : 50 m" is a scale, not an RF).
- Applying the shrinkage factor in the wrong direction.
`,
    tips: String.raw`
- Systematic → **n**; random → **√n**.
- Small RF denominator (1:500) = **large** scale.
`,
    recap: String.raw`Gross errors are caught by checks, systematic errors are corrected, random errors are averaged and adjusted (weights ∝ 1/σ²). Maps use engineer's scales, RF or graphical scales (with shrinkage factors for old maps), tied to plane, geographic or UTM coordinates.`,
    checklist: ["I can classify the three kinds of error", "I can explain accuracy vs precision", "I can compute a weighted mean", "I can convert between scale and RF and handle shrinkage", "I know the UTM zone system"],
    hi: {
      title: "त्रुटियाँ एवं समायोजन, मानचित्र पैमाने तथा निर्देशांक प्रणालियाँ",
      summary: "स्थूल, व्यवस्थित व यादृच्छिक त्रुटियाँ, परिशुद्धता बनाम यथार्थता, सर्वाधिक संभावित मान व भार, मानचित्र पैमाने (RF, संकुचित पैमाना), और समतल, भौगोलिक व UTM निर्देशांक।",
      intro: String.raw`कोई भी माप पूर्णतः सही नहीं होता। **कौन-सी** त्रुटियाँ निरस्त होती हैं और कौन-सी संचित, यह जानना तय करता है कि सर्वेक्षण की योजना व समायोजन कैसे हो। मापन के बाद सर्वेक्षण **पैमाने** पर बनाया जाता है और **निर्देशांक प्रणाली** से जोड़ा जाता है। 2026 की अधिसूचना तीनों को स्पष्ट रूप से सूचीबद्ध करती है।`,
      objectives: ["त्रुटियों का वर्गीकरण व हर एक का व्यवहार", "परिशुद्धता व यथार्थता में अंतर", "भारों सहित सर्वाधिक संभावित मान ज्ञात करना", "RF, संकुचित पैमाने व निर्देशांक प्रणालियों पर कार्य"],
      prerequisites: ["मूल सांख्यिकी (माध्य)"],
      shortNotes: String.raw`
- **स्थूल त्रुटियाँ** (भूल) जाँच से पकड़ी जाती हैं; **व्यवस्थित** त्रुटियों का चिह्न स्थिर, n के अनुपात में संचित; **यादृच्छिक** त्रुटियाँ परस्पर निरस्त, √n के अनुपात में बढ़ती हैं।
- **यथार्थता** = वास्तविक मान से निकटता; **परिशुद्धता** = दोहराए पाठ्यांकों की परस्पर निकटता।
- भार ∝ $1/\sigma^2$; भारित माध्य = $\sum wx / \sum w$।
- त्रिभुज के कोण: समान भार वाले कोणों में कुल त्रुटि **बराबर** बाँटें, अन्यथा भारों के व्युत्क्रम अनुपात में।
- RF = मानचित्र दूरी / भूमि दूरी (समान इकाई)। 1 cm = 50 m → RF 1/5000।
- संकुचित पैमाना = मूल पैमाना × संकुचन गुणांक।
- UTM: **6° देशांतर** के 60 क्षेत्र; भारत क्षेत्र 42–47 में; डेटम WGS-84।
`,
      body: String.raw`
## त्रुटियों के प्रकार
| प्रकार | कारण | व्यवहार | उपाय |
|---|---|---|---|
| स्थूल (भूल) | असावधानी: गलत पढ़ना, गलत लिखना | बड़ी, अनियमित | स्वतंत्र जाँच |
| व्यवस्थित (संचयी) | उपकरण या प्राकृतिक कारण, जैसे गलत फीता लंबाई या ताप | हर बार समान चिह्न; ∝ n | अंशांकन व संशोधन |
| यादृच्छिक (आकस्मिक / प्रतिकारी) | छोटे अपरिहार्य उतार-चढ़ाव | दोनों चिह्न; ∝ √n; प्रसामान्य नियम | दोहराकर औसत; समायोजन |

**यथार्थता बनाम परिशुद्धता:** अच्छी बनावट पर गलत अंशांकित फीता **परिशुद्ध** पर **अयथार्थ** पाठ्यांक दे सकता है।

## सर्वाधिक संभावित मान एवं समायोजन
समान भारों हेतु MPV समांतर माध्य है। असमान भारों पर:

$$\bar x = \frac{\sum w_i x_i}{\sum w_i}, \qquad w \propto \frac{1}{\sigma^2}$$

$n$ समान प्रेक्षणों के माध्य की संभाव्य त्रुटि $e/\sqrt n$। त्रिभुज में कोणों का योग 180° होना चाहिए; असमापन समान भारों में बराबर, अन्यथा भारों के व्युत्क्रम में बाँटा जाता है।

## मानचित्र पैमाने
- **अभियंता पैमाना:** 1 cm = 50 m।
- **निरूपक भिन्न:** RF = 1/5000 (इकाई-रहित)।
- **आलेखी पैमाना:** मानचित्र पर बनी पट्टी, जो फोटोकॉपी व संकुचन के बाद भी सही रहती है।

**बड़ा पैमाना** (जैसे 1:500) छोटे क्षेत्र विस्तार से दिखाता है; **छोटा पैमाना** (1:250 000) बड़े क्षेत्र। **संकुचित मानचित्र** हेतु संकुचित पैमाना चाहिए: मूल पैमाना × संकुचन गुणांक (संकुचित लंबाई / मूल लंबाई)।

मापन हेतु पैमाने: सादा, **विकर्ण** (तीन विमाएँ पढ़ता है, जैसे m, dm, cm) व वर्नियर।

## निर्देशांक प्रणालियाँ
- **समतल आयताकार:** स्थानीय मूल बिंदु से नॉर्थिंग व ईस्टिंग (चंक्रमण, स्थल)।
- **भौगोलिक:** डेटम पर अक्षांश व देशांतर (GPS हेतु WGS-84)।
- **UTM:** 6° देशांतर चौड़े 60 उत्तर–दक्षिण क्षेत्र, ट्रांसवर्स मर्केटर प्रक्षेप; भारत क्षेत्र 42–47 में।
`,
      examples: String.raw`
**उदाहरण 1: RF।** 1 cm = 50 m → RF $= \dfrac{1}{5000}$।

**उदाहरण 2: संकुचित मानचित्र।** 1 cm = 10 m पर बना मानचित्र ऐसे सिकुड़ा कि 15 cm रेखा अब 14.5 cm है। संकुचन गुणांक $= 14.5/15 = 0.9667$। संकुचित मानचित्र पर 8 cm दूरी दर्शाती है:

$$\frac{8}{0.9667}\times10 = 82.8\ \text{m}$$

**उदाहरण 3: भारित माध्य।** एक कोण 30°00′10″ (भार 2) व 30°00′20″ (भार 1) मापा गया: MPV $= 30°00′ + \dfrac{2(10) + 1(20)}{3}″ = 30°00′13.3″$।
`,
      applications: String.raw`
- सर्वेक्षण परिशुद्धता (जैसे नगर सर्वेक्षण हेतु 1:5000) की योजना व उपकरण चयन।
- पुराने संकुचित कागज़ी मानचित्रों का GIS हेतु अंकीकरण।
- स्थल रेखाचित्रों को GPS निर्देशांकों से जोड़ना।
`,
      mistakes: String.raw`
- यह कहना कि यादृच्छिक त्रुटियाँ n के अनुपात में संचित होती हैं; वे **√n** के अनुपात में बढ़ती हैं।
- RF को इकाइयों सहित लिखना ("1 cm : 50 m" पैमाना है, RF नहीं)।
- संकुचन गुणांक उल्टी दिशा में लगाना।
`,
      tips: String.raw`
- व्यवस्थित → **n**; यादृच्छिक → **√n**।
- छोटा RF हर (1:500) = **बड़ा** पैमाना।
`,
      recap: String.raw`स्थूल त्रुटियाँ जाँच से पकड़ी जाती हैं, व्यवस्थित त्रुटियों का संशोधन होता है, यादृच्छिक त्रुटियों का औसत व समायोजन (भार ∝ 1/σ²) होता है। मानचित्र अभियंता पैमाने, RF या आलेखी पैमाने (पुराने मानचित्रों हेतु संकुचन गुणांक सहित) से बनते हैं और समतल, भौगोलिक या UTM निर्देशांकों से जुड़ते हैं।`,
      checklist: ["मैं तीनों प्रकार की त्रुटियाँ वर्गीकृत कर सकता हूँ", "मैं यथार्थता बनाम परिशुद्धता समझा सकता हूँ", "मैं भारित माध्य निकाल सकता हूँ", "मैं पैमाने व RF में रूपांतरण व संकुचन संभाल सकता हूँ", "मुझे UTM क्षेत्र प्रणाली पता है"],
    },
  },
  {
    topic: "sur-compass",
    slug: "compass-surveying-bearings",
    difficulty: "beginner",
    minutes: 30,
    title: "Compass Surveying: Bearings, Declination & Local Attraction",
    summary: "WCB and quadrantal bearings, fore and back bearings, prismatic vs surveyor's compass, magnetic declination, local attraction and computing included angles.",
    intro: String.raw`A compass measures the direction of a line relative to magnetic north. It's quick and cheap but affected by magnetism, so a large share of compass questions are about **conversions** and **corrections**.`,
    objectives: ["Convert between WCB and quadrantal bearings", "Compute back bearings and included angles", "Compare prismatic and surveyor's compasses", "Correct bearings for declination and local attraction"],
    prerequisites: ["Angles and quadrants"],
    shortNotes: String.raw`
- **WCB:** 0°–360° clockwise from north. **Quadrantal/reduced bearing:** N θ E, S θ E, S θ W, N θ W with θ ≤ 90°.
- Back bearing = fore bearing **± 180°**.
- **Prismatic compass:** ring graduated 0° at the **south** end, figures inverted, sighting and reading done together.
- **Surveyor's compass:** quadrantal graduations, 0° at N and S, **E and W interchanged**, read from the top.
- True bearing = magnetic bearing **+ declination if east**, **− if west**.
- **Local attraction** is present if FB − BB ≠ 180° (beyond small errors); correct from a station free of it.
- Included angle at B = BB of AB − FB of BC (add 360° if negative).
`,
    body: String.raw`
## Bearing systems
| WCB | Quadrant | Reduced bearing |
|---|---|---|
| 0°–90° | NE | N θ E, θ = WCB |
| 90°–180° | SE | S (180 − WCB) E |
| 180°–270° | SW | S (WCB − 180) W |
| 270°–360° | NW | N (360 − WCB) W |

**Fore and back bearings:** the bearing of a line in the direction of progress is the FB; in the reverse direction the BB = FB ± 180°. In reduced form, just swap N↔S and E↔W.

## Prismatic vs surveyor's compass
| Feature | Prismatic | Surveyor's |
|---|---|---|
| Graduations | WCB, 0° at south end of the ring | Quadrantal, 0° at N and S |
| Figures | Inverted (read through the prism) | Erect |
| E and W | Normal | Interchanged |
| Reading | Sighting and reading together | Read separately, from the top |
| Use | Rough traverses, quick work | With tripod, slightly more accurate |

## Magnetic declination and dip
**Declination** is the horizontal angle between true and magnetic north. It varies with place and time (secular, annual, daily variation). Lines of equal declination are **isogonic**; zero declination is **agonic**.

$$\text{True bearing} = \text{Magnetic bearing} \pm \text{declination} \quad(+\text{E},\ -\text{W})$$

**Dip** is the inclination of the needle to the horizontal; a rider weight balances it.

## Local attraction
Iron objects, electric cables or ore deposits deflect the needle at a station. It shows up as a difference between FB and BB that isn't 180°. Correction: start from a line whose FB and BB differ by exactly 180° (both ends free of attraction) and carry corrections forward station by station.

## Included angles from bearings
At station B with lines BA and BC: angle ABC = (BB of AB) − (FB of BC); add 360° if negative.
`,
    examples: String.raw`
**Example 1: conversion.** WCB 210° → **S 30° W**; WCB 315° → **N 45° W**.

**Example 2: back bearing.** FB of a line = 75°30′ → BB = **255°30′**.

**Example 3: declination.** Magnetic bearing 60°, declination 2° W → true bearing = **58°**.

**Example 4: included angle.** FB of AB = 30°, FB of BC = 110°. BB of AB = 210°. Angle ABC = 210° − 110° = **100°**.
`,
    applications: String.raw`
- Quick route surveys, forest and hill surveys, and checking theodolite traverses.
- Orienting plane tables (with a trough compass).
`,
    mistakes: String.raw`
- Forgetting that in a surveyor's compass E and W are interchanged on the dial.
- Subtracting east declination. East declination is **added**.
- Treating a FB/BB difference of exactly 180° as proof of no attraction at both ends of every other line (it only clears that line).
`,
    tips: String.raw`
- Reduced bearing BB: swap letters; the angle stays the same (N30°E ↔ S30°W).
- "**East is least? No: East add, West subtract**" for declination.
`,
    recap: String.raw`Convert WCB ↔ quadrantal using quadrant rules; BB = FB ± 180°. Prismatic: 0° at south, inverted figures; surveyor's: quadrantal, E/W swapped. True = magnetic + declination (E) or − (W). Local attraction shows as FB − BB ≠ 180°.`,
    checklist: ["I can convert WCB to reduced bearing and back", "I can compute back bearings", "I can compare prismatic and surveyor's compasses", "I can correct for declination", "I can detect and correct local attraction"],
    hi: {
      title: "कम्पास सर्वेक्षण: दिक्मान, दिक्पात एवं स्थानीय आकर्षण",
      summary: "WCB व चतुर्थांश दिक्मान, अग्र व पश्च दिक्मान, प्रिज़्मीय बनाम सर्वेयर कम्पास, चुंबकीय दिक्पात, स्थानीय आकर्षण और अंतर्गत कोण निकालना।",
      intro: String.raw`कम्पास चुंबकीय उत्तर के सापेक्ष रेखा की दिशा मापता है। यह तेज़ और सस्ता है पर चुंबकत्व से प्रभावित होता है, इसलिए कम्पास के अधिकांश प्रश्न **रूपांतरण** और **संशोधन** पर होते हैं।`,
      objectives: ["WCB व चतुर्थांश दिक्मान में रूपांतरण", "पश्च दिक्मान व अंतर्गत कोण निकालना", "प्रिज़्मीय व सर्वेयर कम्पास की तुलना", "दिक्पात व स्थानीय आकर्षण हेतु दिक्मान संशोधन"],
      prerequisites: ["कोण एवं चतुर्थांश"],
      shortNotes: String.raw`
- **WCB:** उत्तर से दक्षिणावर्त 0°–360°। **चतुर्थांश/समानीत दिक्मान:** N θ E, S θ E, S θ W, N θ W, θ ≤ 90°।
- पश्च दिक्मान = अग्र दिक्मान **± 180°**।
- **प्रिज़्मीय कम्पास:** वलय पर **दक्षिण** सिरे पर 0°, अंक उल्टे, दृष्टि व पाठ्यांक साथ-साथ।
- **सर्वेयर कम्पास:** चतुर्थांश अंशांकन, N व S पर 0°, **E व W परस्पर बदले हुए**, ऊपर से पढ़ा जाता है।
- वास्तविक दिक्मान = चुंबकीय दिक्मान **+ दिक्पात (पूर्व)**, **− (पश्चिम)**।
- **स्थानीय आकर्षण** उपस्थित है यदि FB − BB ≠ 180° (छोटी त्रुटियों से अधिक); इससे मुक्त स्टेशन से संशोधन करें।
- B पर अंतर्गत कोण = AB का BB − BC का FB (ऋणात्मक हो तो 360° जोड़ें)।
`,
      body: String.raw`
## दिक्मान प्रणालियाँ
| WCB | चतुर्थांश | समानीत दिक्मान |
|---|---|---|
| 0°–90° | NE | N θ E, θ = WCB |
| 90°–180° | SE | S (180 − WCB) E |
| 180°–270° | SW | S (WCB − 180) W |
| 270°–360° | NW | N (360 − WCB) W |

**अग्र व पश्च दिक्मान:** प्रगति की दिशा में रेखा का दिक्मान FB है; उल्टी दिशा में BB = FB ± 180°। समानीत रूप में बस N↔S व E↔W बदलें।

## प्रिज़्मीय बनाम सर्वेयर कम्पास
| विशेषता | प्रिज़्मीय | सर्वेयर |
|---|---|---|
| अंशांकन | WCB, वलय के दक्षिण सिरे पर 0° | चतुर्थांश, N व S पर 0° |
| अंक | उल्टे (प्रिज़्म से पढ़े जाते) | सीधे |
| E व W | सामान्य | परस्पर बदले हुए |
| पाठ्यांक | दृष्टि व पाठ्यांक साथ | अलग से, ऊपर से |
| उपयोग | मोटे चंक्रमण, त्वरित कार्य | ट्राइपॉड सहित, थोड़ा अधिक सटीक |

## चुंबकीय दिक्पात एवं नति
**दिक्पात** वास्तविक व चुंबकीय उत्तर के बीच क्षैतिज कोण है। यह स्थान व समय (शताब्दिक, वार्षिक, दैनिक परिवर्तन) के साथ बदलता है। समान दिक्पात की रेखाएँ **समदिक्पाती (isogonic)**; शून्य दिक्पात **अदिक्पाती (agonic)**।

$$\text{वास्तविक दिक्मान} = \text{चुंबकीय दिक्मान} \pm \text{दिक्पात} \quad(+\text{पूर्व},\ -\text{पश्चिम})$$

**नति (Dip)** सुई का क्षैतिज से झुकाव है; राइडर भार इसे संतुलित करता है।

## स्थानीय आकर्षण
लोहे की वस्तुएँ, विद्युत केबल या अयस्क भंडार किसी स्टेशन पर सुई को विचलित करते हैं। यह FB व BB के बीच 180° से भिन्न अंतर के रूप में दिखता है। संशोधन: उस रेखा से शुरू करें जिसका FB व BB ठीक 180° अंतर पर हों (दोनों सिरे आकर्षण-मुक्त) और संशोधन स्टेशन-दर-स्टेशन आगे बढ़ाएँ।

## दिक्मानों से अंतर्गत कोण
स्टेशन B पर रेखाएँ BA व BC: कोण ABC = (AB का BB) − (BC का FB); ऋणात्मक हो तो 360° जोड़ें।
`,
      examples: String.raw`
**उदाहरण 1: रूपांतरण।** WCB 210° → **S 30° W**; WCB 315° → **N 45° W**।

**उदाहरण 2: पश्च दिक्मान।** किसी रेखा का FB = 75°30′ → BB = **255°30′**।

**उदाहरण 3: दिक्पात।** चुंबकीय दिक्मान 60°, दिक्पात 2° पश्चिम → वास्तविक दिक्मान = **58°**।

**उदाहरण 4: अंतर्गत कोण।** AB का FB = 30°, BC का FB = 110°। AB का BB = 210°। कोण ABC = 210° − 110° = **100°**।
`,
      applications: String.raw`
- त्वरित मार्ग सर्वेक्षण, वन व पहाड़ी सर्वेक्षण, और थियोडोलाइट चंक्रमण की जाँच।
- प्लेन टेबल का अभिविन्यास (ट्रफ कम्पास से)।
`,
      mistakes: String.raw`
- भूलना कि सर्वेयर कम्पास में डायल पर E व W परस्पर बदले होते हैं।
- पूर्वी दिक्पात घटाना; पूर्वी दिक्पात **जोड़ा** जाता है।
- किसी एक रेखा के FB/BB अंतर के ठीक 180° होने को अन्य सभी रेखाओं के सिरों पर आकर्षण न होने का प्रमाण मानना (यह केवल उसी रेखा को मुक्त सिद्ध करता है)।
`,
      tips: String.raw`
- समानीत दिक्मान का BB: अक्षर बदलें, कोण वही रहे (N30°E ↔ S30°W)।
- दिक्पात हेतु: "**पूर्व जोड़ो, पश्चिम घटाओ**"।
`,
      recap: String.raw`चतुर्थांश नियमों से WCB ↔ चतुर्थांश रूपांतरण; BB = FB ± 180°। प्रिज़्मीय: दक्षिण पर 0°, उल्टे अंक; सर्वेयर: चतुर्थांश, E/W बदले हुए। वास्तविक = चुंबकीय + दिक्पात (पूर्व) या − (पश्चिम)। स्थानीय आकर्षण FB − BB ≠ 180° के रूप में दिखता है।`,
      checklist: ["मैं WCB को समानीत दिक्मान में व वापस बदल सकता हूँ", "मैं पश्च दिक्मान निकाल सकता हूँ", "मैं प्रिज़्मीय व सर्वेयर कम्पास की तुलना कर सकता हूँ", "मैं दिक्पात हेतु संशोधन कर सकता हूँ", "मैं स्थानीय आकर्षण पहचान व संशोधित कर सकता हूँ"],
    },
  },
  {
    topic: "sur-plane-table",
    slug: "plane-table-surveying-methods",
    difficulty: "beginner",
    minutes: 25,
    title: "Plane Table Surveying: Methods & the Three-Point Problem",
    summary: "Accessories, setting up (levelling, centring, orientation), the four methods (radiation, intersection, traversing, resection), and the two- and three-point problems.",
    intro: String.raw`In plane tabling, fieldwork and plotting happen **together**: the map is drawn on the spot. It's ideal for small-scale mapping and filling in details, and SSC likes questions on its methods and on resection.`,
    objectives: ["List plane table accessories and their use", "Set up the table: level, centre, orient", "Choose between radiation, intersection, traversing and resection", "Explain the two- and three-point problems"],
    prerequisites: ["Compass bearings (for orientation)"],
    shortNotes: String.raw`
- Accessories: drawing board, **alidade** (plain or telescopic), **plumbing fork**, spirit level, **trough compass**, U-frame.
- Setting up: **levelling, centring, orientation**. Orientation by **back-sighting** is the most accurate.
- **Radiation:** from one station; for small, open areas.
- **Intersection:** rays from two stations; for inaccessible or distant points.
- **Traversing:** like a compass traverse, plotted directly.
- **Resection:** locating the table's **own** station on paper: two-point and three-point problems.
- Three-point problem solutions: mechanical (tracing paper), graphical (Bessel's), **trial and error (Lehmann's)**.
`,
    body: String.raw`
## Equipment and setting up
- **Alidade:** a straight edge with sights (plain) or a telescope, used to draw rays.
- **Plumbing fork:** transfers the ground station to the paper (centring).
- **Trough compass:** for approximate orientation to magnetic north.

**Three operations at each station:**
1. **Levelling:** make the board horizontal.
2. **Centring:** the plotted point lies vertically over the ground point.
3. **Orientation:** the board is parallel to its position at other stations. **Back-sighting** (aligning a plotted line on a known station) is more accurate than using the trough compass.

## Methods of plane tabling
| Method | Principle | Used for |
|---|---|---|
| Radiation | Rays and measured distances from one station | Small areas visible from one point |
| Intersection | Rays to the same point from two known stations | Inaccessible points; filling details |
| Traversing | Successive stations plotted along the route | Roads, rivers, boundaries |
| Resection | Locating an unknown table station from known plotted points | Adding stations where convenient |

## Resection: two- and three-point problems
- **Two-point problem:** two known points visible; needs an auxiliary station. Less accurate; rarely used.
- **Three-point problem:** three known, well-plotted points visible from the station. Solved by:
  - **Mechanical (tracing paper) method:** quick and common.
  - **Graphical (Bessel's) method.**
  - **Trial and error (Lehmann's) method:** uses the **triangle of error** and Lehmann's rules to move the point.
  If the station lies on the **great circle** through the three points, the problem is indeterminate.

## Advantages and limits
Plotting in the field means fewer booking errors and immediate checks; no field book is needed. But the table is heavy, unsuitable in wet or windy weather, and less accurate than theodolite methods.
`,
    examples: String.raw`
**Q.** Which method locates a point that cannot be reached, such as the far bank of a river?

*Answer:* **Intersection**: draw rays to it from two stations whose positions are known.

**Q.** In the three-point problem, what does a small "triangle of error" mean?

*Answer:* The table orientation is slightly wrong. Using Lehmann's rules, the true point is estimated so that it lies on the same side of all three rays, and orientation is corrected until the triangle shrinks to a point.
`,
    applications: String.raw`
- Small-scale topographic and site mapping; filling in details within a theodolite framework.
- Teaching and quick reconnaissance surveys.
`,
    mistakes: String.raw`
- Confusing intersection (locating an unknown **object**) with resection (locating the **table station** itself).
- Choosing the station near the great circle of the three known points in the three-point problem.
`,
    tips: String.raw`
- "**Re**-section = **re**-locate yourself."
- Back-sighting is the best orientation method; trough compass is quick but affected by local attraction.
`,
    recap: String.raw`Level, centre and orient (preferably by back-sighting) at each station. Radiation and traversing map from known stations; intersection fixes inaccessible objects; resection (two- and three-point problems, tracing-paper, Bessel or Lehmann methods) fixes the table's own position.`,
    checklist: ["I can list plane table accessories", "I can describe levelling, centring and orientation", "I can choose the right method for a situation", "I can explain the three-point problem and its solutions"],
    hi: {
      title: "प्लेन टेबल सर्वेक्षण: विधियाँ एवं त्रि-बिंदु समस्या",
      summary: "सहायक उपकरण, स्थापना (समतलन, केंद्रण, अभिविन्यास), चार विधियाँ (विकिरण, प्रतिच्छेदन, चंक्रमण, पृष्ठ-प्रतिच्छेदन), तथा द्वि- व त्रि-बिंदु समस्याएँ।",
      intro: String.raw`प्लेन टेबल में क्षेत्र-कार्य और आलेखन **साथ-साथ** होते हैं: मानचित्र वहीं बनता है। यह छोटे पैमाने के मानचित्रण और विवरण भरने हेतु आदर्श है, और SSC इसकी विधियों तथा पृष्ठ-प्रतिच्छेदन पर प्रश्न पसंद करता है।`,
      objectives: ["प्लेन टेबल सहायक उपकरण व उनके उपयोग", "टेबल की स्थापना: समतलन, केंद्रण, अभिविन्यास", "विकिरण, प्रतिच्छेदन, चंक्रमण व पृष्ठ-प्रतिच्छेदन में चयन", "द्वि- व त्रि-बिंदु समस्या समझाना"],
      prerequisites: ["कम्पास दिक्मान (अभिविन्यास हेतु)"],
      shortNotes: String.raw`
- सहायक उपकरण: ड्रॉइंग बोर्ड, **एलिडेड** (सादा या दूरदर्शीय), **साहुल कांटा (Plumbing fork)**, स्पिरिट लेवल, **ट्रफ कम्पास**, U-फ्रेम।
- स्थापना: **समतलन, केंद्रण, अभिविन्यास**। **पश्च-दृष्टि** से अभिविन्यास सबसे सटीक।
- **विकिरण:** एक स्टेशन से; छोटे, खुले क्षेत्र हेतु।
- **प्रतिच्छेदन:** दो स्टेशनों से किरणें; दुर्गम या दूरस्थ बिंदुओं हेतु।
- **चंक्रमण:** कम्पास चंक्रमण जैसा, सीधे आलेखित।
- **पृष्ठ-प्रतिच्छेदन (Resection):** कागज़ पर टेबल का **अपना** स्टेशन ज्ञात करना: द्वि-बिंदु व त्रि-बिंदु समस्याएँ।
- त्रि-बिंदु समस्या के हल: यांत्रिक (ट्रेसिंग पेपर), आलेखी (बेसेल), **प्रयास व त्रुटि (लेहमन)**।
`,
      body: String.raw`
## उपकरण एवं स्थापना
- **एलिडेड:** दृष्टि-छिद्रों (सादा) या दूरदर्शी वाली सीधी पट्टी, किरणें खींचने हेतु।
- **साहुल कांटा:** भूमि स्टेशन को कागज़ पर स्थानांतरित करता है (केंद्रण)।
- **ट्रफ कम्पास:** चुंबकीय उत्तर से अनुमानित अभिविन्यास हेतु।

**हर स्टेशन पर तीन क्रियाएँ:**
1. **समतलन:** बोर्ड को क्षैतिज करना।
2. **केंद्रण:** आलेखित बिंदु भूमि बिंदु के ठीक ऊपर हो।
3. **अभिविन्यास:** बोर्ड अन्य स्टेशनों पर अपनी स्थिति के समांतर हो। **पश्च-दृष्टि** (आलेखित रेखा को ज्ञात स्टेशन पर संरेखित करना) ट्रफ कम्पास से अधिक सटीक है।

## प्लेन टेबल की विधियाँ
| विधि | सिद्धांत | उपयोग |
|---|---|---|
| विकिरण | एक स्टेशन से किरणें व मापी दूरियाँ | एक बिंदु से दिखने वाले छोटे क्षेत्र |
| प्रतिच्छेदन | दो ज्ञात स्टेशनों से एक ही बिंदु को किरणें | दुर्गम बिंदु; विवरण भरना |
| चंक्रमण | मार्ग पर क्रमागत स्टेशन आलेखित | सड़कें, नदियाँ, सीमाएँ |
| पृष्ठ-प्रतिच्छेदन | ज्ञात आलेखित बिंदुओं से अज्ञात टेबल स्टेशन ज्ञात करना | सुविधाजनक स्थान पर स्टेशन जोड़ना |

## पृष्ठ-प्रतिच्छेदन: द्वि- व त्रि-बिंदु समस्याएँ
- **द्वि-बिंदु समस्या:** दो ज्ञात बिंदु दिखाई देते हैं; सहायक स्टेशन चाहिए। कम सटीक; बहुत कम प्रयुक्त।
- **त्रि-बिंदु समस्या:** स्टेशन से तीन ज्ञात, ठीक आलेखित बिंदु दिखते हैं। हल:
  - **यांत्रिक (ट्रेसिंग पेपर) विधि:** तेज़ व प्रचलित।
  - **आलेखी (बेसेल) विधि।**
  - **प्रयास व त्रुटि (लेहमन) विधि:** **त्रुटि त्रिभुज** और लेहमन नियमों से बिंदु को खिसकाया जाता है।
  यदि स्टेशन तीनों बिंदुओं से होकर जाने वाले **महावृत्त** पर हो तो समस्या अनिर्धार्य है।

## लाभ एवं सीमाएँ
क्षेत्र में आलेखन से अभिलेखन त्रुटियाँ कम और तत्काल जाँच; क्षेत्र-पुस्तिका नहीं चाहिए। पर टेबल भारी है, गीले या हवादार मौसम में अनुपयुक्त, और थियोडोलाइट विधियों से कम सटीक।
`,
      examples: String.raw`
**प्रश्न।** कौन-सी विधि ऐसे बिंदु को स्थापित करती है जहाँ पहुँचा नहीं जा सकता, जैसे नदी का दूसरा किनारा?

*उत्तर:* **प्रतिच्छेदन**: उसकी ओर दो ज्ञात स्टेशनों से किरणें खींचें।

**प्रश्न।** त्रि-बिंदु समस्या में छोटे "त्रुटि त्रिभुज" का क्या अर्थ है?

*उत्तर:* टेबल का अभिविन्यास थोड़ा गलत है। लेहमन नियमों से वास्तविक बिंदु ऐसे अनुमानित किया जाता है कि वह तीनों किरणों के एक ही ओर हो, और अभिविन्यास तब तक सुधारा जाता है जब तक त्रिभुज एक बिंदु न बन जाए।
`,
      applications: String.raw`
- छोटे पैमाने का स्थलाकृतिक व स्थल मानचित्रण; थियोडोलाइट ढाँचे के भीतर विवरण भरना।
- शिक्षण तथा त्वरित टोही सर्वेक्षण।
`,
      mistakes: String.raw`
- प्रतिच्छेदन (अज्ञात **वस्तु** स्थापित करना) को पृष्ठ-प्रतिच्छेदन (स्वयं **टेबल स्टेशन** स्थापित करना) से भ्रमित करना।
- त्रि-बिंदु समस्या में तीन ज्ञात बिंदुओं के महावृत्त के पास स्टेशन चुनना।
`,
      tips: String.raw`
- "**पृष्ठ**-प्रतिच्छेदन = स्वयं को **पुनः** खोजना।"
- पश्च-दृष्टि सर्वोत्तम अभिविन्यास विधि है; ट्रफ कम्पास तेज़ है पर स्थानीय आकर्षण से प्रभावित।
`,
      recap: String.raw`हर स्टेशन पर समतलन, केंद्रण और अभिविन्यास (अधिमानतः पश्च-दृष्टि से) करें। विकिरण व चंक्रमण ज्ञात स्टेशनों से मानचित्रण करते हैं; प्रतिच्छेदन दुर्गम वस्तुएँ स्थापित करता है; पृष्ठ-प्रतिच्छेदन (द्वि- व त्रि-बिंदु समस्याएँ, ट्रेसिंग-पेपर, बेसेल या लेहमन विधि) टेबल की अपनी स्थिति स्थापित करता है।`,
      checklist: ["मैं प्लेन टेबल सहायक उपकरण बता सकता हूँ", "मैं समतलन, केंद्रण व अभिविन्यास समझा सकता हूँ", "मैं स्थिति अनुसार सही विधि चुन सकता हूँ", "मैं त्रि-बिंदु समस्या व उसके हल समझा सकता हूँ"],
    },
  },
  {
    topic: "sur-theodolite",
    slug: "theodolite-traversing-triangulation",
    difficulty: "intermediate",
    minutes: 40,
    title: "Theodolite, Traverse Adjustment & Triangulation",
    summary: "Theodolite parts and adjustments, measuring angles (repetition, face left/right), latitudes and departures, closing error, Bowditch and transit rules, and triangulation figures.",
    intro: String.raw`The theodolite measures horizontal and vertical angles precisely. Combined with distances it gives a **traverse**, whose closing error is then distributed by Bowditch's or the transit rule. Over large areas, **triangulation** provides the control network.`,
    objectives: ["Describe theodolite adjustments and least count", "Compute latitudes, departures and closing error", "Balance a traverse by Bowditch and transit rules", "Recognise well-conditioned triangulation figures"],
    prerequisites: ["Bearings (WCB / reduced)", "Trigonometry"],
    shortNotes: String.raw`
- Least count = value of the smallest main-scale division ÷ number of vernier divisions (e.g. 20′/60 = 20″).
- Temporary adjustments: **setting up, centring, levelling, eliminating parallax**.
- Face left + face right averages out **collimation, trunnion-axis and index** errors.
- Latitude $= L\cos\theta$ (N +, S −); departure $= L\sin\theta$ (E +, W −).
- Closing error $e = \sqrt{(\sum L)^2 + (\sum D)^2}$; relative precision $= e/\text{perimeter}$.
- **Bowditch (compass) rule:** correction ∝ **line length**, used when angles and distances are equally precise.
- **Transit rule:** correction ∝ **latitude/departure**, used when angles are more precise.
- Well-conditioned triangle: no angle < **30°** or > **120°**; best is equilateral.
`,
    body: String.raw`
## The theodolite
A **transit** theodolite's telescope can rotate through 180° about the horizontal (trunnion) axis. Main parts: telescope, vertical circle, horizontal circles (upper and lower plates with clamps and tangent screws), plate levels and the levelling head.

**Least count** $= \dfrac{\text{smallest main-scale division}}{\text{number of vernier divisions}}$, typically 20″ for vernier theodolites and 1″ or better for digital ones.

**Temporary adjustments** (at every station): setting up over the station, centring with a plumb bob or optical plummet, levelling with the foot screws, and focusing to eliminate **parallax** (eyepiece first, then objective).

**Permanent adjustments** keep the axes in their correct relationships: plate-level axis ⟂ vertical axis; line of collimation ⟂ horizontal axis; horizontal axis ⟂ vertical axis.

## Measuring angles
- **Repetition method:** the angle is added on the circle several times; the average reduces reading and graduation errors.
- **Reiteration method:** several angles are measured from one station by successive sightings.
- **Face left and face right:** averaging both faces eliminates collimation, horizontal-axis and vertical-index errors.

## Traverse computation
$$\text{Latitude} = L\cos\theta, \qquad \text{Departure} = L\sin\theta$$

using reduced bearing $\theta$: north latitudes and east departures are positive. For a closed traverse $\sum L$ and $\sum D$ should both be zero; the residual gives the **closing error**:

$$e = \sqrt{\left(\sum L\right)^2 + \left(\sum D\right)^2}, \qquad \tan\delta = \frac{\sum D}{\sum L}$$

## Balancing the traverse
- **Bowditch's rule:** correction to a line's latitude $= -\sum L \times \dfrac{l}{\sum l}$ (same for departure). Use when linear and angular precision are similar (compass traverses, most theodolite traverses).
- **Transit rule:** correction $= -\sum L \times \dfrac{|L_{line}|}{\sum |L|}$. Use when angles are measured more precisely than distances.
- **Gale's traverse table** sets out the whole computation in columns, giving independent (total) coordinates.

## Triangulation
A network of triangles with angles measured precisely and one or more **base lines** measured very accurately.
- **Well-conditioned triangle:** no angle less than 30° or more than 120°; an equilateral triangle is best.
- **Figures:** chain of triangles (fast, weakest), **braced quadrilaterals** (strongest, most checks), centred polygons.
- **Satellite station:** an instrument station set near a main station that can't be occupied; observations are reduced to the main station.
- Station selection needs **intervisibility**, a well-conditioned shape and accessibility.
`,
    examples: String.raw`
**Example 1: latitude and departure.** Line 100 m, WCB 30°:

$$L = 100\cos30° = +86.60\ \text{m}, \qquad D = 100\sin30° = +50.00\ \text{m}$$

**Example 2: closing error.** $\sum L = +0.3$ m and $\sum D = -0.4$ m for a 1000 m perimeter:

$$e = \sqrt{0.3^2 + 0.4^2} = 0.5\ \text{m}, \qquad \text{precision} = \frac{0.5}{1000} = \frac{1}{2000}$$

**Example 3: Bowditch correction.** For a 200 m line in that traverse: latitude correction $= -0.3 \times 200/1000 = -0.06$ m; departure correction $= +0.4 \times 200/1000 = +0.08$ m.
`,
    applications: String.raw`
- Control surveys for roads, railways, canals and townships.
- Setting out building grids and bridge piers precisely.
- National mapping uses triangulation and, today, GNSS.
`,
    mistakes: String.raw`
- Using WCB directly with sign rules. Use reduced bearings with the quadrant's signs, or WCB with full cosines and sines consistently.
- Distributing the error in the wrong direction. The correction has the **opposite sign** to the misclosure.
- Choosing Bowditch when angles are much more precise. Use the transit rule.
`,
    tips: String.raw`
- Bowditch → **length**; transit → **latitude/departure**.
- Closing-error problems often use a 3-4-5 triangle (0.3, 0.4 → 0.5).
`,
    recap: String.raw`Set up, centre, level and remove parallax; measure angles on both faces (repetition for precision). Latitude $L\cos\theta$, departure $L\sin\theta$; closing error $\sqrt{\sum L^2 + \sum D^2}$, distributed by Bowditch (∝ length) or transit (∝ latitude/departure). Triangulation needs well-conditioned triangles (30°–120°).`,
    checklist: ["I can compute the least count of a vernier", "I know the temporary adjustments in order", "I can compute latitudes, departures and closing error", "I can apply Bowditch and transit rules", "I know what makes a well-conditioned triangle"],
    hi: {
      title: "थियोडोलाइट, चंक्रमण समायोजन एवं त्रिभुजन",
      summary: "थियोडोलाइट के भाग व समायोजन, कोण मापन (पुनरावृत्ति, फेस लेफ्ट/राइट), अक्षांश व प्रस्थान, समापन त्रुटि, बॉडिच व ट्रांजिट नियम, और त्रिभुजन आकृतियाँ।",
      intro: String.raw`थियोडोलाइट क्षैतिज व ऊर्ध्वाधर कोण सटीकता से मापता है। दूरियों के साथ मिलकर यह **चंक्रमण** देता है, जिसकी समापन त्रुटि बॉडिच या ट्रांजिट नियम से बाँटी जाती है। बड़े क्षेत्रों में **त्रिभुजन** नियंत्रण जाल देता है।`,
      objectives: ["थियोडोलाइट समायोजन व अल्पतमांक समझाना", "अक्षांश, प्रस्थान व समापन त्रुटि निकालना", "बॉडिच व ट्रांजिट नियम से चंक्रमण संतुलित करना", "सुप्रतिबंधित त्रिभुजन आकृतियाँ पहचानना"],
      prerequisites: ["दिक्मान (WCB / समानीत)", "त्रिकोणमिति"],
      shortNotes: String.raw`
- अल्पतमांक = मुख्य पैमाने का सबसे छोटा भाग ÷ वर्नियर भागों की संख्या (जैसे 20′/60 = 20″)।
- अस्थायी समायोजन: **स्थापना, केंद्रण, समतलन, लंबन (parallax) निराकरण**।
- फेस लेफ्ट + फेस राइट का औसत **संधान, ट्रूनियन-अक्ष व सूचक** त्रुटियाँ हटाता है।
- अक्षांश $= L\cos\theta$ (N +, S −); प्रस्थान $= L\sin\theta$ (E +, W −)।
- समापन त्रुटि $e = \sqrt{(\sum L)^2 + (\sum D)^2}$; सापेक्ष परिशुद्धता $= e/\text{परिमाप}$।
- **बॉडिच (कम्पास) नियम:** संशोधन ∝ **रेखा लंबाई**; जब कोण व दूरियाँ समान परिशुद्ध हों।
- **ट्रांजिट नियम:** संशोधन ∝ **अक्षांश/प्रस्थान**; जब कोण अधिक परिशुद्ध हों।
- सुप्रतिबंधित त्रिभुज: कोई कोण **30°** से कम या **120°** से अधिक नहीं; समबाहु सर्वोत्तम।
`,
      body: String.raw`
## थियोडोलाइट
**ट्रांजिट** थियोडोलाइट का दूरदर्शी क्षैतिज (ट्रूनियन) अक्ष के परितः 180° घूम सकता है। मुख्य भाग: दूरदर्शी, ऊर्ध्वाधर वृत्त, क्षैतिज वृत्त (क्लैंप व स्पर्शी पेंच वाली ऊपरी व निचली प्लेटें), प्लेट लेवल और समतलन शीर्ष।

**अल्पतमांक** $= \dfrac{\text{मुख्य पैमाने का सबसे छोटा भाग}}{\text{वर्नियर भागों की संख्या}}$, वर्नियर थियोडोलाइट में प्रायः 20″ और डिजिटल में 1″ या बेहतर।

**अस्थायी समायोजन** (हर स्टेशन पर): स्टेशन पर स्थापना, साहुल या प्रकाशीय साहुल से केंद्रण, फुट-पेंचों से समतलन, और **लंबन** हटाने हेतु फ़ोकस (पहले नेत्रिका, फिर अभिदृश्यक)।

**स्थायी समायोजन** अक्षों के सही संबंध बनाए रखते हैं: प्लेट-लेवल अक्ष ⟂ ऊर्ध्वाधर अक्ष; संधान रेखा ⟂ क्षैतिज अक्ष; क्षैतिज अक्ष ⟂ ऊर्ध्वाधर अक्ष।

## कोण मापन
- **पुनरावृत्ति विधि:** कोण वृत्त पर कई बार जोड़ा जाता है; औसत पाठ्यांक व अंशांकन त्रुटियाँ घटाता है।
- **पुनरावर्तन (Reiteration) विधि:** एक स्टेशन से क्रमिक दृष्टियों से कई कोण मापे जाते हैं।
- **फेस लेफ्ट व फेस राइट:** दोनों फेस का औसत संधान, क्षैतिज-अक्ष व ऊर्ध्वाधर-सूचक त्रुटियाँ हटाता है।

## चंक्रमण गणना
$$\text{अक्षांश} = L\cos\theta, \qquad \text{प्रस्थान} = L\sin\theta$$

समानीत दिक्मान $\theta$ से: उत्तरी अक्षांश व पूर्वी प्रस्थान धनात्मक। बंद चंक्रमण में $\sum L$ व $\sum D$ दोनों शून्य होने चाहिए; शेषफल **समापन त्रुटि** देता है:

$$e = \sqrt{\left(\sum L\right)^2 + \left(\sum D\right)^2}, \qquad \tan\delta = \frac{\sum D}{\sum L}$$

## चंक्रमण संतुलन
- **बॉडिच नियम:** किसी रेखा के अक्षांश का संशोधन $= -\sum L \times \dfrac{l}{\sum l}$ (प्रस्थान हेतु भी)। जब रैखिक व कोणीय परिशुद्धता समान हो (कम्पास चंक्रमण, अधिकांश थियोडोलाइट चंक्रमण)।
- **ट्रांजिट नियम:** संशोधन $= -\sum L \times \dfrac{|L_{रेखा}|}{\sum |L|}$। जब कोण दूरियों से अधिक परिशुद्धता से मापे गए हों।
- **गेल की चंक्रमण तालिका** पूरी गणना स्तंभों में रखकर स्वतंत्र (कुल) निर्देशांक देती है।

## त्रिभुजन
त्रिभुजों का जाल जिसके कोण परिशुद्धता से मापे जाते हैं और एक या अधिक **आधार रेखाएँ** अत्यंत सटीकता से मापी जाती हैं।
- **सुप्रतिबंधित त्रिभुज:** कोई कोण 30° से कम या 120° से अधिक नहीं; समबाहु त्रिभुज सर्वोत्तम।
- **आकृतियाँ:** त्रिभुज श्रृंखला (तेज़, सबसे कमज़ोर), **ब्रेस्ड चतुर्भुज** (सबसे मज़बूत, अधिकतम जाँच), केंद्रित बहुभुज।
- **उपग्रह स्टेशन:** मुख्य स्टेशन के पास स्थापित उपकरण स्टेशन जब मुख्य पर उपकरण न रखा जा सके; प्रेक्षण मुख्य स्टेशन पर समानीत किए जाते हैं।
- स्टेशन चयन में **परस्पर दृश्यता**, सुप्रतिबंधित आकृति व पहुँच आवश्यक।
`,
      examples: String.raw`
**उदाहरण 1: अक्षांश व प्रस्थान।** रेखा 100 m, WCB 30°:

$$L = 100\cos30° = +86.60\ \text{m}, \qquad D = 100\sin30° = +50.00\ \text{m}$$

**उदाहरण 2: समापन त्रुटि।** 1000 m परिमाप हेतु $\sum L = +0.3$ m व $\sum D = -0.4$ m:

$$e = \sqrt{0.3^2 + 0.4^2} = 0.5\ \text{m}, \qquad \text{परिशुद्धता} = \frac{0.5}{1000} = \frac{1}{2000}$$

**उदाहरण 3: बॉडिच संशोधन।** उसी चंक्रमण की 200 m रेखा हेतु: अक्षांश संशोधन $= -0.3 \times 200/1000 = -0.06$ m; प्रस्थान संशोधन $= +0.4 \times 200/1000 = +0.08$ m।
`,
      applications: String.raw`
- सड़कों, रेलवे, नहरों व टाउनशिप हेतु नियंत्रण सर्वेक्षण।
- भवन ग्रिड व पुल के पीयर सटीकता से अंकित करना।
- राष्ट्रीय मानचित्रण त्रिभुजन और आज GNSS से होता है।
`,
      mistakes: String.raw`
- चिह्न नियमों सहित सीधे WCB लेना; या तो चतुर्थांश चिह्नों सहित समानीत दिक्मान, या पूरे cos व sin के साथ WCB एकरूपता से लें।
- त्रुटि उल्टी दिशा में बाँटना; संशोधन का चिह्न असमापन के **विपरीत** होता है।
- कोण बहुत अधिक परिशुद्ध होने पर बॉडिच चुनना; ट्रांजिट नियम लें।
`,
      tips: String.raw`
- बॉडिच → **लंबाई**; ट्रांजिट → **अक्षांश/प्रस्थान**।
- समापन-त्रुटि प्रश्नों में प्रायः 3-4-5 त्रिभुज (0.3, 0.4 → 0.5) आता है।
`,
      recap: String.raw`स्थापना, केंद्रण, समतलन करें व लंबन हटाएँ; दोनों फेस पर कोण मापें (परिशुद्धता हेतु पुनरावृत्ति)। अक्षांश $L\cos\theta$, प्रस्थान $L\sin\theta$; समापन त्रुटि $\sqrt{\sum L^2 + \sum D^2}$, बॉडिच (∝ लंबाई) या ट्रांजिट (∝ अक्षांश/प्रस्थान) से बाँटें। त्रिभुजन में सुप्रतिबंधित त्रिभुज (30°–120°) चाहिए।`,
      checklist: ["मैं वर्नियर का अल्पतमांक निकाल सकता हूँ", "मुझे अस्थायी समायोजन क्रम से याद हैं", "मैं अक्षांश, प्रस्थान व समापन त्रुटि निकाल सकता हूँ", "मैं बॉडिच व ट्रांजिट नियम लगा सकता हूँ", "मुझे सुप्रतिबंधित त्रिभुज की शर्त पता है"],
    },
  },
  {
    topic: "sur-tacheometry-curves",
    slug: "tacheometry-simple-curves",
    difficulty: "intermediate",
    minutes: 35,
    title: "Tacheometric Surveying & Simple Curves",
    summary: "Stadia tacheometry with horizontal and inclined sights, the anallactic lens, and the elements of a simple circular curve: radius from degree, tangent length, curve length, long chord, external distance and mid-ordinate.",
    intro: String.raw`**Tacheometry** gets horizontal distance and elevation from a single telescope reading, which is fast for contouring rough ground. **Curves** connect straight alignments of roads and railways; their elements are standard formulas that SSC asks directly.`,
    objectives: ["Compute distance and elevation by the stadia method", "Know the multiplying and additive constants", "Compute the elements of a simple circular curve", "Relate degree of curve and radius"],
    prerequisites: ["Trigonometry", "Levelling"],
    shortNotes: String.raw`
- Stadia (horizontal sight): $D = \dfrac{f}{i}s + (f + d) = ks + C$; usually **k = 100**, **C ≈ 0** (anallactic lens or internal focusing).
- Inclined sight: $D = ks\cos^2\theta + C\cos\theta$; $V = ks\dfrac{\sin2\theta}{2} + C\sin\theta$.
- Degree of curve: $R = \dfrac{1719}{D°}$ (30 m arc); $R = \dfrac{1146}{D°}$ (20 m arc).
- Tangent length $T = R\tan\dfrac{\Delta}{2}$; curve length $l = \dfrac{\pi R\Delta}{180}$; long chord $= 2R\sin\dfrac{\Delta}{2}$.
- External distance $E = R\left(\sec\dfrac\Delta2 - 1\right)$; mid-ordinate $M = R\left(1 - \cos\dfrac\Delta2\right)$.
- Rankine's deflection angle (minutes) $= 1718.9\,c/R$.
- Transition curve length $L = v^3/(CR)$; shift $S = L^2/24R$.
`,
    body: String.raw`
## Stadia tacheometry
A telescope with two extra horizontal hairs (stadia hairs) reads a staff intercept $s$. For a horizontal sight:

$$D = \frac{f}{i}\,s + (f + d) = k\,s + C$$

- $k = f/i$ is the **multiplying constant**, made 100 by design.
- $C = f + d$ is the **additive constant**; an **anallactic lens** (external focusing) or an internal-focusing telescope makes it practically zero.

**Inclined sight** at angle $\theta$:

$$D = k s\cos^2\theta + C\cos\theta, \qquad V = k s\frac{\sin 2\theta}{2} + C\sin\theta$$

RL of the staff point = RL of instrument axis $\pm V$ − middle-hair reading.

**Tangential method:** two vertical angles to two vanes on the staff a known distance apart, used when stadia hairs aren't available.

## Simple circular curves
**Degree of curve** $D°$ is the angle subtended at the centre by a 30 m (or 20 m) arc:

$$R = \frac{1719}{D°}\ (30\ \text{m arc}), \qquad R = \frac{1146}{D°}\ (20\ \text{m arc})$$

**Elements** (deflection angle $\Delta$ between the tangents):
| Element | Formula |
|---|---|
| Tangent length | $T = R\tan(\Delta/2)$ |
| Length of curve | $l = \pi R\Delta/180$ |
| Long chord | $2R\sin(\Delta/2)$ |
| External distance (apex to curve) | $R[\sec(\Delta/2) - 1]$ |
| Mid-ordinate (versed sine) | $R[1 - \cos(\Delta/2)]$ |

**Chainages:** chainage of T1 = chainage of the intersection point − T; chainage of T2 = T1 + $l$.

**Setting out:** by offsets from the long chord or tangents (short curves), or by **Rankine's method** of tangential (deflection) angles, $\delta = 1718.9\,c/R$ minutes for chord $c$ (theodolite and tape).

## Transition curves (basics)
Introduce curvature and superelevation gradually. Length $L = v^3/(CR)$ with $C$ the rate of change of radial acceleration; the circular curve is shifted inward by $S = L^2/24R$. Ideal shape: a **clothoid (spiral)**; in practice a cubic parabola; lemniscates for city roads.
`,
    examples: String.raw`
**Example 1: horizontal stadia.** Intercept 1.5 m, $k$ = 100, $C$ = 0: $D = 150$ m.

**Example 2: inclined stadia.** Same intercept at an elevation of 10°:

$$D = 100 \times 1.5 \times \cos^2 10° = 150 \times 0.9698 = 145.5\ \text{m}, \qquad V = 150 \times \frac{\sin 20°}{2} = 25.65\ \text{m}$$

**Example 3: curve elements.** $R$ = 300 m, $\Delta$ = 60°:

$$T = 300\tan30° = 173.2\ \text{m},\quad l = \frac{\pi \times 300 \times 60}{180} = 314.2\ \text{m},\quad \text{long chord} = 2 \times 300\sin30° = 300\ \text{m}$$

$$E = 300(\sec30° - 1) = 46.4\ \text{m}, \qquad M = 300(1 - \cos30°) = 40.2\ \text{m}$$
`,
    applications: String.raw`
- Contouring hilly sites and route surveys (tacheometry).
- Setting out highway and railway curves; transition curves on fast roads and railways.
`,
    mistakes: String.raw`
- Using $\cos\theta$ instead of $\cos^2\theta$ in the inclined-distance formula.
- Using 1719 for a 20 m arc. That's 1146.
- Confusing external distance with mid-ordinate.
`,
    tips: String.raw`
- $k$ = 100 and $C$ = 0 unless told otherwise.
- For $\Delta = 60°$: $T = R/\sqrt3$, long chord $= R$. Handy checks.
`,
    recap: String.raw`Stadia: $D = ks + C$ (horizontal) or $ks\cos^2\theta + C\cos\theta$ (inclined), with $k = 100$, $C ≈ 0$. Curves: $R = 1719/D°$ (30 m arc), $T = R\tan(\Delta/2)$, $l = \pi R\Delta/180$, long chord $2R\sin(\Delta/2)$; Rankine deflection angles for setting out.`,
    checklist: ["I can compute D and V from stadia readings", "I know k = 100 and the role of the anallactic lens", "I can compute R from the degree of curve", "I can compute T, l, long chord, E and M", "I know Rankine's deflection angle method"],
    hi: {
      title: "टैकियोमीट्रिक सर्वेक्षण एवं सरल वक्र",
      summary: "क्षैतिज व झुकी दृष्टि सहित स्टेडिया टैकियोमीट्री, एनैलैक्टिक लेंस, तथा सरल वृत्तीय वक्र के अवयव: कोटि से त्रिज्या, स्पर्श लंबाई, वक्र लंबाई, दीर्घ जीवा, बाह्य दूरी व मध्य-कोटि।",
      intro: String.raw`**टैकियोमीट्री** एक ही दूरदर्शी पाठ्यांक से क्षैतिज दूरी व ऊँचाई देती है, जो ऊबड़-खाबड़ भूमि की समोच्च रेखाओं हेतु तेज़ है। **वक्र** सड़कों व रेलवे के सीधे संरेखणों को जोड़ते हैं; उनके अवयव मानक सूत्र हैं जिन्हें SSC सीधे पूछता है।`,
      objectives: ["स्टेडिया विधि से दूरी व ऊँचाई निकालना", "गुणक व योगात्मक नियतांक जानना", "सरल वृत्तीय वक्र के अवयव निकालना", "वक्र की कोटि व त्रिज्या का संबंध"],
      prerequisites: ["त्रिकोणमिति", "तलेक्षण"],
      shortNotes: String.raw`
- स्टेडिया (क्षैतिज दृष्टि): $D = \dfrac{f}{i}s + (f + d) = ks + C$; सामान्यतः **k = 100**, **C ≈ 0** (एनैलैक्टिक लेंस या आंतरिक फ़ोकसन)।
- झुकी दृष्टि: $D = ks\cos^2\theta + C\cos\theta$; $V = ks\dfrac{\sin2\theta}{2} + C\sin\theta$।
- वक्र की कोटि: $R = \dfrac{1719}{D°}$ (30 m चाप); $R = \dfrac{1146}{D°}$ (20 m चाप)।
- स्पर्श लंबाई $T = R\tan\dfrac{\Delta}{2}$; वक्र लंबाई $l = \dfrac{\pi R\Delta}{180}$; दीर्घ जीवा $= 2R\sin\dfrac{\Delta}{2}$।
- बाह्य दूरी $E = R\left(\sec\dfrac\Delta2 - 1\right)$; मध्य-कोटि $M = R\left(1 - \cos\dfrac\Delta2\right)$।
- रैंकिन विक्षेप कोण (मिनट) $= 1718.9\,c/R$।
- संक्रमण वक्र लंबाई $L = v^3/(CR)$; विस्थापन $S = L^2/24R$।
`,
      body: String.raw`
## स्टेडिया टैकियोमीट्री
दो अतिरिक्त क्षैतिज तारों (स्टेडिया तार) वाला दूरदर्शी स्टाफ अंतःखंड $s$ पढ़ता है। क्षैतिज दृष्टि हेतु:

$$D = \frac{f}{i}\,s + (f + d) = k\,s + C$$

- $k = f/i$ **गुणक नियतांक** है, जिसे अभिकल्पन से 100 बनाया जाता है।
- $C = f + d$ **योगात्मक नियतांक** है; **एनैलैक्टिक लेंस** (बाह्य फ़ोकसन) या आंतरिक-फ़ोकसन दूरदर्शी इसे व्यावहारिक रूप से शून्य कर देता है।

कोण $\theta$ पर **झुकी दृष्टि**:

$$D = k s\cos^2\theta + C\cos\theta, \qquad V = k s\frac{\sin 2\theta}{2} + C\sin\theta$$

स्टाफ बिंदु का RL = उपकरण अक्ष का RL $\pm V$ − मध्य-तार पाठ्यांक।

**स्पर्शरेखीय विधि:** ज्ञात दूरी पर स्टाफ के दो वेनों तक दो ऊर्ध्वाधर कोण; जब स्टेडिया तार उपलब्ध न हों।

## सरल वृत्तीय वक्र
**वक्र की कोटि** $D°$ वह कोण है जो 30 m (या 20 m) चाप केंद्र पर बनाता है:

$$R = \frac{1719}{D°}\ (30\ \text{m चाप}), \qquad R = \frac{1146}{D°}\ (20\ \text{m चाप})$$

**अवयव** (स्पर्शरेखाओं के बीच विक्षेप कोण $\Delta$):
| अवयव | सूत्र |
|---|---|
| स्पर्श लंबाई | $T = R\tan(\Delta/2)$ |
| वक्र की लंबाई | $l = \pi R\Delta/180$ |
| दीर्घ जीवा | $2R\sin(\Delta/2)$ |
| बाह्य दूरी (शीर्ष से वक्र) | $R[\sec(\Delta/2) - 1]$ |
| मध्य-कोटि (वर्सड साइन) | $R[1 - \cos(\Delta/2)]$ |

**चेनेज:** T1 का चेनेज = प्रतिच्छेद बिंदु का चेनेज − T; T2 का चेनेज = T1 + $l$।

**अंकन:** दीर्घ जीवा या स्पर्शरेखाओं से ऑफसेट द्वारा (छोटे वक्र), या **रैंकिन विधि** के स्पर्शरेखीय (विक्षेप) कोणों से, जीवा $c$ हेतु $\delta = 1718.9\,c/R$ मिनट (थियोडोलाइट व फीता)।

## संक्रमण वक्र (मूल)
वक्रता व बाह्य उत्थान को धीरे-धीरे लाते हैं। लंबाई $L = v^3/(CR)$, जहाँ $C$ अरीय त्वरण परिवर्तन की दर है; वृत्तीय वक्र $S = L^2/24R$ अंदर विस्थापित होता है। आदर्श आकार: **क्लोथॉइड (सर्पिल)**; व्यवहार में घनीय परवलय; नगरीय सड़कों हेतु लेम्निस्केट।
`,
      examples: String.raw`
**उदाहरण 1: क्षैतिज स्टेडिया।** अंतःखंड 1.5 m, $k$ = 100, $C$ = 0: $D = 150$ m।

**उदाहरण 2: झुकी स्टेडिया।** वही अंतःखंड, उन्नयन 10°:

$$D = 100 \times 1.5 \times \cos^2 10° = 150 \times 0.9698 = 145.5\ \text{m}, \qquad V = 150 \times \frac{\sin 20°}{2} = 25.65\ \text{m}$$

**उदाहरण 3: वक्र के अवयव।** $R$ = 300 m, $\Delta$ = 60°:

$$T = 300\tan30° = 173.2\ \text{m},\quad l = \frac{\pi \times 300 \times 60}{180} = 314.2\ \text{m},\quad \text{दीर्घ जीवा} = 2 \times 300\sin30° = 300\ \text{m}$$

$$E = 300(\sec30° - 1) = 46.4\ \text{m}, \qquad M = 300(1 - \cos30°) = 40.2\ \text{m}$$
`,
      applications: String.raw`
- पहाड़ी स्थलों की समोच्च रेखाएँ व मार्ग सर्वेक्षण (टैकियोमीट्री)।
- राजमार्ग व रेलवे वक्रों का अंकन; तेज़ सड़कों व रेलवे पर संक्रमण वक्र।
`,
      mistakes: String.raw`
- झुकी-दूरी सूत्र में $\cos^2\theta$ के बजाय $\cos\theta$ लेना।
- 20 m चाप हेतु 1719 लेना; वह 1146 है।
- बाह्य दूरी को मध्य-कोटि से भ्रमित करना।
`,
      tips: String.raw`
- अन्यथा न कहा जाए तो $k$ = 100 और $C$ = 0।
- $\Delta = 60°$ हेतु: $T = R/\sqrt3$, दीर्घ जीवा $= R$। उपयोगी जाँच।
`,
      recap: String.raw`स्टेडिया: $D = ks + C$ (क्षैतिज) या $ks\cos^2\theta + C\cos\theta$ (झुकी), $k = 100$, $C ≈ 0$। वक्र: $R = 1719/D°$ (30 m चाप), $T = R\tan(\Delta/2)$, $l = \pi R\Delta/180$, दीर्घ जीवा $2R\sin(\Delta/2)$; अंकन हेतु रैंकिन विक्षेप कोण।`,
      checklist: ["मैं स्टेडिया पाठ्यांक से D व V निकाल सकता हूँ", "मुझे k = 100 व एनैलैक्टिक लेंस की भूमिका पता है", "मैं वक्र की कोटि से R निकाल सकता हूँ", "मैं T, l, दीर्घ जीवा, E व M निकाल सकता हूँ", "मुझे रैंकिन विक्षेप कोण विधि पता है"],
    },
  },
  {
    topic: "sur-modern",
    slug: "total-station-gnss-remote-sensing",
    difficulty: "beginner",
    minutes: 25,
    title: "Total Station, GNSS, Remote Sensing & GIS",
    summary: "EDM principles, what a total station measures and computes, GNSS constellations including India's NavIC, DGPS/RTK accuracy, remote sensing resolutions, GIS data models and photogrammetry basics.",
    intro: String.raw`Modern sites survey with **total stations** and **GNSS receivers**, and planning uses satellite images in a **GIS**. The 2026 syllabus names total station and advanced equipment explicitly; questions are mostly factual.`,
    objectives: ["Explain EDM and total station functions", "Name GNSS systems and the satellites needed for a fix", "Distinguish types of remote-sensing resolution", "Compare raster and vector GIS data; compute photo scale"],
    prerequisites: ["Theodolite and traversing basics"],
    shortNotes: String.raw`
- **EDM** measures distance by electromagnetic waves (microwave, infrared, laser), mostly by **phase comparison**; accuracy is quoted as ±(mm + ppm).
- **Total station = EDM + electronic theodolite + microprocessor + data storage**; it measures angles and slope distance and computes horizontal distance, height difference and coordinates.
- GNSS needs at least **4 satellites** for a 3-D position (3 for 2-D).
- Systems: GPS (USA), GLONASS (Russia), Galileo (EU), BeiDou (China), **NavIC/IRNSS (India, 7 satellites)**.
- **DGPS** gives sub-metre accuracy; **RTK** gives centimetre accuracy.
- Remote-sensing resolution: **spatial, spectral, radiometric, temporal**. Passive sensors use reflected sunlight; active ones (radar/LiDAR) send their own signal.
- GIS data: **raster** (grid cells) and **vector** (points, lines, polygons).
- Vertical photo scale $= \dfrac{f}{H - h}$; overlap: **60% forward, 25–30% side**.
`,
    body: String.raw`
## Electronic distance measurement (EDM)
An EDM sends a modulated electromagnetic wave to a reflector (prism) and compares the phase of the returned signal to compute the distance. Types: **microwave** (long range, all weather), **infrared** and **visible/laser** (most total stations; some measure without a reflector).

## Total station
Combines an EDM, an electronic theodolite, a microprocessor and data storage. It **measures** horizontal and vertical angles and slope distance, and **computes** horizontal distance, vertical difference (and RL), and coordinates instantly. Features: onboard programs for traversing, setting out, area, resection and remote elevation; data transfer to CAD; reflectorless measurement; robotic models.

## GNSS / GPS
A receiver measures ranges to satellites. With **4 satellites** it solves for x, y, z and the receiver clock error.
| System | Owner |
|---|---|
| GPS | USA |
| GLONASS | Russia |
| Galileo | European Union |
| BeiDou | China |
| **NavIC (IRNSS)** | **India**: regional, 7 satellites |

Accuracy: a standalone receiver gives a few metres; **DGPS** (correction from a base station) gives sub-metre; **RTK** gives 1–2 cm in real time.

## Remote sensing
Sensing earth features from aircraft or satellites using electromagnetic energy.
- **Passive** (optical, thermal) vs **active** (radar/SAR, LiDAR).
- **Resolutions:** spatial (pixel size), spectral (number and width of bands), radiometric (bits per pixel), temporal (revisit time).
- Indian programmes: IRS series, Cartosat, Resourcesat, RISAT.

## GIS
Stores, analyses and displays spatial data in **layers**.
- **Raster:** a grid of cells (satellite images, elevation models).
- **Vector:** points, lines and polygons (wells, roads, plots); precise and compact for boundaries.

## Photogrammetry (basics)
Measurements from photographs. For a vertical aerial photo, the scale is

$$S = \frac{f}{H - h}$$

with focal length $f$, flying height $H$ above datum and ground height $h$. Stereo coverage needs **about 60% forward overlap** and **25–30% side overlap**.
`,
    examples: String.raw`
**Example 1: photo scale.** $f$ = 150 mm, flying height 3000 m above datum, ground at 500 m:

$$S = \frac{0.15}{3000 - 500} = \frac{1}{16\,667}$$

**Example 2: GNSS.** How many satellites are needed for a 3-D position fix? **Four**: three for position and one to solve the receiver clock error.
`,
    applications: String.raw`
- Setting out building grids and road alignments with total stations; as-built surveys.
- RTK GNSS for road construction machine control and land records.
- GIS for town planning, utility mapping and watershed management.
`,
    mistakes: String.raw`
- Saying a total station measures horizontal distance directly. It measures **slope distance** and computes horizontal distance.
- Saying 3 satellites are enough for 3-D positioning.
- Confusing spectral resolution (bands) with spatial resolution (pixel size).
`,
    tips: String.raw`
- "**4 for 3-D**" (GNSS); "**60 / 30**" (photo overlaps); "**7 satellites**" (NavIC).
`,
    recap: String.raw`Total stations combine EDM and an electronic theodolite to measure angles and slope distances and compute coordinates. GNSS needs 4 satellites for 3-D; DGPS/RTK improve accuracy; India's NavIC has 7 satellites. Remote sensing has spatial, spectral, radiometric and temporal resolutions; GIS uses raster and vector data; photo scale = $f/(H - h)$.`,
    checklist: ["I can explain EDM and what a total station computes", "I can name the GNSS systems including NavIC", "I know the number of satellites for a fix", "I can list the four remote-sensing resolutions", "I can compute the scale of a vertical photograph"],
    hi: {
      title: "टोटल स्टेशन, GNSS, सुदूर संवेदन एवं GIS",
      summary: "EDM के सिद्धांत, टोटल स्टेशन क्या मापता व गणना करता है, भारत के NavIC सहित GNSS प्रणालियाँ, DGPS/RTK यथार्थता, सुदूर संवेदन विभेदन, GIS डेटा मॉडल और फोटोग्रामिति की मूल बातें।",
      intro: String.raw`आधुनिक स्थलों पर सर्वेक्षण **टोटल स्टेशन** और **GNSS रिसीवर** से होता है, और योजना **GIS** में उपग्रह चित्रों से बनती है। 2026 का पाठ्यक्रम टोटल स्टेशन व उन्नत उपकरणों को स्पष्ट रूप से नामित करता है; प्रश्न मुख्यतः तथ्यात्मक होते हैं।`,
      objectives: ["EDM व टोटल स्टेशन के कार्य समझाना", "GNSS प्रणालियाँ व स्थिति निर्धारण हेतु आवश्यक उपग्रह बताना", "सुदूर संवेदन विभेदन के प्रकारों में अंतर", "रास्टर व वेक्टर GIS डेटा की तुलना; फोटो पैमाना निकालना"],
      prerequisites: ["थियोडोलाइट व चंक्रमण की मूल बातें"],
      shortNotes: String.raw`
- **EDM** विद्युत-चुंबकीय तरंगों (माइक्रोवेव, अवरक्त, लेज़र) से, अधिकांशतः **कला तुलना** द्वारा दूरी मापता है; यथार्थता ±(mm + ppm) में बताई जाती है।
- **टोटल स्टेशन = EDM + इलेक्ट्रॉनिक थियोडोलाइट + माइक्रोप्रोसेसर + डेटा भंडारण**; यह कोण व ढलान दूरी मापता है और क्षैतिज दूरी, ऊँचाई अंतर व निर्देशांक गणना करता है।
- 3-D स्थिति हेतु GNSS को कम से कम **4 उपग्रह** चाहिए (2-D हेतु 3)।
- प्रणालियाँ: GPS (अमेरिका), GLONASS (रूस), Galileo (यूरोपीय संघ), BeiDou (चीन), **NavIC/IRNSS (भारत, 7 उपग्रह)**।
- **DGPS** उप-मीटर यथार्थता देता है; **RTK** सेंटीमीटर यथार्थता।
- सुदूर संवेदन विभेदन: **स्थानिक, स्पेक्ट्रमी, रेडियोमितीय, कालिक**। निष्क्रिय सेंसर परावर्तित सूर्यप्रकाश लेते हैं; सक्रिय (रडार/LiDAR) अपना संकेत भेजते हैं।
- GIS डेटा: **रास्टर** (ग्रिड कोष्ठ) व **वेक्टर** (बिंदु, रेखाएँ, बहुभुज)।
- ऊर्ध्वाधर फोटो पैमाना $= \dfrac{f}{H - h}$; अतिव्याप्ति: **60% अग्र, 25–30% पार्श्व**।
`,
      body: String.raw`
## इलेक्ट्रॉनिक दूरी मापन (EDM)
EDM परावर्तक (प्रिज़्म) तक मॉड्युलित विद्युत-चुंबकीय तरंग भेजता है और लौटे संकेत की कला की तुलना कर दूरी गणना करता है। प्रकार: **माइक्रोवेव** (लंबी दूरी, सभी मौसम), **अवरक्त** व **दृश्य/लेज़र** (अधिकांश टोटल स्टेशन; कुछ बिना परावर्तक के मापते हैं)।

## टोटल स्टेशन
EDM, इलेक्ट्रॉनिक थियोडोलाइट, माइक्रोप्रोसेसर और डेटा भंडारण का संयोजन। यह क्षैतिज व ऊर्ध्वाधर कोण तथा ढलान दूरी **मापता** है, और क्षैतिज दूरी, ऊर्ध्वाधर अंतर (व RL) तथा निर्देशांक तुरंत **गणना** करता है। विशेषताएँ: चंक्रमण, अंकन, क्षेत्रफल, पृष्ठ-प्रतिच्छेदन व दूरस्थ ऊँचाई हेतु अंतर्निहित प्रोग्राम; CAD में डेटा स्थानांतरण; परावर्तक-रहित मापन; रोबोटिक मॉडल।

## GNSS / GPS
रिसीवर उपग्रहों तक की दूरियाँ मापता है। **4 उपग्रहों** से वह x, y, z और रिसीवर घड़ी त्रुटि हल करता है।
| प्रणाली | स्वामी |
|---|---|
| GPS | अमेरिका |
| GLONASS | रूस |
| Galileo | यूरोपीय संघ |
| BeiDou | चीन |
| **NavIC (IRNSS)** | **भारत**: क्षेत्रीय, 7 उपग्रह |

यथार्थता: स्वतंत्र रिसीवर कुछ मीटर; **DGPS** (आधार स्टेशन से संशोधन) उप-मीटर; **RTK** वास्तविक समय में 1–2 cm।

## सुदूर संवेदन
विमान या उपग्रह से विद्युत-चुंबकीय ऊर्जा द्वारा पृथ्वी की विशेषताओं का संवेदन।
- **निष्क्रिय** (प्रकाशीय, तापीय) बनाम **सक्रिय** (रडार/SAR, LiDAR)।
- **विभेदन:** स्थानिक (पिक्सेल आकार), स्पेक्ट्रमी (बैंडों की संख्या व चौड़ाई), रेडियोमितीय (प्रति पिक्सेल बिट), कालिक (पुनरागमन समय)।
- भारतीय कार्यक्रम: IRS श्रृंखला, कार्टोसैट, रिसोर्ससैट, RISAT।

## GIS
स्थानिक डेटा को **परतों** में संग्रहीत, विश्लेषित व प्रदर्शित करता है।
- **रास्टर:** कोष्ठों का ग्रिड (उपग्रह चित्र, ऊँचाई मॉडल)।
- **वेक्टर:** बिंदु, रेखाएँ व बहुभुज (कुएँ, सड़कें, भूखंड); सीमाओं हेतु सटीक व संक्षिप्त।

## फोटोग्रामिति (मूल)
फोटोग्राफ से माप। ऊर्ध्वाधर हवाई फोटो का पैमाना

$$S = \frac{f}{H - h}$$

जहाँ $f$ फोकस दूरी, $H$ डेटम से उड़ान ऊँचाई और $h$ भूमि की ऊँचाई है। त्रिविम आवरण हेतु **लगभग 60% अग्र अतिव्याप्ति** व **25–30% पार्श्व अतिव्याप्ति** चाहिए।
`,
      examples: String.raw`
**उदाहरण 1: फोटो पैमाना।** $f$ = 150 mm, डेटम से उड़ान ऊँचाई 3000 m, भूमि 500 m पर:

$$S = \frac{0.15}{3000 - 500} = \frac{1}{16\,667}$$

**उदाहरण 2: GNSS।** 3-D स्थिति निर्धारण हेतु कितने उपग्रह चाहिए? **चार**: तीन स्थिति हेतु और एक रिसीवर घड़ी त्रुटि हल करने हेतु।
`,
      applications: String.raw`
- टोटल स्टेशन से भवन ग्रिड व सड़क संरेखण अंकित करना; यथा-निर्मित सर्वेक्षण।
- सड़क निर्माण मशीन नियंत्रण व भू-अभिलेखों हेतु RTK GNSS।
- नगर नियोजन, उपयोगिता मानचित्रण व जलग्रहण प्रबंधन हेतु GIS।
`,
      mistakes: String.raw`
- यह कहना कि टोटल स्टेशन सीधे क्षैतिज दूरी मापता है; वह **ढलान दूरी** मापकर क्षैतिज दूरी गणना करता है।
- यह कहना कि 3-D स्थिति हेतु 3 उपग्रह पर्याप्त हैं।
- स्पेक्ट्रमी विभेदन (बैंड) को स्थानिक विभेदन (पिक्सेल आकार) से भ्रमित करना।
`,
      tips: String.raw`
- "**3-D हेतु 4**" (GNSS); "**60 / 30**" (फोटो अतिव्याप्ति); "**7 उपग्रह**" (NavIC)।
`,
      recap: String.raw`टोटल स्टेशन EDM व इलेक्ट्रॉनिक थियोडोलाइट को जोड़कर कोण व ढलान दूरी मापता और निर्देशांक गणना करता है। GNSS को 3-D हेतु 4 उपग्रह चाहिए; DGPS/RTK यथार्थता बढ़ाते हैं; भारत के NavIC में 7 उपग्रह हैं। सुदूर संवेदन में स्थानिक, स्पेक्ट्रमी, रेडियोमितीय व कालिक विभेदन; GIS में रास्टर व वेक्टर डेटा; फोटो पैमाना = $f/(H - h)$।`,
      checklist: ["मैं EDM व टोटल स्टेशन की गणनाएँ समझा सकता हूँ", "मैं NavIC सहित GNSS प्रणालियाँ बता सकता हूँ", "मुझे स्थिति निर्धारण हेतु उपग्रहों की संख्या पता है", "मैं सुदूर संवेदन के चार विभेदन बता सकता हूँ", "मैं ऊर्ध्वाधर फोटो का पैमाना निकाल सकता हूँ"],
    },
  },
];
