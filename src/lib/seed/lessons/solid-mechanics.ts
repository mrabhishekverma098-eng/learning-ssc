import type { SeedLesson } from "../types.ts";

// Sprint 1 · Solid Mechanics: original bilingual lessons. Numbers in every example were worked by hand.

export const solidMechanicsLessons: SeedLesson[] = [
  // ───────────────────────── Simple bending theory ─────────────────────────
  {
    topic: "som-bending-shear",
    slug: "simple-bending-flexural-shear-stress",
    difficulty: "intermediate",
    minutes: 40,
    title: "Simple Bending Theory: Flexural & Shear Stresses",
    summary: "The flexure formula M/I = σ/y = E/R, section modulus of common shapes, and how shear stress is distributed across rectangular, circular and I-sections.",
    intro: String.raw`When a beam carries load, the bending moment at a section creates **compression on one side and tension on the other**. The *theory of simple bending* tells us how large these stresses are, and the shear-stress formula tells us how the shear force is shared across the depth. Together they are the basis of every beam design question in SSC JE.`,
    objectives: ["Derive and apply M/I = σ/y = E/R", "Compute section modulus Z for standard sections", "Find maximum bending and shear stress in a beam", "Compare the bending strength of different sections"],
    prerequisites: ["SFD and BMD of determinate beams", "Moment of inertia and the parallel axis theorem"],
    shortNotes: String.raw`
- Flexure formula: $\dfrac{M}{I} = \dfrac{\sigma}{y} = \dfrac{E}{R}$. Bending stress is **zero at the neutral axis** and **maximum at the extreme fibre**.
- Section modulus $Z = I/y_{max}$, so $\sigma_{max} = M/Z$.
- Rectangle $Z = bd^2/6$; solid circle $Z = \pi d^3/32$; hollow circle $Z = \pi(D^4 - d^4)/(32D)$.
- Shear stress: $\tau = \dfrac{V A\bar{y}}{I b}$.
- $\tau_{max}/\tau_{avg}$ = **1.5** (rectangle), **4/3** (circle), **1.5** (triangle, at mid-height).
- In an I-section the **web carries most of the shear**; the flanges carry most of the bending moment.
- Doubling the depth of a rectangular beam makes it **4×** stronger in bending; doubling the width only **2×**.
`,
    body: String.raw`
## Assumptions of simple bending
1. The beam is initially straight and every layer is free to expand or contract.
2. The material is homogeneous, isotropic and obeys Hooke's law, with the same $E$ in tension and compression.
3. **Plane sections remain plane** after bending.
4. The radius of curvature is large compared with the depth of the beam.
5. The beam is in *pure bending* (no shear on the section), and stresses stay within the elastic limit.

## Deriving the flexure formula
A layer at distance $y$ from the neutral axis is strained by $\varepsilon = y/R$, so its stress is

$$\sigma = E\varepsilon = \frac{E}{R}\,y$$

**Neutral axis.** For pure bending the net axial force is zero: $\int \sigma\,dA = \frac{E}{R}\int y\,dA = 0$. So the neutral axis passes through the **centroid** of the section.

**Moment of resistance.** $M = \int \sigma y\,dA = \frac{E}{R}\int y^2 dA = \frac{E I}{R}$. Combining:

$$\frac{M}{I} = \frac{\sigma}{y} = \frac{E}{R}$$

## Section modulus
$$Z = \frac{I}{y_{max}}, \qquad \sigma_{max} = \frac{M}{Z}$$

| Section | $I$ about NA | $Z$ |
|---|---|---|
| Rectangle $b \times d$ | $bd^3/12$ | $bd^2/6$ |
| Solid circle | $\pi d^4/64$ | $\pi d^3/32$ |
| Hollow circle | $\pi(D^4-d^4)/64$ | $\pi(D^4-d^4)/(32D)$ |
| Square on its diagonal (side $a$) | $a^4/12$ | $\sqrt2\,a^3/12$ |

A larger $Z$ means a stronger beam for the same allowable stress. That is why I-sections, which put material far from the neutral axis, are so efficient.

## Shear stress in beams
Where shear force exists, the horizontal shear stress at a level $y$ above the neutral axis is

$$\tau = \frac{V\,A\bar{y}}{I\,b}$$

where $A\bar{y}$ is the first moment of the area *above* that level about the NA, and $b$ is the width at that level.

| Section | Shape of distribution | $\tau_{max}$ |
|---|---|---|
| Rectangle | Parabolic, max at NA | $1.5\,\tau_{avg}$ |
| Circle | Parabolic, max at NA | $\tfrac{4}{3}\,\tau_{avg}$ |
| Triangle | Parabolic, max at mid-height | $1.5\,\tau_{avg}$ (at NA: $\tfrac43\tau_{avg}$) |
| I-section | Jump at the flange–web junction | most of $V$ is in the web |

## Composite (flitched) beams
Timber and steel plates bolted together bend with a common curvature. Convert one material into the other with the modular ratio $m = E_s/E_t$ (transformed section), then use the flexure formula.
`,
    examples: String.raw`
**Example 1: bending stress.** A rectangular beam 200 mm wide and 300 mm deep carries a maximum moment of 30 kN·m.

$$Z = \frac{bd^2}{6} = \frac{200 \times 300^2}{6} = 3\times10^{6}\ \text{mm}^3, \qquad \sigma_{max} = \frac{30\times10^{6}}{3\times10^{6}} = 10\ \text{N/mm}^2$$

**Example 2: shear stress.** The same beam carries a shear force of 60 kN.

$$\tau_{avg} = \frac{60\,000}{200 \times 300} = 1.0\ \text{N/mm}^2, \qquad \tau_{max} = 1.5 \times 1.0 = 1.5\ \text{N/mm}^2$$

**Example 3: circular section.** A solid circular bar of 100 mm diameter carries M = 1 kN·m.

$$Z = \frac{\pi \times 100^3}{32} = 98\,175\ \text{mm}^3, \qquad \sigma_{max} = \frac{1\times10^{6}}{98\,175} = 10.19\ \text{N/mm}^2$$

**Example 4: comparing sections.** A beam of section $b \times d$ is replaced by one of section $b \times 2d$. Bending strength $\propto bd^2$, so it becomes **4 times** stronger. A beam $2b \times d$ is only **2 times** stronger.
`,
    applications: String.raw`
- **Rolled steel I-beams and RCC T-beams** put material in the flanges, far from the neutral axis, to maximise $Z$.
- **Timber floor joists** are laid with the long side vertical, because strength grows with $d^2$.
- **Service holes and pipes** are passed through beams near the neutral axis, where bending stress is smallest.
`,
    mistakes: String.raw`
- Dividing by $I$ instead of $Z$ (or forgetting $y$) when finding the maximum stress.
- Taking $\tau_{max} = 1.5\,\tau_{avg}$ for a **circle**: it is $4/3$.
- Placing the neutral axis at mid-depth for an unsymmetrical section. It always passes through the **centroid**.
- Mixing units: use N and mm together to get N/mm² (MPa).
`,
    tips: String.raw`
- Ratio questions ("strength of section A ÷ section B") are really $Z_A/Z_B$ questions.
- For the **same cross-sectional area**, a square beam is stronger than a circular one in bending ($Z_{square}/Z_{circle} \approx 1.18$).
- A square beam placed **with its diagonal vertical** is weaker than one placed with a side horizontal.
`,
    recap: String.raw`Bending stress varies linearly from zero at the neutral axis (through the centroid) to a maximum $M/Z$ at the extreme fibre. Shear stress follows $VA\bar{y}/Ib$ and peaks at the neutral axis for rectangles (1.5×) and circles (4/3×).`,
    checklist: ["I can state the six assumptions of simple bending", "I can write Z for rectangle, circle and hollow circle", "I can find σmax = M/Z for a given beam", "I know τmax/τavg for rectangle, circle and triangle", "I can compare two sections using Z"],
    hi: {
      title: "सरल बंकन सिद्धांत: बंकन एवं अपरूपण प्रतिबल",
      summary: "बंकन सूत्र M/I = σ/y = E/R, सामान्य काटों का काट मापांक, तथा आयताकार, वृत्ताकार और I-काट में अपरूपण प्रतिबल का वितरण।",
      intro: String.raw`जब धरन पर भार आता है तो किसी काट पर बंकन आघूर्ण **एक ओर संपीडन और दूसरी ओर तनाव** उत्पन्न करता है। *सरल बंकन का सिद्धांत* बताता है कि ये प्रतिबल कितने बड़े हैं, और अपरूपण प्रतिबल सूत्र बताता है कि अपरूपण बल गहराई में कैसे बँटता है। SSC JE में धरन अभिकल्पन के लगभग हर प्रश्न का आधार यही दोनों हैं।`,
      objectives: ["M/I = σ/y = E/R की व्युत्पत्ति व प्रयोग करना", "मानक काटों का काट मापांक Z ज्ञात करना", "धरन में अधिकतम बंकन व अपरूपण प्रतिबल ज्ञात करना", "विभिन्न काटों के बंकन सामर्थ्य की तुलना करना"],
      prerequisites: ["निर्धार्य धरनों के SFD व BMD", "जड़त्व आघूर्ण एवं समांतर अक्ष प्रमेय"],
      shortNotes: String.raw`
- बंकन सूत्र: $\dfrac{M}{I} = \dfrac{\sigma}{y} = \dfrac{E}{R}$। बंकन प्रतिबल **उदासीन अक्ष पर शून्य** और **चरम तंतु पर अधिकतम** होता है।
- काट मापांक $Z = I/y_{max}$, अतः $\sigma_{max} = M/Z$।
- आयत $Z = bd^2/6$; ठोस वृत्त $Z = \pi d^3/32$; खोखला वृत्त $Z = \pi(D^4 - d^4)/(32D)$।
- अपरूपण प्रतिबल: $\tau = \dfrac{V A\bar{y}}{I b}$।
- $\tau_{max}/\tau_{avg}$ = **1.5** (आयत), **4/3** (वृत्त), **1.5** (त्रिभुज, मध्य-ऊँचाई पर)।
- I-काट में **अधिकांश अपरूपण वेब (Web)** लेता है; अधिकांश बंकन आघूर्ण फ्लैंज लेते हैं।
- आयताकार धरन की गहराई दुगुनी करने पर बंकन सामर्थ्य **4 गुना**; चौड़ाई दुगुनी करने पर केवल **2 गुना**।
`,
      body: String.raw`
## सरल बंकन की मान्यताएँ
1. धरन प्रारंभ में सीधी है और हर परत स्वतंत्र रूप से फैल या सिकुड़ सकती है।
2. पदार्थ समांगी, समदैशिक है और हुक के नियम का पालन करता है; तनाव व संपीडन में $E$ समान है।
3. **समतल काट बंकन के बाद भी समतल रहती है।**
4. वक्रता त्रिज्या धरन की गहराई की तुलना में बहुत बड़ी है।
5. धरन *शुद्ध बंकन* में है (काट पर अपरूपण नहीं) और प्रतिबल प्रत्यास्थ सीमा के भीतर हैं।

## बंकन सूत्र की व्युत्पत्ति
उदासीन अक्ष से $y$ दूरी पर स्थित परत की विकृति $\varepsilon = y/R$ है, अतः उसका प्रतिबल

$$\sigma = E\varepsilon = \frac{E}{R}\,y$$

**उदासीन अक्ष।** शुद्ध बंकन में कुल अक्षीय बल शून्य होता है: $\int \sigma\,dA = \frac{E}{R}\int y\,dA = 0$। अतः उदासीन अक्ष काट के **केन्द्रक** से होकर जाता है।

**प्रतिरोध आघूर्ण।** $M = \int \sigma y\,dA = \frac{E}{R}\int y^2 dA = \frac{E I}{R}$। मिलाने पर:

$$\frac{M}{I} = \frac{\sigma}{y} = \frac{E}{R}$$

## काट मापांक (Section modulus)
$$Z = \frac{I}{y_{max}}, \qquad \sigma_{max} = \frac{M}{Z}$$

| काट | उदासीन अक्ष के परितः $I$ | $Z$ |
|---|---|---|
| आयत $b \times d$ | $bd^3/12$ | $bd^2/6$ |
| ठोस वृत्त | $\pi d^4/64$ | $\pi d^3/32$ |
| खोखला वृत्त | $\pi(D^4-d^4)/64$ | $\pi(D^4-d^4)/(32D)$ |
| विकर्ण पर रखा वर्ग (भुजा $a$) | $a^4/12$ | $\sqrt2\,a^3/12$ |

बड़ा $Z$ अर्थात समान अनुमेय प्रतिबल पर अधिक सामर्थ्य। इसीलिए I-काट, जो पदार्थ को उदासीन अक्ष से दूर रखती है, अत्यंत दक्ष होती है।

## धरनों में अपरूपण प्रतिबल
जहाँ अपरूपण बल हो, वहाँ उदासीन अक्ष से $y$ ऊँचाई पर क्षैतिज अपरूपण प्रतिबल

$$\tau = \frac{V\,A\bar{y}}{I\,b}$$

जहाँ $A\bar{y}$ उस स्तर से *ऊपर* के क्षेत्र का उदासीन अक्ष के परितः प्रथम आघूर्ण है और $b$ उस स्तर पर चौड़ाई है।

| काट | वितरण का आकार | $\tau_{max}$ |
|---|---|---|
| आयत | परवलयिक, उदासीन अक्ष पर अधिकतम | $1.5\,\tau_{avg}$ |
| वृत्त | परवलयिक, उदासीन अक्ष पर अधिकतम | $\tfrac{4}{3}\,\tau_{avg}$ |
| त्रिभुज | परवलयिक, मध्य-ऊँचाई पर अधिकतम | $1.5\,\tau_{avg}$ (उदासीन अक्ष पर $\tfrac43\tau_{avg}$) |
| I-काट | फ्लैंज–वेब जोड़ पर उछाल | $V$ का अधिकांश वेब में |

## संयुक्त (फ्लिच्ड) धरनें
लकड़ी और इस्पात की प्लेटें साथ बोल्ट होकर समान वक्रता से मुड़ती हैं। मॉड्यूलर अनुपात $m = E_s/E_t$ से एक पदार्थ को दूसरे में बदलें (रूपांतरित काट) और फिर बंकन सूत्र लगाएँ।
`,
      examples: String.raw`
**उदाहरण 1: बंकन प्रतिबल।** 200 mm चौड़ी और 300 mm गहरी आयताकार धरन पर अधिकतम आघूर्ण 30 kN·m है।

$$Z = \frac{bd^2}{6} = \frac{200 \times 300^2}{6} = 3\times10^{6}\ \text{mm}^3, \qquad \sigma_{max} = \frac{30\times10^{6}}{3\times10^{6}} = 10\ \text{N/mm}^2$$

**उदाहरण 2: अपरूपण प्रतिबल।** उसी धरन पर अपरूपण बल 60 kN है।

$$\tau_{avg} = \frac{60\,000}{200 \times 300} = 1.0\ \text{N/mm}^2, \qquad \tau_{max} = 1.5 \times 1.0 = 1.5\ \text{N/mm}^2$$

**उदाहरण 3: वृत्ताकार काट।** 100 mm व्यास की ठोस वृत्ताकार छड़ पर M = 1 kN·m है।

$$Z = \frac{\pi \times 100^3}{32} = 98\,175\ \text{mm}^3, \qquad \sigma_{max} = \frac{1\times10^{6}}{98\,175} = 10.19\ \text{N/mm}^2$$

**उदाहरण 4: काटों की तुलना।** $b \times d$ काट की धरन को $b \times 2d$ से बदला गया। बंकन सामर्थ्य $\propto bd^2$, अतः सामर्थ्य **4 गुना** हो जाता है। $2b \times d$ धरन केवल **2 गुना** सामर्थ्यवान होती है।
`,
      applications: String.raw`
- **बेल्लित इस्पात I-धरन और RCC T-धरन** पदार्थ को फ्लैंज में, उदासीन अक्ष से दूर रखती हैं ताकि $Z$ अधिकतम हो।
- **लकड़ी की फर्श कड़ियाँ (Joists)** लंबी भुजा ऊर्ध्वाधर रखकर लगाई जाती हैं, क्योंकि सामर्थ्य $d^2$ के साथ बढ़ता है।
- **सेवा छिद्र और पाइप** धरन में उदासीन अक्ष के पास से निकाले जाते हैं, जहाँ बंकन प्रतिबल न्यूनतम होता है।
`,
      mistakes: String.raw`
- अधिकतम प्रतिबल निकालते समय $Z$ की जगह $I$ से भाग देना (या $y$ भूल जाना)।
- **वृत्त** के लिए $\tau_{max} = 1.5\,\tau_{avg}$ लेना: यह $4/3$ होता है।
- असममित काट में उदासीन अक्ष को मध्य-गहराई पर मान लेना। यह सदा **केन्द्रक** से होकर जाता है।
- इकाइयाँ मिलाना: N/mm² (MPa) पाने के लिए N और mm साथ प्रयोग करें।
`,
      tips: String.raw`
- "काट A का सामर्थ्य ÷ काट B का सामर्थ्य" वाले प्रश्न वास्तव में $Z_A/Z_B$ के प्रश्न हैं।
- **समान अनुप्रस्थ क्षेत्रफल** पर बंकन में वर्गाकार धरन वृत्ताकार से अधिक सामर्थ्यवान है ($Z_{वर्ग}/Z_{वृत्त} \approx 1.18$)।
- **विकर्ण ऊर्ध्वाधर** रखकर लगाई गई वर्गाकार धरन, भुजा क्षैतिज रखकर लगाई गई धरन से कमज़ोर होती है।
`,
      recap: String.raw`बंकन प्रतिबल उदासीन अक्ष (केन्द्रक से होकर) पर शून्य से चरम तंतु पर अधिकतम $M/Z$ तक रैखिक रूप से बदलता है। अपरूपण प्रतिबल $VA\bar{y}/Ib$ से मिलता है और आयत (1.5×) व वृत्त (4/3×) में उदासीन अक्ष पर अधिकतम होता है।`,
      checklist: ["मैं सरल बंकन की छह मान्यताएँ बता सकता हूँ", "मैं आयत, वृत्त व खोखले वृत्त का Z लिख सकता हूँ", "मैं दी गई धरन के लिए σmax = M/Z ज्ञात कर सकता हूँ", "मुझे आयत, वृत्त व त्रिभुज के लिए τmax/τavg याद है", "मैं Z से दो काटों की तुलना कर सकता हूँ"],
    },
  },

  // ───────────────────────── Deflection ─────────────────────────
  {
    topic: "som-deflection",
    slug: "deflection-of-beams-standard-results",
    difficulty: "intermediate",
    minutes: 40,
    title: "Deflection of Beams: Methods & Standard Results",
    summary: "The differential equation EI y″ = M, Macaulay's and moment-area methods, and the table of standard slopes and deflections every SSC JE candidate must know.",
    intro: String.raw`A beam can be strong enough and still be unusable if it sags too much: plaster cracks, floors feel bouncy and doors jam. Deflection checks keep a structure **serviceable**. They are also the starting point of the superposition and slope-deflection methods used for indeterminate structures.`,
    objectives: ["Write and integrate EI d²y/dx² = M with boundary conditions", "Use Macaulay's method and the moment-area theorems", "Recall standard slope and deflection results", "Use superposition and proportionality to answer ratio questions"],
    prerequisites: ["Bending moment equations of beams", "Flexure formula M/I = E/R"],
    shortNotes: String.raw`
- Governing equation: $EI\dfrac{d^2y}{dx^2} = M$; slope $\theta = dy/dx$.
- Cantilever, end load $W$: $\delta = WL^3/3EI$, $\theta = WL^2/2EI$.
- Cantilever, UDL $w$: $\delta = wL^4/8EI$, $\theta = wL^3/6EI$.
- SS beam, central load $W$: $\delta = WL^3/48EI$, end slope $WL^2/16EI$.
- SS beam, UDL $w$: $\delta = 5wL^4/384EI$, end slope $wL^3/24EI$.
- Fixed beam: UDL $wL^4/384EI$; central load $WL^3/192EI$.
- Deflection $\propto L^3$ (point load) or $L^4$ (UDL), and $\propto 1/EI$.
`,
    body: String.raw`
## The elastic curve
From $M/I = E/R$ and, for small slopes, $1/R \approx d^2y/dx^2$:

$$EI\,\frac{d^2y}{dx^2} = M$$

Integrating once gives the **slope**, twice gives the **deflection**. The two constants come from boundary conditions:

| Support | Condition |
|---|---|
| Fixed end | $y = 0$ and $dy/dx = 0$ |
| Simple support / hinge | $y = 0$ |
| Point of symmetry | $dy/dx = 0$ |

## Macaulay's method
For beams with several point loads, write one moment equation for the last segment using brackets $\langle x - a\rangle$, which are ignored when negative. Integrate the brackets as a whole: $\int \langle x-a\rangle dx = \langle x-a\rangle^2/2$. A single pair of constants then covers the whole beam.

## Moment-area theorems (Mohr)
- **Theorem I:** the change in slope between A and B equals the area of the $M/EI$ diagram between them.
- **Theorem II:** the deviation of B from the tangent at A equals the moment of that $M/EI$ area about B.

They are fastest for cantilevers, where the tangent at the fixed end is horizontal.

## Conjugate beam method
Load an imaginary beam with the $M/EI$ diagram. The **shear** in the conjugate beam equals the slope of the real beam, and its **bending moment** equals the deflection. A fixed end becomes free, and a free end becomes fixed; simple supports stay simple.

## Standard results (span $L$, flexural rigidity $EI$)
| Beam and load | Max slope | Max deflection |
|---|---|---|
| Cantilever, point load $W$ at free end | $WL^2/2EI$ | $WL^3/3EI$ |
| Cantilever, UDL $w$ | $wL^3/6EI$ | $wL^4/8EI$ |
| Cantilever, moment $M$ at free end | $ML/EI$ | $ML^2/2EI$ |
| SS, central point load $W$ | $WL^2/16EI$ | $WL^3/48EI$ |
| SS, UDL $w$ | $wL^3/24EI$ | $5wL^4/384EI$ |
| Fixed–fixed, UDL $w$ | — | $wL^4/384EI$ |
| Fixed–fixed, central load $W$ | — | $WL^3/192EI$ |

**Superposition:** for linear elastic beams, deflections from separate loads simply add.
`,
    examples: String.raw`
**Example 1: SS beam with UDL.** Span 4 m, $w$ = 10 kN/m = 10 N/mm, $E$ = 200 GPa, $I = 8\times10^7$ mm⁴.

$$\delta = \frac{5wL^4}{384EI} = \frac{5 \times 10 \times 4000^4}{384 \times 2\times10^5 \times 8\times10^7} = \frac{1.28\times10^{16}}{6.144\times10^{15}} = 2.08\ \text{mm}$$

**Example 2: cantilever with end load.** $L$ = 2 m, $W$ = 10 kN, $EI = 2\times10^{13}$ N·mm².

$$\delta = \frac{WL^3}{3EI} = \frac{10^4 \times (2000)^3}{3 \times 2\times10^{13}} = \frac{8\times10^{13}}{6\times10^{13}} = 1.33\ \text{mm}$$

**Example 3: ratio.** If the span of an SS beam under UDL is doubled, deflection grows by $2^4 = 16$ times. Under a central point load it grows $2^3 = 8$ times.

**Example 4: fixed vs simply supported.** For the same UDL, $\dfrac{\delta_{fixed}}{\delta_{SS}} = \dfrac{wL^4/384}{5wL^4/384} = \dfrac15$.
`,
    applications: String.raw`
- IS 456 limits RCC beam deflection to about **span/250** overall, which is why span/depth ratios (7, 20, 26) exist.
- Steel purlins and floor beams are often governed by deflection rather than strength.
- Precambering long girders offsets their dead-load deflection.
`,
    mistakes: String.raw`
- Using $5wL^4/384EI$ for a cantilever. For a cantilever with UDL it is $wL^4/8EI$.
- Forgetting to convert kN/m into N/mm (they are equal: 1 kN/m = 1 N/mm).
- Applying $y'=0$ at a simple support. Only $y = 0$ applies there.
- Treating Macaulay brackets as ordinary brackets when $x < a$.
`,
    tips: String.raw`
- Memorise the table as **pairs**: cantilever $(3, 8)$ and SS $(48, 5/384)$.
- In ratio questions write only the variable part: $\delta \propto WL^3/EI$ or $\delta \propto wL^4/EI$.
- Doubling the depth of a rectangular beam makes it $2^3 = 8$ times **stiffer** ($I \propto d^3$).
`,
    recap: String.raw`Deflection comes from integrating $EI\,y'' = M$ with the support conditions; Macaulay, moment-area and conjugate-beam methods are shortcuts. Know the standard table and the proportionalities ($L^3$, $L^4$, $1/EI$) for quick answers.`,
    checklist: ["I can state the boundary conditions at fixed, hinged and symmetric points", "I can apply Macaulay's method to a beam with two point loads", "I know both moment-area theorems", "I can recall all seven standard results", "I can solve deflection ratio questions"],
    hi: {
      title: "धरनों का विक्षेप: विधियाँ एवं मानक परिणाम",
      summary: "अवकल समीकरण EI y″ = M, मैकाले व आघूर्ण-क्षेत्र विधियाँ, और मानक ढलान व विक्षेप की तालिका जो हर SSC JE अभ्यर्थी को याद होनी चाहिए।",
      intro: String.raw`कोई धरन पर्याप्त सामर्थ्यवान होकर भी अनुपयोगी हो सकती है यदि वह अधिक झुके: प्लास्टर फटता है, फर्श हिलता है और दरवाज़े अटकते हैं। विक्षेप जाँच संरचना को **सेवा-योग्य** रखती है। अनिर्धार्य संरचनाओं की अध्यारोपण व ढलान-विक्षेप विधियाँ भी इसी से शुरू होती हैं।`,
      objectives: ["सीमा शर्तों सहित EI d²y/dx² = M लिखना व समाकलित करना", "मैकाले विधि व आघूर्ण-क्षेत्र प्रमेयों का प्रयोग", "मानक ढलान व विक्षेप परिणाम याद रखना", "अनुपात प्रश्नों के लिए अध्यारोपण व समानुपात का प्रयोग"],
      prerequisites: ["धरनों के बंकन आघूर्ण समीकरण", "बंकन सूत्र M/I = E/R"],
      shortNotes: String.raw`
- मूल समीकरण: $EI\dfrac{d^2y}{dx^2} = M$; ढलान $\theta = dy/dx$।
- कैंटिलीवर, सिरे पर भार $W$: $\delta = WL^3/3EI$, $\theta = WL^2/2EI$।
- कैंटिलीवर, UDL $w$: $\delta = wL^4/8EI$, $\theta = wL^3/6EI$।
- शुद्धालंबित धरन, मध्य भार $W$: $\delta = WL^3/48EI$, सिरा ढलान $WL^2/16EI$।
- शुद्धालंबित धरन, UDL $w$: $\delta = 5wL^4/384EI$, सिरा ढलान $wL^3/24EI$।
- आबद्ध धरन: UDL $wL^4/384EI$; मध्य भार $WL^3/192EI$।
- विक्षेप $\propto L^3$ (बिंदु भार) या $L^4$ (UDL), तथा $\propto 1/EI$।
`,
      body: String.raw`
## प्रत्यास्थ वक्र
$M/I = E/R$ तथा छोटी ढलानों के लिए $1/R \approx d^2y/dx^2$ से:

$$EI\,\frac{d^2y}{dx^2} = M$$

एक बार समाकलन से **ढलान**, दो बार से **विक्षेप** मिलता है। दोनों नियतांक सीमा शर्तों से आते हैं:

| आधार | शर्त |
|---|---|
| आबद्ध सिरा | $y = 0$ तथा $dy/dx = 0$ |
| सरल आधार / कब्जा | $y = 0$ |
| सममिति बिंदु | $dy/dx = 0$ |

## मैकाले विधि
कई बिंदु भारों वाली धरन के लिए अंतिम खंड का एक ही आघूर्ण समीकरण कोष्ठक $\langle x - a\rangle$ के साथ लिखें, जो ऋणात्मक होने पर छोड़ दिए जाते हैं। कोष्ठकों को पूरा समाकलित करें: $\int \langle x-a\rangle dx = \langle x-a\rangle^2/2$। तब एक ही नियतांक-युग्म पूरी धरन पर लागू होता है।

## आघूर्ण-क्षेत्र प्रमेय (मोर)
- **प्रमेय I:** A और B के बीच ढलान में परिवर्तन = उनके बीच $M/EI$ आरेख का क्षेत्रफल।
- **प्रमेय II:** A पर स्पर्शरेखा से B का विचलन = उस $M/EI$ क्षेत्र का B के परितः आघूर्ण।

कैंटिलीवर में ये सबसे तेज़ हैं, क्योंकि आबद्ध सिरे पर स्पर्शरेखा क्षैतिज होती है।

## संयुग्मी धरन विधि
एक काल्पनिक धरन पर $M/EI$ आरेख का भार रखें। संयुग्मी धरन का **अपरूपण** वास्तविक धरन की ढलान और उसका **बंकन आघूर्ण** विक्षेप के बराबर होता है। आबद्ध सिरा मुक्त बन जाता है, मुक्त सिरा आबद्ध; सरल आधार सरल ही रहते हैं।

## मानक परिणाम (विस्तार $L$, बंकन दृढ़ता $EI$)
| धरन एवं भार | अधिकतम ढलान | अधिकतम विक्षेप |
|---|---|---|
| कैंटिलीवर, मुक्त सिरे पर बिंदु भार $W$ | $WL^2/2EI$ | $WL^3/3EI$ |
| कैंटिलीवर, UDL $w$ | $wL^3/6EI$ | $wL^4/8EI$ |
| कैंटिलीवर, मुक्त सिरे पर आघूर्ण $M$ | $ML/EI$ | $ML^2/2EI$ |
| शुद्धालंबित, मध्य बिंदु भार $W$ | $WL^2/16EI$ | $WL^3/48EI$ |
| शुद्धालंबित, UDL $w$ | $wL^3/24EI$ | $5wL^4/384EI$ |
| दोनों सिरे आबद्ध, UDL $w$ | — | $wL^4/384EI$ |
| दोनों सिरे आबद्ध, मध्य भार $W$ | — | $WL^3/192EI$ |

**अध्यारोपण:** रैखिक प्रत्यास्थ धरनों में अलग-अलग भारों के विक्षेप सीधे जुड़ जाते हैं।
`,
      examples: String.raw`
**उदाहरण 1: UDL वाली शुद्धालंबित धरन।** विस्तार 4 m, $w$ = 10 kN/m = 10 N/mm, $E$ = 200 GPa, $I = 8\times10^7$ mm⁴।

$$\delta = \frac{5wL^4}{384EI} = \frac{5 \times 10 \times 4000^4}{384 \times 2\times10^5 \times 8\times10^7} = \frac{1.28\times10^{16}}{6.144\times10^{15}} = 2.08\ \text{mm}$$

**उदाहरण 2: सिरे पर भार वाली कैंटिलीवर।** $L$ = 2 m, $W$ = 10 kN, $EI = 2\times10^{13}$ N·mm²।

$$\delta = \frac{WL^3}{3EI} = \frac{10^4 \times (2000)^3}{3 \times 2\times10^{13}} = \frac{8\times10^{13}}{6\times10^{13}} = 1.33\ \text{mm}$$

**उदाहरण 3: अनुपात।** UDL वाली शुद्धालंबित धरन का विस्तार दुगुना करने पर विक्षेप $2^4 = 16$ गुना हो जाता है। मध्य बिंदु भार पर यह $2^3 = 8$ गुना होता है।

**उदाहरण 4: आबद्ध बनाम शुद्धालंबित।** समान UDL के लिए $\dfrac{\delta_{आबद्ध}}{\delta_{शुद्धालंबित}} = \dfrac{wL^4/384}{5wL^4/384} = \dfrac15$।
`,
      applications: String.raw`
- IS 456 RCC धरन का कुल विक्षेप लगभग **विस्तार/250** तक सीमित करता है; इसी कारण विस्तार/गहराई अनुपात (7, 20, 26) निर्धारित हैं।
- इस्पात पर्लिन व फर्श धरनें प्रायः सामर्थ्य से नहीं, विक्षेप से नियंत्रित होती हैं।
- लंबे गर्डरों को पहले से ऊपर उठाकर (प्रीकैम्बर) उनके स्व-भार विक्षेप की भरपाई की जाती है।
`,
      mistakes: String.raw`
- कैंटिलीवर के लिए $5wL^4/384EI$ लेना। UDL वाली कैंटिलीवर में यह $wL^4/8EI$ है।
- kN/m को N/mm में बदलना भूलना (दोनों बराबर हैं: 1 kN/m = 1 N/mm)।
- सरल आधार पर $y'=0$ लगाना। वहाँ केवल $y = 0$ लागू होता है।
- $x < a$ होने पर मैकाले कोष्ठक को सामान्य कोष्ठक मानना।
`,
      tips: String.raw`
- तालिका को **जोड़ियों** में याद करें: कैंटिलीवर $(3, 8)$ और शुद्धालंबित $(48, 5/384)$।
- अनुपात प्रश्नों में केवल परिवर्ती भाग लिखें: $\delta \propto WL^3/EI$ या $\delta \propto wL^4/EI$।
- आयताकार धरन की गहराई दुगुनी करने से वह $2^3 = 8$ गुना **अधिक दृढ़** हो जाती है ($I \propto d^3$)।
`,
      recap: String.raw`विक्षेप $EI\,y'' = M$ को आधार शर्तों सहित समाकलित करने से मिलता है; मैकाले, आघूर्ण-क्षेत्र और संयुग्मी धरन विधियाँ इसके छोटे रास्ते हैं। त्वरित उत्तरों के लिए मानक तालिका और समानुपात ($L^3$, $L^4$, $1/EI$) याद रखें।`,
      checklist: ["मैं आबद्ध, कब्जेदार व सममित बिंदुओं की सीमा शर्तें बता सकता हूँ", "मैं दो बिंदु भारों वाली धरन पर मैकाले विधि लगा सकता हूँ", "मुझे दोनों आघूर्ण-क्षेत्र प्रमेय याद हैं", "मुझे सातों मानक परिणाम याद हैं", "मैं विक्षेप अनुपात प्रश्न हल कर सकता हूँ"],
    },
  },

  // ───────────────────────── Torsion ─────────────────────────
  {
    topic: "som-torsion",
    slug: "torsion-of-circular-shafts",
    difficulty: "intermediate",
    minutes: 35,
    title: "Torsion of Circular Shafts",
    summary: "The torsion equation T/J = τ/r = Gθ/L, polar modulus, power transmission, and why a hollow shaft beats a solid one of the same weight.",
    intro: String.raw`Shafts that transmit power, from pumps at a water-treatment plant to the drive of a concrete mixer, are twisted by a torque. Torsion theory gives the **shear stress** produced and the **angle of twist**, the two checks in every shaft design.`,
    objectives: ["Apply T/J = τ/r = Gθ/L", "Compute J and polar modulus for solid and hollow shafts", "Relate power, speed and torque", "Analyse shafts in series and in parallel"],
    prerequisites: ["Shear stress and shear modulus G", "Polar moment of inertia"],
    shortNotes: String.raw`
- Torsion equation: $\dfrac{T}{J} = \dfrac{\tau}{r} = \dfrac{G\theta}{L}$.
- Solid shaft: $J = \pi d^4/32$, $\tau_{max} = 16T/\pi d^3$.
- Hollow shaft: $J = \pi(D^4 - d^4)/32$, $\tau_{max} = 16TD/\pi(D^4 - d^4)$.
- Shear stress varies **linearly** from zero at the centre to a maximum at the surface.
- Power $P = 2\pi N T/60$ (W, with N in rpm and T in N·m).
- Torsional rigidity $= GJ$; torsional stiffness $= GJ/L$.
- **Series:** same torque, twists add. **Parallel:** same twist, torques add.
`,
    body: String.raw`
## Assumptions
1. The shaft is straight, of uniform circular section, and the material is homogeneous and linearly elastic.
2. **Plane cross-sections remain plane** and radii stay straight after twisting.
3. The twist is uniform along the length, and stresses stay within the elastic limit.

## The torsion equation
A line on the surface of length $L$ twists through a shear strain $\gamma = r\theta/L$. With $\tau = G\gamma$:

$$\tau = \frac{G\theta}{L}\,r$$

So shear stress is proportional to radius. The resisting torque is $T = \int \tau r\,dA = \frac{G\theta}{L}\int r^2 dA = \frac{G\theta}{L}J$, giving

$$\frac{T}{J} = \frac{\tau}{r} = \frac{G\theta}{L}$$

## Polar moment of inertia and polar modulus
| Shaft | $J$ | Polar modulus $Z_p = J/R$ |
|---|---|---|
| Solid, diameter $d$ | $\pi d^4/32$ | $\pi d^3/16$ |
| Hollow, $D$ outside, $d$ inside | $\pi(D^4-d^4)/32$ | $\pi(D^4-d^4)/16D$ |

## Power transmitted
$$P = T\omega = \frac{2\pi N T}{60}\quad(\text{W, N in rpm, T in N·m})$$

## Hollow vs solid shafts
Material near the centre carries little stress. A hollow shaft puts that material at a larger radius, so for the **same weight** it carries **more torque** and is stiffer. For the same strength, it is lighter.

## Shafts in series and parallel
- **Series** (one after the other): each carries the same $T$, and the total twist is $\theta_1 + \theta_2$.
- **Parallel** (e.g. a solid shaft inside a tube, joined at the ends): both twist by the same $\theta$, and the torque is shared: $T = T_1 + T_2$.
`,
    examples: String.raw`
**Example 1: maximum shear stress.** A solid shaft of 50 mm diameter carries a torque of 1.5 kN·m.

$$\tau_{max} = \frac{16T}{\pi d^3} = \frac{16 \times 1.5\times10^6}{\pi \times 50^3} = \frac{24\times10^6}{392\,699} = 61.1\ \text{N/mm}^2$$

**Example 2: power.** The same shaft runs at 200 rpm.

$$P = \frac{2\pi \times 200 \times 1500}{60} = 31\,416\ \text{W} \approx 31.4\ \text{kW}$$

**Example 3: angle of twist.** The shaft is 2 m long and $G$ = 80 GPa.

$$J = \frac{\pi \times 50^4}{32} = 613\,592\ \text{mm}^4, \qquad \theta = \frac{TL}{GJ} = \frac{1.5\times10^6 \times 2000}{80\,000 \times 613\,592} = 0.0611\ \text{rad} = 3.50°$$
`,
    applications: String.raw`
- Pump and motor shafts in water supply and sewage pumping stations.
- Drive shafts of construction equipment (concrete mixers, vibrators, winches).
- Edge beams of buildings carrying slabs on one side are checked for torsion in RCC design.
`,
    mistakes: String.raw`
- Using $J = \pi d^4/64$ (that is $I$ about a diameter). Polar $J$ is $\pi d^4/32$.
- Forgetting to convert the twist from radians to degrees, or the other way round.
- Writing $P = 2\pi NT$ without dividing by 60 when N is in rpm.
- Adding twists for shafts in parallel. In parallel the **torques** add.
`,
    tips: String.raw`
- $\tau_{max} \propto 1/d^3$ and $\theta \propto 1/d^4$. Doubling the diameter cuts stress 8× and twist 16×.
- For the same torque and maximum stress, the required diameter $\propto T^{1/3}$.
- Shear stress is zero at the centre. That is why a hollow shaft wastes almost nothing.
`,
    recap: String.raw`Torsion produces shear stress proportional to radius, given by $T/J = \tau/r = G\theta/L$. Use $J = \pi d^4/32$ for solid shafts, $P = 2\pi NT/60$ for power, and add twists in series but torques in parallel.`,
    checklist: ["I can state the torsion equation and its assumptions", "I can find J and Zp for solid and hollow shafts", "I can convert between power, speed and torque", "I can compute the angle of twist in degrees", "I can explain why hollow shafts are more efficient"],
    hi: {
      title: "वृत्ताकार शाफ्ट की ऐंठन",
      summary: "ऐंठन समीकरण T/J = τ/r = Gθ/L, ध्रुवीय मापांक, शक्ति संचरण, और समान भार पर खोखली शाफ्ट ठोस से बेहतर क्यों है।",
      intro: String.raw`शक्ति संचरित करने वाली शाफ्टें, जल-उपचार संयंत्र के पंप से लेकर कंक्रीट मिक्सर की ड्राइव तक, बल-आघूर्ण से ऐंठी जाती हैं। ऐंठन सिद्धांत उत्पन्न **अपरूपण प्रतिबल** और **ऐंठन कोण** देता है; हर शाफ्ट अभिकल्पन में यही दो जाँचें होती हैं।`,
      objectives: ["T/J = τ/r = Gθ/L का प्रयोग", "ठोस व खोखली शाफ्ट का J और ध्रुवीय मापांक ज्ञात करना", "शक्ति, गति और बल-आघूर्ण में संबंध", "श्रेणी व समांतर शाफ्टों का विश्लेषण"],
      prerequisites: ["अपरूपण प्रतिबल व दृढ़ता मापांक G", "ध्रुवीय जड़त्व आघूर्ण"],
      shortNotes: String.raw`
- ऐंठन समीकरण: $\dfrac{T}{J} = \dfrac{\tau}{r} = \dfrac{G\theta}{L}$।
- ठोस शाफ्ट: $J = \pi d^4/32$, $\tau_{max} = 16T/\pi d^3$।
- खोखली शाफ्ट: $J = \pi(D^4 - d^4)/32$, $\tau_{max} = 16TD/\pi(D^4 - d^4)$।
- अपरूपण प्रतिबल केंद्र पर शून्य से सतह पर अधिकतम तक **रैखिक** रूप से बढ़ता है।
- शक्ति $P = 2\pi N T/60$ (W, N rpm में और T N·m में)।
- ऐंठन दृढ़ता $= GJ$; ऐंठन कठोरता $= GJ/L$।
- **श्रेणी:** बल-आघूर्ण समान, ऐंठन कोण जुड़ते हैं। **समांतर:** ऐंठन कोण समान, बल-आघूर्ण जुड़ते हैं।
`,
      body: String.raw`
## मान्यताएँ
1. शाफ्ट सीधी, समान वृत्ताकार काट की है, और पदार्थ समांगी व रैखिक प्रत्यास्थ है।
2. **समतल अनुप्रस्थ काट समतल रहती है** और त्रिज्याएँ ऐंठन के बाद भी सीधी रहती हैं।
3. पूरी लंबाई में ऐंठन एकसमान है और प्रतिबल प्रत्यास्थ सीमा के भीतर हैं।

## ऐंठन समीकरण
लंबाई $L$ की सतह-रेखा अपरूपण विकृति $\gamma = r\theta/L$ से ऐंठती है। $\tau = G\gamma$ से:

$$\tau = \frac{G\theta}{L}\,r$$

अर्थात अपरूपण प्रतिबल त्रिज्या के समानुपाती है। प्रतिरोधी बल-आघूर्ण $T = \int \tau r\,dA = \frac{G\theta}{L}\int r^2 dA = \frac{G\theta}{L}J$, अतः

$$\frac{T}{J} = \frac{\tau}{r} = \frac{G\theta}{L}$$

## ध्रुवीय जड़त्व आघूर्ण एवं ध्रुवीय मापांक
| शाफ्ट | $J$ | ध्रुवीय मापांक $Z_p = J/R$ |
|---|---|---|
| ठोस, व्यास $d$ | $\pi d^4/32$ | $\pi d^3/16$ |
| खोखली, बाहरी $D$, भीतरी $d$ | $\pi(D^4-d^4)/32$ | $\pi(D^4-d^4)/16D$ |

## संचरित शक्ति
$$P = T\omega = \frac{2\pi N T}{60}\quad(\text{W, N rpm में, T N·m में})$$

## खोखली बनाम ठोस शाफ्ट
केंद्र के पास का पदार्थ बहुत कम प्रतिबल वहन करता है। खोखली शाफ्ट यही पदार्थ बड़ी त्रिज्या पर रखती है, इसलिए **समान भार** पर वह **अधिक बल-आघूर्ण** वहन करती है और अधिक दृढ़ होती है। समान सामर्थ्य के लिए वह हल्की होती है।

## श्रेणी एवं समांतर शाफ्ट
- **श्रेणी** (एक के बाद एक): प्रत्येक पर समान $T$, कुल ऐंठन $\theta_1 + \theta_2$।
- **समांतर** (जैसे नली के भीतर ठोस शाफ्ट, सिरों पर जुड़ी): दोनों का ऐंठन कोण $\theta$ समान, बल-आघूर्ण बँटता है: $T = T_1 + T_2$।
`,
      examples: String.raw`
**उदाहरण 1: अधिकतम अपरूपण प्रतिबल।** 50 mm व्यास की ठोस शाफ्ट पर 1.5 kN·m बल-आघूर्ण है।

$$\tau_{max} = \frac{16T}{\pi d^3} = \frac{16 \times 1.5\times10^6}{\pi \times 50^3} = \frac{24\times10^6}{392\,699} = 61.1\ \text{N/mm}^2$$

**उदाहरण 2: शक्ति।** वही शाफ्ट 200 rpm पर घूमती है।

$$P = \frac{2\pi \times 200 \times 1500}{60} = 31\,416\ \text{W} \approx 31.4\ \text{kW}$$

**उदाहरण 3: ऐंठन कोण।** शाफ्ट 2 m लंबी है और $G$ = 80 GPa।

$$J = \frac{\pi \times 50^4}{32} = 613\,592\ \text{mm}^4, \qquad \theta = \frac{TL}{GJ} = \frac{1.5\times10^6 \times 2000}{80\,000 \times 613\,592} = 0.0611\ \text{rad} = 3.50°$$
`,
      applications: String.raw`
- जल आपूर्ति व सीवेज पंपिंग स्टेशनों में पंप एवं मोटर शाफ्ट।
- निर्माण उपकरणों (कंक्रीट मिक्सर, वाइब्रेटर, विंच) की ड्राइव शाफ्ट।
- एक ओर स्लैब लेने वाली भवन की किनारी धरनों की RCC अभिकल्पन में ऐंठन जाँच होती है।
`,
      mistakes: String.raw`
- $J = \pi d^4/64$ लेना (यह व्यास के परितः $I$ है)। ध्रुवीय $J$ = $\pi d^4/32$।
- ऐंठन कोण को रेडियन से डिग्री (या उल्टा) में बदलना भूलना।
- N rpm में होने पर 60 से भाग दिए बिना $P = 2\pi NT$ लिखना।
- समांतर शाफ्टों में ऐंठन कोण जोड़ना। समांतर में **बल-आघूर्ण** जुड़ते हैं।
`,
      tips: String.raw`
- $\tau_{max} \propto 1/d^3$ और $\theta \propto 1/d^4$। व्यास दुगुना करने पर प्रतिबल 8 गुना और ऐंठन 16 गुना घटती है।
- समान बल-आघूर्ण व अधिकतम प्रतिबल के लिए आवश्यक व्यास $\propto T^{1/3}$।
- केंद्र पर अपरूपण प्रतिबल शून्य है; इसीलिए खोखली शाफ्ट में लगभग कोई पदार्थ व्यर्थ नहीं जाता।
`,
      recap: String.raw`ऐंठन त्रिज्या के समानुपाती अपरूपण प्रतिबल उत्पन्न करती है: $T/J = \tau/r = G\theta/L$। ठोस शाफ्ट हेतु $J = \pi d^4/32$, शक्ति हेतु $P = 2\pi NT/60$; श्रेणी में ऐंठन कोण और समांतर में बल-आघूर्ण जोड़ें।`,
      checklist: ["मैं ऐंठन समीकरण व उसकी मान्यताएँ बता सकता हूँ", "मैं ठोस व खोखली शाफ्ट का J व Zp ज्ञात कर सकता हूँ", "मैं शक्ति, गति व बल-आघूर्ण में रूपांतरण कर सकता हूँ", "मैं ऐंठन कोण डिग्री में निकाल सकता हूँ", "मैं समझा सकता हूँ कि खोखली शाफ्ट अधिक दक्ष क्यों है"],
    },
  },

  // ───────────────────────── Columns ─────────────────────────
  {
    topic: "som-columns",
    slug: "buckling-of-columns-euler-rankine",
    difficulty: "intermediate",
    minutes: 35,
    title: "Buckling of Columns: Euler & Rankine",
    summary: "Why slender columns fail by buckling, Euler's critical load and effective lengths, the slenderness limit of Euler's theory, and Rankine's empirical formula.",
    intro: String.raw`A short, stocky column fails when the material crushes. A long, slender one fails much earlier: it suddenly bows sideways (**buckles**) at a load that depends on stiffness, not strength. Recognising which behaviour governs, and using the right effective length, is the heart of this topic.`,
    objectives: ["Distinguish short, intermediate and long columns", "Apply Euler's formula with the correct effective length", "Find the slenderness limit below which Euler is invalid", "Use the Rankine–Gordon formula"],
    prerequisites: ["Moment of inertia and radius of gyration", "Deflection: EI y″ = M"],
    shortNotes: String.raw`
- Euler's critical load: $P_e = \dfrac{\pi^2 E I_{min}}{L_e^2}$; critical stress $\sigma_{cr} = \pi^2E/\lambda^2$.
- Effective length $L_e$: hinged–hinged $L$; fixed–free $2L$; fixed–hinged $L/\sqrt2$; fixed–fixed $L/2$.
- Relative strengths (same $L$): fixed–fixed : fixed–hinged : hinged–hinged : fixed–free = **16 : 8 : 4 : 1** (×$\pi^2EI/4L^2$).
- Slenderness ratio $\lambda = L_e/r_{min}$, with $r = \sqrt{I/A}$.
- Euler is valid only for long columns ($\sigma_{cr}$ below the proportional limit). For mild steel, roughly $\lambda > 90$.
- Rankine: $\dfrac1P = \dfrac1{P_c} + \dfrac1{P_e}$, so $P = \dfrac{\sigma_c A}{1 + a\lambda^2}$; $a \approx 1/7500$ for mild steel.
- Always buckle about the **minimum** $I$ axis.
`,
    body: String.raw`
## Short, intermediate and long columns
| Type | Typical λ (mild steel) | Fails by |
|---|---|---|
| Short | below about 30 | Crushing: $P_c = \sigma_c A$ |
| Intermediate | about 30–100 | Combined crushing and buckling (Rankine, IS 800 curves) |
| Long | above about 100 | Elastic buckling (Euler) |

## Euler's theory
**Assumptions:** the column is initially perfectly straight, the load is exactly axial, the material is homogeneous and elastic, the column is long and fails only by buckling, and self-weight is ignored.

For a pin-ended column, $EI\,y'' = -Py$ gives a sine curve. The smallest non-zero load that holds a bent shape is

$$P_e = \frac{\pi^2 EI}{L^2}$$

For other end conditions replace $L$ by the **effective length** $L_e$, the distance between points of zero moment (inflexion points) of the buckled shape:

$$P_e = \frac{\pi^2 E I_{min}}{L_e^2}$$

` + "```diagram\ncolumn-effective-length\n```" + String.raw`

## Limit of Euler's formula
Dividing by area, $\sigma_{cr} = \dfrac{\pi^2 E}{\lambda^2}$. Euler is valid only while $\sigma_{cr}$ is below the proportional limit $\sigma_p$:

$$\lambda \ge \pi\sqrt{\frac{E}{\sigma_p}}$$

For $E$ = 200 GPa and $\sigma_p$ = 250 MPa this gives $\lambda \ge 88.9$.

## Rankine–Gordon formula
An empirical formula that covers all lengths by combining crushing and buckling:

$$\frac{1}{P_R} = \frac{1}{P_c} + \frac{1}{P_e} \quad\Rightarrow\quad P_R = \frac{\sigma_c A}{1 + a\left(\dfrac{L_e}{r}\right)^2}, \qquad a = \frac{\sigma_c}{\pi^2 E}$$

For short columns $P_e$ is huge and $P_R \to P_c$; for long columns $P_R \to P_e$.
`,
    examples: String.raw`
**Example 1: pin-ended column.** $L$ = 3 m, $E$ = 200 GPa, $I_{min} = 4\times10^6$ mm⁴.

$$P_e = \frac{\pi^2 \times 2\times10^5 \times 4\times10^6}{3000^2} = \frac{7.896\times10^{12}}{9\times10^6} = 877\,300\ \text{N} \approx 877\ \text{kN}$$

**Example 2: other end conditions** (same column):
- Fixed–free, $L_e = 6$ m: $P_e = 877/4 \approx 219$ kN
- Fixed–fixed, $L_e = 1.5$ m: $P_e = 877 \times 4 \approx 3509$ kN

**Example 3: limiting slenderness.** For $E$ = 200 GPa and $\sigma_p$ = 250 MPa:

$$\lambda = \pi\sqrt{\frac{2\times10^5}{250}} = \pi\sqrt{800} = 88.9$$
`,
    applications: String.raw`
- Steel columns, struts in trusses and bracing are designed against buckling using IS 800 buckling curves, which refine the Euler–Rankine idea.
- RCC columns are classed as **short** when $L_e/D < 12$ (IS 456); slender columns need extra moments.
- Scaffolding props and formwork supports fail by buckling if bracing is removed.
`,
    mistakes: String.raw`
- Using $I_{max}$. Buckling occurs about the axis of **minimum** I (minimum $r$).
- Using the actual length instead of the effective length.
- Applying Euler's formula to a short column. It overestimates the capacity.
- Mixing up fixed–free ($2L$) and fixed–hinged ($0.707L$).
`,
    tips: String.raw`
- Ratio questions: $P_e \propto 1/L_e^2$. Fixed–fixed is 4× hinged–hinged and 16× fixed–free.
- For a solid circular column, $r = d/4$; for a rectangle, $r_{min} = b/\sqrt{12}$ (with $b$ the smaller side).
- If a column's length is doubled, its Euler load drops to one quarter.
`,
    recap: String.raw`Long columns fail by elastic buckling at $P_e = \pi^2EI_{min}/L_e^2$; short columns crush. Use the effective length for the end conditions, check that $\lambda$ is above the Euler limit (≈ 89 for mild steel), and use Rankine for intermediate columns.`,
    checklist: ["I can classify a column as short, intermediate or long", "I know all four effective lengths", "I can compute Euler's load and stress", "I can find the slenderness limit of Euler's theory", "I can apply Rankine's formula"],
    hi: {
      title: "स्तंभों का बकलिंग: ऑयलर एवं रैंकिन",
      summary: "पतले स्तंभ बकलिंग से क्यों विफल होते हैं, ऑयलर का क्रांतिक भार व प्रभावी लंबाई, ऑयलर सिद्धांत की तनुता सीमा, और रैंकिन का आनुभविक सूत्र।",
      intro: String.raw`छोटा, मोटा स्तंभ तब विफल होता है जब पदार्थ कुचल जाए। लंबा, पतला स्तंभ बहुत पहले विफल होता है: वह अचानक बगल में मुड़ जाता है (**बकलिंग**), ऐसे भार पर जो सामर्थ्य पर नहीं, दृढ़ता पर निर्भर करता है। कौन-सा व्यवहार नियंत्रक है, यह पहचानना और सही प्रभावी लंबाई लेना इस टॉपिक का सार है।`,
      objectives: ["लघु, मध्यम व दीर्घ स्तंभों में अंतर करना", "सही प्रभावी लंबाई के साथ ऑयलर सूत्र लगाना", "वह तनुता सीमा ज्ञात करना जिसके नीचे ऑयलर अमान्य है", "रैंकिन-गॉर्डन सूत्र का प्रयोग"],
      prerequisites: ["जड़त्व आघूर्ण व घूर्णन त्रिज्या", "विक्षेप: EI y″ = M"],
      shortNotes: String.raw`
- ऑयलर क्रांतिक भार: $P_e = \dfrac{\pi^2 E I_{min}}{L_e^2}$; क्रांतिक प्रतिबल $\sigma_{cr} = \pi^2E/\lambda^2$।
- प्रभावी लंबाई $L_e$: कब्जेदार–कब्जेदार $L$; आबद्ध–मुक्त $2L$; आबद्ध–कब्जेदार $L/\sqrt2$; आबद्ध–आबद्ध $L/2$।
- सापेक्ष सामर्थ्य (समान $L$): आबद्ध–आबद्ध : आबद्ध–कब्जेदार : कब्जेदार–कब्जेदार : आबद्ध–मुक्त = **16 : 8 : 4 : 1** (×$\pi^2EI/4L^2$)।
- तनुता अनुपात $\lambda = L_e/r_{min}$, जहाँ $r = \sqrt{I/A}$।
- ऑयलर केवल दीर्घ स्तंभों के लिए मान्य है ($\sigma_{cr}$ आनुपातिक सीमा से कम)। मृदु इस्पात के लिए लगभग $\lambda > 90$।
- रैंकिन: $\dfrac1P = \dfrac1{P_c} + \dfrac1{P_e}$, अतः $P = \dfrac{\sigma_c A}{1 + a\lambda^2}$; मृदु इस्पात के लिए $a \approx 1/7500$।
- बकलिंग सदा **न्यूनतम** $I$ वाले अक्ष के परितः होता है।
`,
      body: String.raw`
## लघु, मध्यम एवं दीर्घ स्तंभ
| प्रकार | सामान्य λ (मृदु इस्पात) | विफलता का कारण |
|---|---|---|
| लघु | लगभग 30 से कम | कुचलना: $P_c = \sigma_c A$ |
| मध्यम | लगभग 30–100 | कुचलना + बकलिंग (रैंकिन, IS 800 वक्र) |
| दीर्घ | लगभग 100 से अधिक | प्रत्यास्थ बकलिंग (ऑयलर) |

## ऑयलर सिद्धांत
**मान्यताएँ:** स्तंभ प्रारंभ में पूर्णतः सीधा है, भार ठीक अक्षीय है, पदार्थ समांगी व प्रत्यास्थ है, स्तंभ लंबा है और केवल बकलिंग से विफल होता है, तथा स्व-भार नगण्य है।

कब्जेदार सिरों वाले स्तंभ के लिए $EI\,y'' = -Py$ से ज्या (sine) वक्र मिलता है। मुड़ी हुई अवस्था बनाए रखने वाला न्यूनतम अशून्य भार

$$P_e = \frac{\pi^2 EI}{L^2}$$

अन्य सिरा-स्थितियों में $L$ के स्थान पर **प्रभावी लंबाई** $L_e$ लें, जो बकल आकृति के शून्य-आघूर्ण (नति-परिवर्तन) बिंदुओं के बीच की दूरी है:

$$P_e = \frac{\pi^2 E I_{min}}{L_e^2}$$

` + "```diagram\ncolumn-effective-length\n```" + String.raw`

## ऑयलर सूत्र की सीमा
क्षेत्रफल से भाग देने पर $\sigma_{cr} = \dfrac{\pi^2 E}{\lambda^2}$। ऑयलर तभी मान्य है जब $\sigma_{cr}$ आनुपातिक सीमा $\sigma_p$ से कम हो:

$$\lambda \ge \pi\sqrt{\frac{E}{\sigma_p}}$$

$E$ = 200 GPa और $\sigma_p$ = 250 MPa के लिए $\lambda \ge 88.9$।

## रैंकिन-गॉर्डन सूत्र
एक आनुभविक सूत्र जो कुचलने व बकलिंग को मिलाकर सभी लंबाइयों पर लागू होता है:

$$\frac{1}{P_R} = \frac{1}{P_c} + \frac{1}{P_e} \quad\Rightarrow\quad P_R = \frac{\sigma_c A}{1 + a\left(\dfrac{L_e}{r}\right)^2}, \qquad a = \frac{\sigma_c}{\pi^2 E}$$

लघु स्तंभों में $P_e$ बहुत बड़ा होता है और $P_R \to P_c$; दीर्घ स्तंभों में $P_R \to P_e$।
`,
      examples: String.raw`
**उदाहरण 1: कब्जेदार सिरों वाला स्तंभ।** $L$ = 3 m, $E$ = 200 GPa, $I_{min} = 4\times10^6$ mm⁴।

$$P_e = \frac{\pi^2 \times 2\times10^5 \times 4\times10^6}{3000^2} = \frac{7.896\times10^{12}}{9\times10^6} = 877\,300\ \text{N} \approx 877\ \text{kN}$$

**उदाहरण 2: अन्य सिरा-स्थितियाँ** (वही स्तंभ):
- आबद्ध–मुक्त, $L_e = 6$ m: $P_e = 877/4 \approx 219$ kN
- आबद्ध–आबद्ध, $L_e = 1.5$ m: $P_e = 877 \times 4 \approx 3509$ kN

**उदाहरण 3: सीमांत तनुता।** $E$ = 200 GPa और $\sigma_p$ = 250 MPa के लिए:

$$\lambda = \pi\sqrt{\frac{2\times10^5}{250}} = \pi\sqrt{800} = 88.9$$
`,
      applications: String.raw`
- इस्पात स्तंभ, ट्रस के स्ट्रट और ब्रेसिंग IS 800 के बकलिंग वक्रों से अभिकल्पित होते हैं, जो ऑयलर–रैंकिन विचार को परिष्कृत करते हैं।
- IS 456 के अनुसार RCC स्तंभ **लघु** तब है जब $L_e/D < 12$; तनु स्तंभों में अतिरिक्त आघूर्ण लेने पड़ते हैं।
- ब्रेसिंग हटाने पर पाड़ के प्रॉप और फॉर्मवर्क आधार बकलिंग से विफल होते हैं।
`,
      mistakes: String.raw`
- $I_{max}$ लेना। बकलिंग **न्यूनतम** I (न्यूनतम $r$) वाले अक्ष के परितः होता है।
- प्रभावी लंबाई के स्थान पर वास्तविक लंबाई लेना।
- लघु स्तंभ पर ऑयलर सूत्र लगाना; यह क्षमता को बढ़ा-चढ़ाकर बताता है।
- आबद्ध–मुक्त ($2L$) और आबद्ध–कब्जेदार ($0.707L$) में भ्रम।
`,
      tips: String.raw`
- अनुपात प्रश्न: $P_e \propto 1/L_e^2$। आबद्ध–आबद्ध, कब्जेदार–कब्जेदार का 4 गुना और आबद्ध–मुक्त का 16 गुना है।
- ठोस वृत्ताकार स्तंभ के लिए $r = d/4$; आयत के लिए $r_{min} = b/\sqrt{12}$ ($b$ छोटी भुजा)।
- स्तंभ की लंबाई दुगुनी करने पर ऑयलर भार एक-चौथाई रह जाता है।
`,
      recap: String.raw`दीर्घ स्तंभ $P_e = \pi^2EI_{min}/L_e^2$ पर प्रत्यास्थ बकलिंग से विफल होते हैं; लघु स्तंभ कुचलते हैं। सिरा-स्थिति के अनुसार प्रभावी लंबाई लें, जाँचें कि $\lambda$ ऑयलर सीमा (मृदु इस्पात हेतु ≈ 89) से ऊपर है, और मध्यम स्तंभों के लिए रैंकिन का प्रयोग करें।`,
      checklist: ["मैं स्तंभ को लघु, मध्यम या दीर्घ में वर्गीकृत कर सकता हूँ", "मुझे चारों प्रभावी लंबाइयाँ याद हैं", "मैं ऑयलर भार व प्रतिबल निकाल सकता हूँ", "मैं ऑयलर सिद्धांत की तनुता सीमा निकाल सकता हूँ", "मैं रैंकिन सूत्र लगा सकता हूँ"],
    },
  },

  // ───────────────────────── Combined stresses ─────────────────────────
  {
    topic: "som-combined-stresses",
    slug: "combined-direct-bending-stresses",
    difficulty: "intermediate",
    minutes: 30,
    title: "Combined Direct & Bending Stresses",
    summary: "Eccentric loads, σ = P/A ± M/Z, the no-tension condition and middle-third rule, the kern of sections, and stresses in chimneys, walls and dams.",
    intro: String.raw`Loads rarely pass exactly through the centroid. A bracket on a column, wind on a chimney, or water against a dam produces **direct stress plus bending stress** at the same section. Masonry and plain concrete crack in tension, so the key question is often *"is there any tension at the base?"*`,
    objectives: ["Write the resultant stress for an eccentric load", "Apply the no-tension (middle-third) condition", "Draw the kern of rectangular and circular sections", "Check chimneys, walls and dams for tension"],
    prerequisites: ["Direct stress σ = P/A", "Section modulus Z"],
    shortNotes: String.raw`
- Eccentric load $P$ at eccentricity $e$: $\sigma = \dfrac{P}{A} \pm \dfrac{Pe}{Z}$.
- Rectangle ($b$ in the direction of $e$): $\sigma_{max,min} = \dfrac{P}{A}\left(1 \pm \dfrac{6e}{b}\right)$.
- **No tension** if $e \le b/6$, so the load must lie in the **middle third**.
- Kern (core): rectangle → rhombus with diagonals $b/3$ and $d/3$; solid circle → circle of diameter $d/4$.
- Biaxial eccentricity: $\sigma = \dfrac{P}{A} \pm \dfrac{Pe_x}{Z_y} \pm \dfrac{Pe_y}{Z_x}$.
- Masonry dams and walls: the resultant must fall within the middle third of the base.
`,
    body: String.raw`
## Eccentric loading
Move an eccentric load $P$ (at distance $e$ from the centroidal axis) to the centroid by adding a couple $M = Pe$. The section now carries:

- a uniform **direct stress** $P/A$, and
- a linearly varying **bending stress** $\pm M/Z$.

$$\sigma = \frac{P}{A} \pm \frac{Pe}{Z}$$

For a rectangle of width $b$ (in the direction of $e$) and depth $d$, $A = bd$ and $Z = db^2/6$:

$$\sigma_{max,\,min} = \frac{P}{bd}\left(1 \pm \frac{6e}{b}\right)$$

## No-tension condition and the middle third
The minimum stress is zero when $6e/b = 1$, that is $e = b/6$. So a compressive load produces **no tension anywhere** if it acts within $b/6$ on either side of the centroid. This is the **middle third rule**.

## Kern (core) of a section
The kern is the zone in which a compressive load can act anywhere without causing tension.
- **Rectangle $b \times d$:** a rhombus with diagonals $b/3$ and $d/3$.
- **Solid circle of diameter $d$:** a concentric circle of diameter $d/4$ (radius $d/8$).
- **Hollow circle:** a circle of radius $(D^2 + d^2)/(8D)$.

## Biaxial eccentricity
$$\sigma = \frac{P}{A} \pm \frac{P e_x}{Z_y} \pm \frac{P e_y}{Z_x}$$

## Structures governed by combined stress
- **Chimneys:** self-weight (direct) plus wind moment (bending). Check that there's no tension on the windward side.
- **Retaining and masonry walls, gravity dams:** the resultant of weight and lateral pressure must cut the base **within the middle third**.
- **Columns with brackets** and crane girders.
`,
    examples: String.raw`
**Example 1: no tension.** A short column 300 × 400 mm carries 600 kN at 50 mm eccentricity along the 400 mm side.

$$\frac{P}{A} = \frac{600\,000}{120\,000} = 5\ \text{N/mm}^2, \qquad \frac{6e}{b} = \frac{6\times 50}{400} = 0.75$$

$$\sigma_{max} = 5(1.75) = 8.75\ \text{N/mm}^2, \qquad \sigma_{min} = 5(0.25) = 1.25\ \text{N/mm}^2\ \ \text{(all compression)}$$

**Example 2: tension develops.** The same load at $e$ = 80 mm: $6e/b = 1.2$, so $\sigma_{min} = 5(1 - 1.2) = -1.0$ N/mm², which is **tension**. The load lies outside the middle third ($b/6$ = 66.7 mm).

**Example 3: kern of a circular pier.** For a 600 mm diameter pier, the kern radius is $d/8$ = **75 mm**.
`,
    applications: String.raw`
- Design of brick chimneys, masonry piers and stone-masonry retaining walls.
- Stability of gravity dams: the "no tension" condition is one of the main checks.
- Isolated footings carrying a column moment: soil pressure must not go negative (tension is impossible in soil).
`,
    mistakes: String.raw`
- Using $Z = bd^2/6$ with $d$ in the wrong direction. Use the dimension **parallel to the eccentricity** squared.
- Forgetting that the middle third is $b/6$ **on each side**, so the total width is $b/3$.
- Taking the kern of a circle as $d/8$ in diameter. It's $d/4$ in **diameter** ($d/8$ radius).
`,
    tips: String.raw`
- Look for the words "no tension", "middle third" or "core". The answer is usually $b/6$, $b/3$, $d/4$ or $d/8$.
- $\sigma_{max}/\sigma_{min} = (1 + 6e/b)/(1 - 6e/b)$. At $e = b/6$, $\sigma_{max} = 2P/A$ and $\sigma_{min} = 0$.
`,
    recap: String.raw`An eccentric load gives $\sigma = P/A \pm Pe/Z$. For a rectangle there's no tension while $e \le b/6$ (middle third); the kern is a rhombus ($b/3 \times d/3$) for rectangles and a circle of diameter $d/4$ for solid circles.`,
    checklist: ["I can write σ = P/A ± Pe/Z for an eccentric load", "I can state and use the middle third rule", "I know the kern of rectangular and circular sections", "I can check a chimney or wall for tension"],
    hi: {
      title: "संयुक्त प्रत्यक्ष एवं बंकन प्रतिबल",
      summary: "उत्केंद्री भार, σ = P/A ± M/Z, शून्य-तनाव शर्त व मध्य-तिहाई नियम, काट का कर्न, और चिमनी, दीवार व बाँध में प्रतिबल।",
      intro: String.raw`भार शायद ही कभी ठीक केन्द्रक से होकर जाता है। स्तंभ पर ब्रैकेट, चिमनी पर वायु, या बाँध पर जल एक ही काट पर **प्रत्यक्ष प्रतिबल के साथ बंकन प्रतिबल** उत्पन्न करते हैं। चिनाई और सादा कंक्रीट तनाव में दरकते हैं, इसलिए मुख्य प्रश्न प्रायः यह होता है: *"क्या आधार पर कहीं तनाव है?"*`,
      objectives: ["उत्केंद्री भार का परिणामी प्रतिबल लिखना", "शून्य-तनाव (मध्य-तिहाई) शर्त लगाना", "आयताकार व वृत्ताकार काट का कर्न बनाना", "चिमनी, दीवार व बाँध की तनाव जाँच"],
      prerequisites: ["प्रत्यक्ष प्रतिबल σ = P/A", "काट मापांक Z"],
      shortNotes: String.raw`
- उत्केंद्रता $e$ पर भार $P$: $\sigma = \dfrac{P}{A} \pm \dfrac{Pe}{Z}$।
- आयत ($e$ की दिशा में $b$): $\sigma_{max,min} = \dfrac{P}{A}\left(1 \pm \dfrac{6e}{b}\right)$।
- **शून्य तनाव** यदि $e \le b/6$, अर्थात भार **मध्य तिहाई** में होना चाहिए।
- कर्न (कोर): आयत → विकर्ण $b/3$ व $d/3$ वाला समचतुर्भुज; ठोस वृत्त → $d/4$ व्यास का वृत्त।
- द्वि-अक्षीय उत्केंद्रता: $\sigma = \dfrac{P}{A} \pm \dfrac{Pe_x}{Z_y} \pm \dfrac{Pe_y}{Z_x}$।
- चिनाई बाँध व दीवारें: परिणामी बल आधार के मध्य तिहाई में गिरना चाहिए।
`,
      body: String.raw`
## उत्केंद्री भार
केन्द्रीय अक्ष से $e$ दूरी पर लगे भार $P$ को एक बलयुग्म $M = Pe$ जोड़कर केन्द्रक पर ले जाएँ। अब काट पर:

- एकसमान **प्रत्यक्ष प्रतिबल** $P/A$, तथा
- रैखिक रूप से बदलता **बंकन प्रतिबल** $\pm M/Z$।

$$\sigma = \frac{P}{A} \pm \frac{Pe}{Z}$$

चौड़ाई $b$ ($e$ की दिशा में) और गहराई $d$ वाले आयत के लिए $A = bd$ और $Z = db^2/6$:

$$\sigma_{max,\,min} = \frac{P}{bd}\left(1 \pm \frac{6e}{b}\right)$$

## शून्य-तनाव शर्त एवं मध्य तिहाई
न्यूनतम प्रतिबल शून्य होता है जब $6e/b = 1$, अर्थात $e = b/6$। अतः संपीडक भार यदि केन्द्रक के दोनों ओर $b/6$ के भीतर लगे तो **कहीं भी तनाव नहीं** होता। यही **मध्य-तिहाई नियम** है।

## काट का कर्न (कोर)
कर्न वह क्षेत्र है जिसमें कहीं भी लगा संपीडक भार तनाव उत्पन्न नहीं करता।
- **आयत $b \times d$:** विकर्ण $b/3$ व $d/3$ वाला समचतुर्भुज।
- **व्यास $d$ का ठोस वृत्त:** $d/4$ व्यास (त्रिज्या $d/8$) का संकेंद्री वृत्त।
- **खोखला वृत्त:** त्रिज्या $(D^2 + d^2)/(8D)$ का वृत्त।

## द्वि-अक्षीय उत्केंद्रता
$$\sigma = \frac{P}{A} \pm \frac{P e_x}{Z_y} \pm \frac{P e_y}{Z_x}$$

## संयुक्त प्रतिबल से नियंत्रित संरचनाएँ
- **चिमनी:** स्व-भार (प्रत्यक्ष) तथा वायु आघूर्ण (बंकन)। वायु की ओर तनाव न हो, यह जाँचें।
- **प्रतिधारक व चिनाई दीवारें, गुरुत्व बाँध:** भार व पार्श्व दाब का परिणामी आधार को **मध्य तिहाई के भीतर** काटना चाहिए।
- **ब्रैकेट वाले स्तंभ** और क्रेन गर्डर।
`,
      examples: String.raw`
**उदाहरण 1: शून्य तनाव।** 300 × 400 mm का लघु स्तंभ 400 mm भुजा की दिशा में 50 mm उत्केंद्रता पर 600 kN वहन करता है।

$$\frac{P}{A} = \frac{600\,000}{120\,000} = 5\ \text{N/mm}^2, \qquad \frac{6e}{b} = \frac{6\times 50}{400} = 0.75$$

$$\sigma_{max} = 5(1.75) = 8.75\ \text{N/mm}^2, \qquad \sigma_{min} = 5(0.25) = 1.25\ \text{N/mm}^2\ \ \text{(पूर्णतः संपीडन)}$$

**उदाहरण 2: तनाव उत्पन्न।** वही भार $e$ = 80 mm पर: $6e/b = 1.2$, अतः $\sigma_{min} = 5(1 - 1.2) = -1.0$ N/mm², अर्थात **तनाव**। भार मध्य तिहाई ($b/6$ = 66.7 mm) से बाहर है।

**उदाहरण 3: वृत्ताकार पीयर का कर्न।** 600 mm व्यास के पीयर के लिए कर्न त्रिज्या $d/8$ = **75 mm**।
`,
      applications: String.raw`
- ईंट की चिमनी, चिनाई पीयर और पत्थर-चिनाई प्रतिधारक दीवारों का अभिकल्पन।
- गुरुत्व बाँधों का स्थायित्व: "शून्य तनाव" मुख्य जाँचों में से एक है।
- स्तंभ आघूर्ण वहन करने वाली पृथक नींव: मृदा दाब ऋणात्मक नहीं होना चाहिए (मृदा में तनाव संभव नहीं)।
`,
      mistakes: String.raw`
- $Z = bd^2/6$ में गलत दिशा की विमा लेना। **उत्केंद्रता के समांतर** विमा का वर्ग लें।
- यह भूलना कि मध्य तिहाई **प्रत्येक ओर** $b/6$ है, अतः कुल चौड़ाई $b/3$।
- वृत्त के कर्न का व्यास $d/8$ लेना। **व्यास** $d/4$ है (त्रिज्या $d/8$)।
`,
      tips: String.raw`
- "शून्य तनाव", "मध्य तिहाई" या "कोर" शब्द देखें। उत्तर प्रायः $b/6$, $b/3$, $d/4$ या $d/8$ होता है।
- $\sigma_{max}/\sigma_{min} = (1 + 6e/b)/(1 - 6e/b)$। $e = b/6$ पर $\sigma_{max} = 2P/A$ और $\sigma_{min} = 0$।
`,
      recap: String.raw`उत्केंद्री भार $\sigma = P/A \pm Pe/Z$ देता है। आयत में $e \le b/6$ (मध्य तिहाई) तक तनाव नहीं होता; आयत का कर्न समचतुर्भुज ($b/3 \times d/3$) और ठोस वृत्त का $d/4$ व्यास का वृत्त है।`,
      checklist: ["मैं उत्केंद्री भार के लिए σ = P/A ± Pe/Z लिख सकता हूँ", "मैं मध्य-तिहाई नियम बता व लगा सकता हूँ", "मुझे आयताकार व वृत्ताकार काट का कर्न याद है", "मैं चिमनी या दीवार की तनाव जाँच कर सकता हूँ"],
    },
  },
];
