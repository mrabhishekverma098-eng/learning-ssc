import type { SeedLesson } from "../types.ts";

// Adds Phase-2 sections (intro, objectives, prerequisites, applications, tips, recap) and the full Hindi
// version to lessons written in Phase 1. Keyed by lesson slug; merged in lessons/index.ts.

type Overlay = Partial<Omit<SeedLesson, "topic" | "slug" | "difficulty" | "minutes">>;
const D = (id: string) => "\n```diagram\n" + id + "\n```\n";

export const existingOverlays: Record<string, Overlay> = {
  // ───────────── Elastic constants ─────────────
  "elastic-constants-thermal-stress": {
    intro: String.raw`Every structural calculation assumes the material behaves elastically. This lesson ties together the four elastic constants, axial deformation of bars, bars made of two materials, and the large stresses produced when a bar is prevented from expanding with temperature.`,
    objectives: ["Relate E, G, K and μ", "Compute elongation of uniform, stepped and tapered bars", "Solve compound bars by equilibrium plus compatibility", "Find thermal stress with and without support yielding"],
    prerequisites: ["Stress, strain and Hooke's law"],
    applications: String.raw`- **Expansion joints** in roads, bridges and long buildings exist because restrained thermal stress ($E\alpha\Delta T$) can be very large.
- **RCC columns** are compound bars: steel and concrete share load in the ratio of their stiffness (modular ratio).
- **Rails** were historically laid with gaps for the same reason.`,
    tips: String.raw`- Remember $E = 2G(1+\mu)$ as "**2G one-plus**" and $E = 3K(1-2\mu)$ as "**3K one-minus-two**".
- If a question gives $E$ and $G$ only, find $\mu = E/2G - 1$ first.
- Thermal stress needs only $E$, $\alpha$ and $\Delta T$: length is a distractor.`,
    recap: String.raw`Only two elastic constants are independent; $\mu$ lies between 0 and 0.5. Axial deformation is $PL/AE$ (summed for stepped bars). Compound bars use equal strain; fully restrained bars develop $E\alpha\Delta T$.`,
    hi: {
      title: "प्रत्यास्थ नियतांक, संयुक्त छड़ें एवं तापीय प्रतिबल",
      summary: "E, G, K और पॉइसन अनुपात के संबंध, अक्षीय विरूपण, संयुक्त छड़ें और तापीय प्रतिबल — सभी बार-बार पूछे जाने वाले।",
      intro: String.raw`हर संरचनात्मक गणना यह मानती है कि पदार्थ प्रत्यास्थ व्यवहार करता है। यह पाठ चारों प्रत्यास्थ नियतांकों, छड़ों के अक्षीय विरूपण, दो पदार्थों से बनी छड़ों, और ताप से फैलने से रोकी गई छड़ में उत्पन्न बड़े प्रतिबलों को एक साथ जोड़ता है।`,
      objectives: ["E, G, K और μ में संबंध", "एकसमान, सीढ़ीदार व शंक्वाकार छड़ों का दैर्घ्य-वृद्धि ज्ञात करना", "साम्य + संगतता से संयुक्त छड़ें हल करना", "आधार के खिसकने सहित व बिना तापीय प्रतिबल निकालना"],
      prerequisites: ["प्रतिबल, विकृति एवं हुक का नियम"],
      shortNotes: String.raw`
- $E = 2G(1+\mu) = 3K(1-2\mu)$ तथा $E = \dfrac{9KG}{3K+G}$।
- अधिकांश धातुओं का पॉइसन अनुपात 0.25–0.33, कंक्रीट का 0.1–0.2; सैद्धांतिक परास 0 से 0.5।
- $\mu = 0.5$ पर पदार्थ असंपीड्य होता है ($K \to \infty$)। रबर इसके निकट है।
- छड़ का दैर्घ्य-वृद्धि: $\delta = \dfrac{PL}{AE}$।
- प्रिज़्मीय छड़ का स्व-भार से दैर्घ्य-वृद्धि: $\delta = \dfrac{\gamma L^2}{2E}$, जो उतना ही कुल भार सिरे पर लगाने का आधा है।
- पूर्णतः अवरुद्ध छड़ में तापीय प्रतिबल: $\sigma = E\alpha\,\Delta T$, लंबाई व क्षेत्रफल से स्वतंत्र।
- अक्षीय भार में छड़ की आयतनिक विकृति: $e_v = e(1 - 2\mu)$।
`,
      body: String.raw`
## चार प्रत्यास्थ नियतांक
| नियतांक | परिभाषा |
|---|---|
| यंग मापांक $E$ | अभिलंब प्रतिबल / अभिलंब विकृति |
| दृढ़ता (अपरूपण) मापांक $G$ | अपरूपण प्रतिबल / अपरूपण विकृति |
| आयतन मापांक $K$ | द्रवस्थैतिक प्रतिबल / आयतनिक विकृति |
| पॉइसन अनुपात $\mu$ | − पार्श्व विकृति / अनुदैर्ध्य विकृति |

समांगी समदैशिक पदार्थ में इनमें से केवल **दो** स्वतंत्र होते हैं। संबंध:

$$E = 2G(1+\mu), \qquad E = 3K(1-2\mu), \qquad E = \frac{9KG}{3K+G}$$

चूँकि $K$ धनात्मक होना चाहिए, $1 - 2\mu > 0$, अतः $\mu < 0.5$।

## अक्षीय विरूपण
प्रिज़्मीय छड़ के लिए $\delta = \dfrac{PL}{AE}$। सीढ़ीदार छड़ों में खंडों को जोड़ें: $\delta = \sum \dfrac{P_i L_i}{A_i E_i}$।

सिरों पर व्यास $d_1$ व $d_2$ वाली समान रूप से शंक्वाकार वृत्ताकार छड़ के लिए:

$$\delta = \frac{4PL}{\pi E d_1 d_2}$$

## संयुक्त छड़ें (दो पदार्थ भार बाँटते हैं)
1. **साम्य**: $P = P_1 + P_2$।
2. **संगतता**: दोनों छड़ें समान रूप से छोटी होती हैं, अतः $\dfrac{P_1 L}{A_1E_1} = \dfrac{P_2 L}{A_2E_2}$।

इससे $\dfrac{\sigma_1}{\sigma_2} = \dfrac{E_1}{E_2}$ (समान लंबाई), अर्थात $\sigma_1 = m\,\sigma_2$, जहाँ $m$ मॉड्यूलर अनुपात है।

## तापीय प्रतिबल
स्वतंत्र छड़ बिना प्रतिबल के $\alpha L \Delta T$ फैलती है। पूर्णतः रोकने पर:

$$\sigma = E\alpha\,\Delta T$$

यदि आधार $\Delta$ खिसके: $\sigma = \dfrac{E(\alpha L \Delta T - \Delta)}{L}$।
`,
      examples: String.raw`
**उदाहरण 1.** किसी पदार्थ के लिए $E = 200$ GPa और $\mu = 0.25$। $G$ और $K$ ज्ञात करें।

$$G = \frac{E}{2(1+\mu)} = \frac{200}{2.5} = 80\ \text{GPa}, \qquad K = \frac{E}{3(1-2\mu)} = \frac{200}{1.5} = 133.3\ \text{GPa}$$

**उदाहरण 2.** इस्पात की रेल 20 °C पर दोनों सिरों से आबद्ध है। 50 °C पर प्रतिबल ज्ञात करें, $E = 200$ GPa, $\alpha = 12\times10^{-6}$/°C।

$$\sigma = E\alpha\Delta T = 200{,}000 \times 12\times10^{-6} \times 30 = 72\ \text{MPa (संपीडक)}$$
`,
      applications: String.raw`- सड़कों, पुलों और लंबे भवनों में **प्रसार जोड़** इसीलिए होते हैं क्योंकि अवरुद्ध तापीय प्रतिबल ($E\alpha\Delta T$) बहुत बड़ा हो सकता है।
- **RCC स्तंभ** संयुक्त छड़ें हैं: इस्पात और कंक्रीट अपनी दृढ़ता (मॉड्यूलर अनुपात) के अनुपात में भार बाँटते हैं।
- इसी कारण पहले **रेल पटरियाँ** बीच में खाली जगह छोड़कर बिछाई जाती थीं।`,
      mistakes: String.raw`
- $E = 2G(1-\mu)$ लिखना। चिह्न **धन** है।
- यह सोचना कि पूर्णतः अवरुद्ध छड़ में तापीय प्रतिबल लंबाई या क्षेत्रफल पर निर्भर करता है।
- इकाइयाँ भूलना: N और mm से MPa (N/mm²) मिलता है।
- संयुक्त छड़ों में समान विकृति की जगह समान प्रतिबल मान लेना।
`,
      tips: String.raw`- $E = 2G(1+\mu)$ को "**2G एक-धन**" और $E = 3K(1-2\mu)$ को "**3K एक-ऋण-दो**" के रूप में याद रखें।
- यदि केवल $E$ और $G$ दिए हों तो पहले $\mu = E/2G - 1$ निकालें।
- तापीय प्रतिबल में केवल $E$, $\alpha$ और $\Delta T$ चाहिए; लंबाई भ्रमित करने के लिए दी जाती है।`,
      recap: String.raw`केवल दो प्रत्यास्थ नियतांक स्वतंत्र हैं; $\mu$ 0 और 0.5 के बीच रहता है। अक्षीय विरूपण $PL/AE$ है (सीढ़ीदार छड़ में जोड़ें)। संयुक्त छड़ों में विकृति समान होती है; पूर्णतः अवरुद्ध छड़ में $E\alpha\Delta T$ प्रतिबल उत्पन्न होता है।`,
      checklist: ["मैं किन्हीं दो प्रत्यास्थ नियतांकों से शेष निकाल सकता हूँ", "मैं जानता हूँ कि पॉइसन अनुपात 0.5 से अधिक क्यों नहीं हो सकता", "मैं साम्य + संगतता से संयुक्त छड़ हल कर सकता हूँ", "मैं आधार खिसकने सहित व बिना तापीय प्रतिबल निकाल सकता हूँ"],
    },
  },

  // ───────────── SFD / BMD ─────────────
  "sfd-bmd-standard-beams": {
    intro: String.raw`Before any beam can be designed you must know **where** the shear force and bending moment are largest and **how big** they are. SFDs and BMDs show this at a glance, and five standard cases cover most exam questions.`,
    objectives: ["Apply the sign convention for SF and BM", "Use dV/dx = −w and dM/dx = V", "Recall the five standard beam results", "Predict SFD/BMD shapes from the load type"],
    prerequisites: ["Equilibrium of forces and moments", "Types of supports and their reactions"],
    applications: String.raw`- Locating **maximum moment** tells the designer where to put the most reinforcement in an RCC beam and where bars can be curtailed.
- **Points of contraflexure** in continuous beams are where reinforcement switches from the bottom to the top.
- Maximum **shear** near supports governs stirrup spacing.`,
    tips: String.raw`- Find where SF = 0 first; that is where to compute $M_{max}$.
- For a beam with UDL, the SF line slope equals $-w$; for a point load the SF jumps by the load.
- The area of the SFD between two points equals the change in BM: a quick check on your answer.`,
    recap: String.raw`Use $dV/dx = -w$ and $dM/dx = V$; maximum BM is where SF changes sign. Memorise $wL^2/8$, $WL/4$, $Wab/L$, $wL^2/2$ and $WL$, and the curve degree table (point load → linear BMD, UDL → parabolic, UVL → cubic).`,
    hi: {
      title: "मानक धरनों के SFD एवं BMD",
      summary: "चिह्न परिपाटी, भार–अपरूपण–आघूर्ण संबंध, और पाँच मानक धरन स्थितियाँ जो SSC हर वर्ष दोहराता है।",
      intro: String.raw`किसी भी धरन का अभिकल्पन करने से पहले यह जानना ज़रूरी है कि अपरूपण बल और बंकन आघूर्ण **कहाँ** सबसे अधिक हैं और **कितने** हैं। SFD व BMD यह एक नज़र में दिखाते हैं, और पाँच मानक स्थितियाँ अधिकांश परीक्षा प्रश्नों को कवर करती हैं।`,
      objectives: ["SF व BM की चिह्न परिपाटी लागू करना", "dV/dx = −w और dM/dx = V का प्रयोग", "पाँच मानक धरन परिणाम याद रखना", "भार के प्रकार से SFD/BMD की आकृति बताना"],
      prerequisites: ["बलों व आघूर्णों की साम्यावस्था", "आधारों के प्रकार व उनकी प्रतिक्रियाएँ"],
      shortNotes: String.raw`
- $\dfrac{dV}{dx} = -w$ और $\dfrac{dM}{dx} = V$, अतः BM **वहाँ अधिकतम है जहाँ SF = 0** (या चिह्न बदलता है)।
- बिंदु भार: SF में उछाल, BM की ढलान बदलती है (रैखिक BMD)।
- UDL: SF रैखिक, BM परवलयिक (द्वितीय घात)।
- समान रूप से परिवर्ती भार (UVL): SF परवलयिक, BM घनीय।
- प्रतिनमन बिंदु: जहाँ BM का चिह्न बदलता है। यह केवल बाह्यलंबी या अनिर्धार्य धरनों में होता है; नीचे की ओर भार वाली शुद्धालंबित या कैंटिलीवर धरन में कभी नहीं।
`,
      body: String.raw`
## चिह्न परिपाटी (सामान्यतः प्रयुक्त)
- **अपरूपण बल** धनात्मक है जब बायाँ भाग दाएँ भाग के सापेक्ष ऊपर खिसकने की प्रवृत्ति रखे।
- **बंकन आघूर्ण** धनात्मक (सैगिंग) है जब धरन ऊपर की ओर अवतल मुड़े।

## भार, अपरूपण और आघूर्ण में संबंध
$$\frac{dV}{dx} = -w(x), \qquad \frac{dM}{dx} = V(x)$$

- दो काटों के बीच SF में परिवर्तन = भार आरेख का क्षेत्रफल।
- दो काटों के बीच BM में परिवर्तन = SFD का क्षेत्रफल।
- BM वहाँ अधिकतम है जहाँ SF शून्य हो।
` + D("sfd-bmd-ss-udl") + String.raw`
## पाँच मानक स्थितियाँ (विस्तार $L$)
| धरन एवं भार | प्रतिक्रियाएँ | अधिकतम SF | अधिकतम BM |
|---|---|---|---|
| कैंटिलीवर, मुक्त सिरे पर बिंदु भार $W$ | आबद्ध सिरे पर $W$ | $W$ | $WL$ (आधार पर) |
| कैंटिलीवर, पूरे विस्तार पर UDL $w$ | $wL$ | $wL$ | $wL^2/2$ |
| शुद्धालंबित, मध्य बिंदु भार $W$ | प्रत्येक $W/2$ | $W/2$ | मध्य में $WL/4$ |
| शुद्धालंबित, पूरे विस्तार पर UDL $w$ | प्रत्येक $wL/2$ | $wL/2$ | मध्य में $wL^2/8$ |
| शुद्धालंबित, A से $a$ (B से $b$) पर बिंदु भार $W$ | $R_A = Wb/L$, $R_B = Wa/L$ | बड़ी प्रतिक्रिया | भार के नीचे $Wab/L$ |

UVL (मुक्त सिरे पर शून्य, आबद्ध सिरे पर $w$) वाली कैंटिलीवर में $M_{max} = wL^2/6$। त्रिभुजाकार भार (शून्य से $w$) वाली शुद्धालंबित धरन में $M_{max} = wL^2/(9\sqrt{3})$, शून्य सिरे से $x = L/\sqrt{3}$ पर।
` + D("sfd-bmd-cantilever-point") + String.raw`
## वक्रों की घात
| भार का प्रकार | SFD | BMD |
|---|---|---|
| कोई भार नहीं | स्थिर | रैखिक |
| बिंदु भार | अचानक उछाल | ढलान परिवर्तन |
| UDL | रैखिक | परवलयिक |
| UVL | परवलयिक | घनीय |
| लगाया गया बलयुग्म | कोई परिवर्तन नहीं | अचानक उछाल |
`,
      examples: String.raw`
**उदाहरण 1.** 6 m विस्तार की शुद्धालंबित धरन पर 10 kN/m का UDL है। प्रतिक्रियाएँ और अधिकतम BM ज्ञात करें।

$$R_A = R_B = \frac{wL}{2} = 30\ \text{kN}, \qquad M_{max} = \frac{wL^2}{8} = \frac{10\times 36}{8} = 45\ \text{kN·m}$$

**उदाहरण 2.** उसी 6 m धरन पर A से 2 m दूर 30 kN का बिंदु भार है।

$$R_A = \frac{30\times4}{6} = 20\ \text{kN},\quad R_B = 10\ \text{kN},\quad M_{max} = \frac{Wab}{L} = \frac{30\times2\times4}{6} = 40\ \text{kN·m}$$
`,
      applications: String.raw`- **अधिकतम आघूर्ण** का स्थान बताता है कि RCC धरन में सबसे अधिक प्रबलन कहाँ रखना है और छड़ें कहाँ काटी जा सकती हैं।
- सतत धरनों में **प्रतिनमन बिंदु** वह स्थान है जहाँ प्रबलन नीचे से ऊपर की ओर बदलता है।
- आधारों के पास अधिकतम **अपरूपण** रकाब (stirrup) की दूरी निर्धारित करता है।`,
      mistakes: String.raw`
- अधिकतम BM को SF = 0 वाले बिंदु के बजाय सबसे बड़े भार के नीचे मान लेना।
- यह भूलना कि लगाया गया बलयुग्म BMD में उछाल देता है पर SFD में कोई परिवर्तन नहीं।
- केवल नीचे की ओर भार वाली शुद्धालंबित धरन में प्रतिनमन बिंदु की अपेक्षा करना।
- $wL^2/8$ (शुद्धालंबित) और $wL^2/2$ (कैंटिलीवर) में भ्रम।
`,
      tips: String.raw`- पहले वह बिंदु खोजें जहाँ SF = 0; वहीं $M_{max}$ निकालें।
- UDL वाली धरन में SF रेखा की ढलान $-w$ है; बिंदु भार पर SF भार के बराबर उछलता है।
- दो बिंदुओं के बीच SFD का क्षेत्रफल = BM में परिवर्तन: उत्तर जाँचने का त्वरित तरीका।`,
      recap: String.raw`$dV/dx = -w$ और $dM/dx = V$ का प्रयोग करें; अधिकतम BM वहाँ है जहाँ SF का चिह्न बदले। $wL^2/8$, $WL/4$, $Wab/L$, $wL^2/2$ और $WL$ याद रखें, और वक्र-घात तालिका (बिंदु भार → रैखिक BMD, UDL → परवलयिक, UVL → घनीय)।`,
      checklist: ["मैं dV/dx और dM/dx संबंध बता सकता हूँ", "मुझे पाँचों मानक धरन स्थितियाँ याद हैं", "मैं केवल भार के प्रकार से SFD/BMD की आकृति बना सकता हूँ", "मैं बाह्यलंबी धरन में प्रतिनमन बिंदु ज्ञात कर सकता हूँ"],
    },
  },

  // ───────────── Soil phase relationships ─────────────
  "soil-phase-relationships": {
    intro: String.raw`Soil is a mixture of **solid grains, water and air**. Almost every soil-mechanics numerical starts by converting between the volumes and weights of these three phases. Master a handful of relations and the rest of the chapter becomes arithmetic.`,
    objectives: ["Draw and use the three-phase diagram", "Convert between e, n, w, S and unit weights", "Apply Se = wG quickly", "Classify sands by relative density"],
    prerequisites: ["Basic unit weight and specific gravity"],
    applications: String.raw`- **Earthwork estimation**: the volume of soil changes between borrow pit, truck and compacted embankment because the void ratio changes.
- **Compaction control** on site compares field dry density with the laboratory maximum.
- **Effective stress** below the water table uses the submerged unit weight $\gamma'$.`,
    tips: String.raw`- Start every problem by assuming $V_s = 1$ (then $V_v = e$) or $W_s = 1$; it removes the need for actual volumes.
- If the soil is saturated, write $e = wG$ immediately.
- Check your answer: $\gamma_{sat} > \gamma > \gamma_d > \gamma'$ always.`,
    recap: String.raw`Define $e, n, w, S$ from the phase diagram, link them with $n = e/(1+e)$ and $Se = wG$, and use $\gamma = (G+Se)\gamma_w/(1+e)$ for every unit weight. Sands are graded loose to dense by $D_r$.`,
    hi: {
      title: "मृदा के प्रावस्था संबंध",
      summary: "त्रि-प्रावस्था आरेख और वे कुछ संबंध (Se = wG, γd, γsat, γ′) जिनसे इस अध्याय का लगभग हर संख्यात्मक प्रश्न हल होता है।",
      intro: String.raw`मृदा **ठोस कणों, जल और वायु** का मिश्रण है। मृदा यांत्रिकी का लगभग हर संख्यात्मक प्रश्न इन तीन प्रावस्थाओं के आयतनों और भारों में रूपांतरण से शुरू होता है। कुछ संबंध याद हो जाएँ तो बाकी अध्याय केवल अंकगणित रह जाता है।`,
      objectives: ["त्रि-प्रावस्था आरेख बनाना व प्रयोग करना", "e, n, w, S और इकाई भारों में रूपांतरण", "Se = wG का त्वरित प्रयोग", "आपेक्षिक घनत्व से बालू का वर्गीकरण"],
      prerequisites: ["इकाई भार एवं विशिष्ट गुरुत्व की मूल बातें"],
      shortNotes: String.raw`
- रिक्ति अनुपात $e = V_v/V_s$ (1 से अधिक हो सकता है)। सरंध्रता $n = V_v/V$ (सदा 1 से कम)।
- $n = \dfrac{e}{1+e}$ और $e = \dfrac{n}{1-n}$।
- $Se = wG$ — इस अध्याय का सबसे अधिक प्रयुक्त संबंध।
- $\gamma_d = \dfrac{G\gamma_w}{1+e} = \dfrac{\gamma}{1+w}$।
- $\gamma_{sat} = \dfrac{(G+e)\gamma_w}{1+e}$ और $\gamma' = \gamma_{sat} - \gamma_w = \dfrac{(G-1)\gamma_w}{1+e}$।
- वायु अंश $a_c = V_a/V_v$; प्रतिशत वायु रिक्तियाँ $n_a = n\,a_c$।
- $\gamma_d = \dfrac{(1-n_a)G\gamma_w}{1+wG}$ (शून्य-वायु-रिक्ति रेखा हेतु $n_a = 0$)।
`,
      body: String.raw`
## त्रि-प्रावस्था आरेख
मृदा पिंड में **ठोस**, **जल** और **वायु** होते हैं। आयतन: $V = V_s + V_w + V_a$, जहाँ $V_v = V_w + V_a$। भार: $W = W_s + W_w$ (वायु का भार नगण्य)।
` + D("soil-three-phase") + String.raw`
## मूल परिभाषाएँ
| राशि | परिभाषा | परास |
|---|---|---|
| जल अंश $w$ | $W_w/W_s$ | 0 से 100% से अधिक |
| रिक्ति अनुपात $e$ | $V_v/V_s$ | सामान्यतः 0.3–1.5, अधिक भी |
| सरंध्रता $n$ | $V_v/V$ | 0–100% |
| संतृप्ति की कोटि $S$ | $V_w/V_v$ | 0 (शुष्क) से 1 (संतृप्त) |
| विशिष्ट गुरुत्व $G$ | $\gamma_s/\gamma_w$ | अधिकांश मृदाओं हेतु 2.6–2.8 |

## मुख्य संबंध
$$Se = wG$$

$$\gamma = \frac{(G + Se)\gamma_w}{1+e}$$

स्थूल इकाई भार का यह सूत्र सभी स्थितियों को समेटता है:
- $S = 0$ से $\gamma_d = \dfrac{G\gamma_w}{1+e}$
- $S = 1$ से $\gamma_{sat} = \dfrac{(G+e)\gamma_w}{1+e}$
- निमज्जित: $\gamma' = \gamma_{sat} - \gamma_w = \dfrac{(G-1)\gamma_w}{1+e}$

सदा: $\gamma_{sat} > \gamma > \gamma_d > \gamma'$।

## आपेक्षिक घनत्व (बालू हेतु)
$$D_r = \frac{e_{max} - e}{e_{max} - e_{min}}$$

| $D_r$ | अवस्था |
|---|---|
| < 15% | अति ढीली |
| 15–35% | ढीली |
| 35–65% | मध्यम सघन |
| 65–85% | सघन |
| > 85% | अति सघन |
`,
      examples: String.raw`
**प्रश्न।** एक संतृप्त मृत्तिका का $w = 20\%$ और $G = 2.7$ है। $e$, $n$, $\gamma_{sat}$ और $\gamma_d$ ज्ञात करें ($\gamma_w = 9.81$ kN/m³)।

$$e = wG = 0.20 \times 2.7 = 0.54, \qquad n = \frac{0.54}{1.54} = 0.351$$

$$\gamma_{sat} = \frac{(2.7 + 0.54)\times 9.81}{1.54} = 20.64\ \text{kN/m}^3$$

$$\gamma_d = \frac{2.7 \times 9.81}{1.54} = 17.20\ \text{kN/m}^3$$
`,
      applications: String.raw`- **मिट्टी कार्य का आकलन**: उधार-गड्ढे, ट्रक और संहनित तटबंध में मृदा का आयतन बदलता है क्योंकि रिक्ति अनुपात बदलता है।
- स्थल पर **संहनन नियंत्रण** क्षेत्र शुष्क घनत्व की तुलना प्रयोगशाला अधिकतम से करता है।
- जल स्तर के नीचे **प्रभावी प्रतिबल** में निमज्जित इकाई भार $\gamma'$ प्रयुक्त होता है।`,
      mistakes: String.raw`
- जल अंश की परिभाषा में ठोस भार की जगह कुल भार लेना।
- यह सोचना कि सरंध्रता 100% से अधिक हो सकती है; रिक्ति अनुपात 1 से अधिक हो सकता है, सरंध्रता नहीं।
- संतृप्त मृदा के लिए $Se = wG$ में $S = 1$ लगाना भूलना।
- प्रभावी प्रतिबल प्रश्नों में जल स्तर के नीचे $\gamma'$ की जगह $\gamma_{sat}$ लेना।
`,
      tips: String.raw`- हर प्रश्न में $V_s = 1$ (तब $V_v = e$) या $W_s = 1$ मानकर शुरू करें; वास्तविक आयतन की आवश्यकता नहीं रहती।
- मृदा संतृप्त हो तो तुरंत $e = wG$ लिखें।
- उत्तर जाँचें: सदा $\gamma_{sat} > \gamma > \gamma_d > \gamma'$।`,
      recap: String.raw`प्रावस्था आरेख से $e, n, w, S$ परिभाषित करें, $n = e/(1+e)$ और $Se = wG$ से जोड़ें, और हर इकाई भार के लिए $\gamma = (G+Se)\gamma_w/(1+e)$ लगाएँ। बालू को $D_r$ से ढीली से सघन तक वर्गीकृत करते हैं।`,
      checklist: ["मैं त्रि-प्रावस्था आरेख बना सकता हूँ", "मैं e और n में रूपांतरण कर सकता हूँ", "मैं Se = wG तुरंत लगा सकता हूँ", "मैं γd, γsat और γ′ निकाल सकता हूँ", "मुझे आपेक्षिक घनत्व वर्गीकरण याद है"],
    },
  },

  // ───────────── RCC flexure ─────────────
  "lsm-flexure-singly-reinforced": {
    intro: String.raw`Limit state design asks: *at what moment will this beam fail, and is that comfortably above the factored load moment?* IS 456 answers it with a simple stress block. Learn its five numbers and most RCC flexure questions become one-liners.`,
    objectives: ["List the IS 456 assumptions for flexure", "Use the stress block 0.36 fck b xu at 0.42 xu", "Classify sections as under-, over- or balanced-reinforced", "Compute xu, Mu and Mu,lim"],
    prerequisites: ["Characteristic strength and partial safety factors", "Basic bending theory"],
    applications: String.raw`- Every RCC beam and slab in a building is sized so that $M_u \le M_{u,lim}$; if not, the depth is increased or compression steel is added.
- **Under-reinforced** design gives visible cracking and deflection before collapse, warning occupants.`,
    tips: String.raw`- Memorise the triplets: $x_{u,max}/d$ = 0.53 / 0.48 / 0.46 and $M_{u,lim}/f_{ck}bd^2$ = 0.148 / 0.138 / 0.133 for Fe 250 / 415 / 500.
- The real exam console shows the IS 456 table, but these limits are in the text of the code, not the tables: memorise them.
- $0.36 = 0.446 \times 0.8$ (approximately), and $0.42 x_u$ is the depth of the centroid of the stress block.`,
    recap: String.raw`Compression $0.36f_{ck}bx_u$ acts at $0.42x_u$; tension $0.87f_yA_{st}$. Equate them for $x_u$, compare with $x_{u,max}$, then $M_u = 0.87f_yA_{st}(d - 0.42x_u)$, capped at $M_{u,lim}$.`,
    hi: {
      title: "बंकन की सीमा अवस्था: एकल प्रबलित धरनें (IS 456)",
      summary: "प्रतिबल-ब्लॉक मापदंड, सीमांत उदासीन अक्ष गहराई और प्रतिरोध आघूर्ण, पूर्णतः हल किए Mu,lim प्रश्न सहित।",
      intro: String.raw`सीमा अवस्था अभिकल्पन पूछता है: *यह धरन किस आघूर्ण पर विफल होगी, और क्या वह गुणित भार आघूर्ण से पर्याप्त अधिक है?* IS 456 इसका उत्तर एक सरल प्रतिबल ब्लॉक से देता है। इसके पाँच अंक याद कर लें तो RCC बंकन के अधिकांश प्रश्न एक पंक्ति के हो जाते हैं।`,
      objectives: ["बंकन हेतु IS 456 की मान्यताएँ बताना", "0.42 xu पर 0.36 fck b xu प्रतिबल ब्लॉक का प्रयोग", "काट को न्यून-, अति- या संतुलित-प्रबलित में वर्गीकृत करना", "xu, Mu और Mu,lim निकालना"],
      prerequisites: ["अभिलाक्षणिक सामर्थ्य एवं आंशिक सुरक्षा गुणांक", "मूल बंकन सिद्धांत"],
      shortNotes: String.raw`
- बंकन में कंक्रीट की अधिकतम संपीडक विकृति **0.0035** है।
- कंक्रीट का अभिकल्पित सामर्थ्य $0.67f_{ck}/1.5 = 0.446f_{ck}$; इस्पात का $f_y/1.15 = 0.87f_y$।
- संपीडक बल $C = 0.36 f_{ck}\,b\,x_u$, शीर्ष से $0.42x_u$ पर।
- $x_{u,max}/d$ = **0.53** (Fe 250), **0.48** (Fe 415), **0.46** (Fe 500)।
- $M_{u,lim} = 0.36 f_{ck} b x_{u,max}(d - 0.42x_{u,max})$, अर्थात Fe 250, 415, 500 हेतु **0.148, 0.138, 0.133** × $f_{ck}bd^2$।
- न्यूनतम तनाव इस्पात: $\dfrac{A_s}{bd} = \dfrac{0.85}{f_y}$। अधिकतम: $0.04bD$।
- आंशिक सुरक्षा गुणांक: कंक्रीट 1.5, इस्पात 1.15; भार (DL + LL) हेतु 1.5।
`,
      body: String.raw`
## मान्यताएँ (IS 456:2000, खंड 38.1)
1. समतल काट बंकन के बाद समतल रहती है।
2. बाह्यतम संपीडक तंतु पर कंक्रीट की अधिकतम विकृति 0.0035 है।
3. कंक्रीट का तनन सामर्थ्य नगण्य माना जाता है।
4. कंक्रीट का अभिकल्पित प्रतिबल-विकृति वक्र: 0.002 विकृति तक परवलयिक, फिर $0.446f_{ck}$ पर स्थिर।
5. विफलता पर तनाव इस्पात की विकृति कम से कम $\dfrac{0.87f_y}{E_s} + 0.002$, जो तन्य विफलता सुनिश्चित करती है।

## प्रतिबल ब्लॉक
` + D("lsm-stress-block") + String.raw`
कुल संपीडन: $C = 0.36 f_{ck}\, b\, x_u$, संपीडक फलक से $0.42 x_u$ पर।
तनाव: $T = 0.87 f_y A_{st}$।

$C = T$ से:
$$x_u = \frac{0.87 f_y A_{st}}{0.36 f_{ck} b}$$

## प्रतिरोध आघूर्ण
$$M_u = 0.87 f_y A_{st}\left(d - 0.42x_u\right) = 0.87 f_y A_{st}\, d\left(1 - \frac{A_{st} f_y}{b d f_{ck}}\right)$$

## संतुलित, न्यून- एवं अति-प्रबलित काट
| काट | शर्त | व्यवहार |
|---|---|---|
| न्यून-प्रबलित | $x_u < x_{u,max}$ | इस्पात पहले पराभवित: तन्य, चेतावनी देता है (वांछित) |
| संतुलित | $x_u = x_{u,max}$ | दोनों एक साथ सीमा पर |
| अति-प्रबलित | $x_u > x_{u,max}$ | कंक्रीट पहले कुचलता है: भंगुर (अनुमति नहीं; $M_u$ को $M_{u,lim}$ तक सीमित करें) |

## नाममात्र आवरण (IS 456, तालिका 16)
| अनावरण | मृदु | मध्यम | तीव्र | अति तीव्र | चरम |
|---|---|---|---|---|---|
| आवरण (mm) | 20 | 30 | 45 | 50 | 75 |
`,
      examples: String.raw`
**प्रश्न।** एक धरन में b = 230 mm, d = 450 mm, M20 कंक्रीट और Fe 415 इस्पात है। $M_{u,lim}$ ज्ञात करें।

$$M_{u,lim} = 0.138 f_{ck} b d^2 = 0.138 \times 20 \times 230 \times 450^2$$

$$= 0.138 \times 20 \times 230 \times 202{,}500 = 128.5 \times 10^6\ \text{N·mm} = 128.5\ \text{kN·m}$$

साथ ही $x_{u,max} = 0.48 \times 450 = 216$ mm।
`,
      applications: String.raw`- भवन की हर RCC धरन व स्लैब इस प्रकार आकारित होती है कि $M_u \le M_{u,lim}$; अन्यथा गहराई बढ़ाई जाती है या संपीडन इस्पात जोड़ा जाता है।
- **न्यून-प्रबलित** अभिकल्पन ध्वंस से पहले दिखाई देने वाली दरारें व विक्षेप देता है, जो निवासियों को चेतावनी देते हैं।`,
      mistakes: String.raw`
- अभिकल्पित प्रतिबल $0.67f_{ck}$ लेना। $\gamma_c = 1.5$ लगाने के बाद अभिकल्पित मान $0.446f_{ck}$ है।
- उत्तोलक भुजा $d - 0.42x_u$ लेना पर $x_u$ को तनाव फलक से मापना।
- Fe 500 हेतु 0.48 लेना (सही मान 0.46)।
- दोहरी प्रबलित धरन की जगह अति-प्रबलित काट का अभिकल्पन करना।
`,
      tips: String.raw`- त्रयी याद करें: Fe 250 / 415 / 500 हेतु $x_{u,max}/d$ = 0.53 / 0.48 / 0.46 और $M_{u,lim}/f_{ck}bd^2$ = 0.148 / 0.138 / 0.133।
- परीक्षा कंसोल IS 456 की तालिका दिखाता है, पर ये सीमाएँ कोड के पाठ में हैं, तालिकाओं में नहीं: इन्हें याद करें।
- $0.36 \approx 0.446 \times 0.8$, और $0.42 x_u$ प्रतिबल ब्लॉक के केन्द्रक की गहराई है।`,
      recap: String.raw`संपीडन $0.36f_{ck}bx_u$, $0.42x_u$ पर; तनाव $0.87f_yA_{st}$। इन्हें बराबर कर $x_u$ निकालें, $x_{u,max}$ से तुलना करें, फिर $M_u = 0.87f_yA_{st}(d - 0.42x_u)$, अधिकतम $M_{u,lim}$ तक।`,
      checklist: ["मैं IS 456 की बंकन मान्यताएँ बता सकता हूँ", "मुझे 0.36 fck b xu और 0.42 xu याद हैं", "मुझे Fe 250, 415, 500 हेतु xu,max/d याद है", "मैं दी गई काट के लिए Mu,lim और xu निकाल सकता हूँ", "मुझे पाँचों अनावरण स्थितियों के नाममात्र आवरण याद हैं"],
    },
  },

  // ───────────── Levelling ─────────────
  "levelling-reduction-of-levels": {
    intro: String.raw`Levelling fixes the **height** of points: the invert of a sewer, the formation level of a road, the plinth of a building. It is the most-practised survey on any civil site, and its field book is a favourite SSC numerical.`,
    objectives: ["Define BS, FS, IS, CP, HI and RL", "Reduce a field book by the HI and rise-and-fall methods", "Apply the arithmetic checks", "Correct long sights for curvature and refraction"],
    prerequisites: ["Basic principles of surveying"],
    applications: String.raw`- Setting **sewer gradients** and road formation levels.
- Fixing the **plinth level** of buildings from a nearby benchmark.
- Preparing **contour maps** for site grading and dam reservoir studies.`,
    tips: String.raw`- A **larger staff reading means a lower point**: say it to yourself every time.
- In the HI method, the first reading after setting up is always a BS.
- Combined correction $0.0673d^2$ is always **subtracted** from the staff reading.`,
    recap: String.raw`RL = HI − staff reading, with HI = known RL + BS. Check $\sum BS - \sum FS$ = last RL − first RL (rise-and-fall also checks intermediate sights). Curvature ($0.0785d^2$) minus refraction ($0.0112d^2$) gives $0.0673d^2$, subtractive.`,
    hi: {
      title: "तलेक्षण: HI एवं चढ़ाव-उतार विधियाँ, वक्रता व अपवर्तन",
      summary: "तलेक्षण क्षेत्र-पुस्तिका कैसे भरें व समानीत करें, अंकगणितीय जाँच कैसे लगाएँ, और वक्रता व अपवर्तन का संशोधन।",
      intro: String.raw`तलेक्षण बिंदुओं की **ऊँचाई** तय करता है: सीवर का इनवर्ट, सड़क का फॉर्मेशन स्तर, भवन की कुर्सी (प्लिंथ)। किसी भी सिविल स्थल पर यह सबसे अधिक किया जाने वाला सर्वेक्षण है, और इसकी क्षेत्र-पुस्तिका SSC का प्रिय संख्यात्मक प्रश्न है।`,
      objectives: ["BS, FS, IS, CP, HI और RL की परिभाषा", "HI व चढ़ाव-उतार विधियों से क्षेत्र-पुस्तिका समानीत करना", "अंकगणितीय जाँच लगाना", "लंबी दृष्टियों में वक्रता व अपवर्तन का संशोधन"],
      prerequisites: ["सर्वेक्षण के मूल सिद्धांत"],
      shortNotes: String.raw`
- **BS** उपकरण स्थापित करने के बाद ज्ञात RL वाले बिंदु पर पहली पाठ्यांक है। **FS** उपकरण हटाने से पहले अंतिम पाठ्यांक है। बीच के सभी **IS** हैं।
- HI विधि: $HI = RL_{BM} + BS$ और $RL = HI - (IS\ \text{या}\ FS)$।
- जाँच (HI विधि): $\sum BS - \sum FS = \text{अंतिम RL} - \text{प्रथम RL}$।
- जाँच (चढ़ाव-उतार): $\sum BS - \sum FS = \sum \text{चढ़ाव} - \sum \text{उतार} = \text{अंतिम RL} - \text{प्रथम RL}$।
- चढ़ाव-उतार विधि मध्यवर्ती दृष्टियों की भी जाँच करती है; HI विधि नहीं करती, पर तेज़ है।
- वक्रता संशोधन $C_c = 0.0785d^2$, अपवर्तन $C_r = 0.0112d^2$, संयुक्त $0.0673d^2$ (m में, d km में)। संयुक्त संशोधन घटाया जाता है।
- व्युत्क्रम तलेक्षण संधान, वक्रता और अपवर्तन त्रुटियों को समाप्त करता है।
`,
      body: String.raw`
## मूल शब्द
- **तल चिह्न (BM)**: ज्ञात समानीत तल वाला बिंदु। प्रकार: GTS, स्थायी, यादृच्छिक और अस्थायी।
- **परिवर्तन बिंदु (CP)**: जहाँ FS और BS दोनों लिए जाते हैं।
- **उपकरण ऊँचाई (HI)**: संधान रेखा का RL।
` + D("levelling-hi") + String.raw`
## उपकरण ऊँचाई (HI) विधि
1. $HI$ = ज्ञात बिंदु का $RL$ $+ BS$।
2. अन्य हर बिंदु का $RL = HI - $ स्टाफ पाठ्यांक।
3. परिवर्तन बिंदु पर FS लें, RL निकालें, उपकरण हटाएँ, उसी बिंदु पर BS लेकर नया HI निकालें।

**अंकगणितीय जाँच:** $\sum BS - \sum FS = \text{अंतिम RL} - \text{प्रथम RL}$

## चढ़ाव-उतार विधि
क्रमागत पाठ्यांकों की तुलना करें: दूसरा पाठ्यांक छोटा हो तो भूमि **ऊपर उठी** (चढ़ाव) है।

**अंकगणितीय जाँच:** $\sum BS - \sum FS = \sum R - \sum F = \text{अंतिम RL} - \text{प्रथम RL}$

## वक्रता एवं अपवर्तन
- वक्रता के कारण वस्तुएँ **नीची** दिखती हैं: $C_c = \dfrac{d^2}{2R} = 0.0785 d^2$ (घटाया जाता है)।
- अपवर्तन दृष्टि-रेखा को पृथ्वी की ओर मोड़ता है, वस्तुएँ **ऊँची** दिखती हैं: $C_r = \dfrac{1}{7}C_c = 0.0112d^2$ (जोड़ा जाता है)।
- संयुक्त: $C = 0.0673 d^2$ (घटाया जाता है)।
- दृश्य क्षितिज की दूरी: $d = 3.855\sqrt{h}$ km, $h$ m में।

## व्युत्क्रम तलेक्षण
नदी या घाटी के पार, जहाँ बीच में उपकरण नहीं रखा जा सकता। दोनों किनारों से पाठ्यांक लें:
$$\Delta h = \frac{(a_1 - b_1) + (a_2 - b_2)}{2}$$

## समोच्च रेखाओं की विशेषताएँ
- समोच्च रेखाएँ एक-दूसरे को नहीं काटतीं, सिवाय लटकती चट्टान (ओवरहैंग) के।
- पास-पास रेखाएँ = खड़ी ढलान; दूर-दूर = हल्की ढलान।
- समोच्च रेखाएँ कटक (ridge) और घाटी रेखाओं को समकोण पर काटती हैं।
- V-आकृति घाटी पार करते समय **ऊपर की ओर** और कटक पार करते समय **नीचे की ओर** इंगित करती है।
`,
      examples: String.raw`
**क्षेत्र-पुस्तिका (HI विधि)।** BM का RL = 100.000 m।

| स्टेशन | BS | IS | FS | HI | RL |
|---|---|---|---|---|---|
| BM | 1.250 | | | 101.250 | 100.000 |
| A | | 1.850 | | | 99.400 |
| CP | 0.950 | | 2.100 | 100.100 | 99.150 |
| B | | | 1.400 | | 98.700 |

**जाँच:** $\sum BS - \sum FS = 2.200 - 3.500 = -1.300$ तथा $\text{अंतिम} - \text{प्रथम} = 98.700 - 100.000 = -1.300$ ✓

**वक्रता।** 2 km की दृष्टि के लिए संयुक्त संशोधन $0.0673 \times 4 = 0.269$ m (घटाया जाता है)।
`,
      applications: String.raw`- **सीवर ढाल** और सड़क फॉर्मेशन स्तर निर्धारित करना।
- पास के तल चिह्न से भवनों का **प्लिंथ स्तर** तय करना।
- स्थल समतलीकरण व बाँध जलाशय अध्ययन हेतु **समोच्च मानचित्र** बनाना।`,
      mistakes: String.raw`
- मध्यवर्ती दृष्टियों को $\sum BS$ या $\sum FS$ में जोड़ना।
- यह सोचना कि बड़ा स्टाफ पाठ्यांक ऊँची भूमि दर्शाता है; यह **नीची** भूमि दर्शाता है।
- संयुक्त वक्रता-अपवर्तन संशोधन घटाने के बजाय जोड़ना।
- परिवर्तन बिंदु के बाद नया HI भूलना।
`,
      tips: String.raw`- **बड़ा स्टाफ पाठ्यांक = नीचा बिंदु**: हर बार स्वयं से यह कहें।
- HI विधि में उपकरण स्थापित करने के बाद पहला पाठ्यांक सदा BS होता है।
- संयुक्त संशोधन $0.0673d^2$ सदा स्टाफ पाठ्यांक से **घटाया** जाता है।`,
      recap: String.raw`RL = HI − स्टाफ पाठ्यांक, जहाँ HI = ज्ञात RL + BS। जाँच: $\sum BS - \sum FS$ = अंतिम RL − प्रथम RL (चढ़ाव-उतार विधि मध्यवर्ती दृष्टियों की भी जाँच करती है)। वक्रता ($0.0785d^2$) − अपवर्तन ($0.0112d^2$) = $0.0673d^2$, घटाया जाने वाला।`,
      checklist: ["मैं BS, FS, IS, CP और HI की परिभाषा दे सकता हूँ", "मैं दोनों विधियों से क्षेत्र-पुस्तिका समानीत कर सकता हूँ", "मैं अंकगणितीय जाँच लगा सकता हूँ", "मुझे वक्रता, अपवर्तन व संयुक्त गुणांक याद हैं", "मैं समोच्च रेखाओं की पाँच विशेषताएँ बता सकता हूँ"],
    },
  },

  // ───────────── Cement ─────────────
  "cement-composition-tests": {
    intro: String.raw`Cement is the glue of modern construction. SSC repeatedly asks which clinker compound does what, which cement to use where, and the numeric limits of the standard tests: easy marks once you know them.`,
    objectives: ["Match each Bogue compound to its role", "Choose the right cement for a site condition", "Recall limits of setting time, soundness and fineness", "Describe the standard cement tests"],
    prerequisites: ["Basic chemistry of lime and silica"],
    applications: String.raw`- **Dams and thick rafts** use low-heat or PPC cement to avoid thermal cracking.
- **Sewers, marine works and sulphate soils** need SRC (low C₃A) or PSC.
- **Repairs and precast yards** use rapid-hardening cement to release moulds early.`,
    tips: String.raw`- "**C₃S = early, C₂S = later, C₃A = flash & heat**": three-word summary.
- Setting time limits **30 min / 600 min**, soundness **10 mm / 0.8%**: memorise as pairs.
- Grade number (33, 43, 53) = 28-day strength in MPa.`,
    recap: String.raw`C₃S gives early strength, C₂S later strength, C₃A flash set and heat, C₄AF colour. Gypsum controls flash set. Standard tests: fineness (Blaine), consistency and setting time (Vicat), soundness (Le Chatelier / autoclave), strength (70.6 mm cubes, 1:3 mortar).`,
    hi: {
      title: "सीमेंट: बोग के यौगिक, प्रकार एवं परीक्षण",
      summary: "हर क्लिंकर यौगिक क्या करता है, कहाँ कौन-सा सीमेंट प्रयोग करें, और सीमेंट के मानक प्रयोगशाला परीक्षणों की सीमाएँ।",
      intro: String.raw`सीमेंट आधुनिक निर्माण का गोंद है। SSC बार-बार पूछता है कि कौन-सा क्लिंकर यौगिक क्या करता है, कहाँ कौन-सा सीमेंट प्रयोग करें, और मानक परीक्षणों की संख्यात्मक सीमाएँ क्या हैं: इन्हें जान लें तो ये आसान अंक हैं।`,
      objectives: ["हर बोग यौगिक को उसकी भूमिका से मिलाना", "स्थल की स्थिति के अनुसार सही सीमेंट चुनना", "जमाव समय, अविकारिता व सूक्ष्मता की सीमाएँ याद रखना", "सीमेंट के मानक परीक्षणों का वर्णन"],
      prerequisites: ["चूना व सिलिका का मूल रसायन"],
      shortNotes: String.raw`
- **C₃S** प्रारंभिक सामर्थ्य (पहले 7 दिन) और अधिक ऊष्मा देता है। **C₂S** बाद का सामर्थ्य और कम ऊष्मा।
- **C₃A** सबसे तेज़ प्रतिक्रिया करता है और सबसे अधिक ऊष्मा देता है; तत्क्षण जमाव (flash set) के लिए उत्तरदायी और सल्फेट आक्रमण के प्रति कमज़ोर।
- **C₄AF** सामर्थ्य में बहुत कम योगदान देता है।
- तत्क्षण जमाव रोकने हेतु पिसाई के समय **जिप्सम** (लगभग 3–5%) मिलाया जाता है।
- OPC का प्रारंभिक जमाव समय **30 मिनट से कम नहीं**; अंतिम जमाव समय **600 मिनट (10 घंटे) से अधिक नहीं**।
- ले-शातलिए अविकारिता प्रसार **≤ 10 mm**; ऑटोक्लेव प्रसार **≤ 0.8%**।
- सीमेंट मसाला घन **70.6 mm** (फलक क्षेत्र 50 cm²), 1:3 सीमेंट : मानक बालू।
- पूर्ण जलयोजन हेतु जल लगभग 38% (लगभग 23% रासायनिक रूप से बँधा + लगभग 15% जैल जल)।
`,
      body: String.raw`
## बोग के यौगिक
| यौगिक | सूत्र | OPC में सामान्य % | भूमिका |
|---|---|---|---|
| ट्राइकैल्शियम सिलिकेट (एलाइट) | C₃S | 40–50 | प्रारंभिक सामर्थ्य; अधिक जलयोजन ऊष्मा |
| डाइकैल्शियम सिलिकेट (बेलाइट) | C₂S | 20–30 | लगभग 7 दिन बाद का सामर्थ्य; कम ऊष्मा |
| ट्राइकैल्शियम एल्युमिनेट | C₃A | 5–11 | तत्क्षण जमाव; सर्वाधिक ऊष्मा; कम सल्फेट प्रतिरोध |
| टेट्राकैल्शियम एल्युमिनोफेराइट | C₄AF | 9–14 | नगण्य सामर्थ्य; धूसर रंग देता है |

## सीमेंट के प्रकार एवं उपयोग
| सीमेंट | मुख्य परिवर्तन | उपयोग |
|---|---|---|
| OPC 33/43/53 | संख्या = 28-दिन सामर्थ्य (MPa) | सामान्य निर्माण |
| शीघ्र कठोर होने वाला (RHC) | अधिक C₃S, अधिक महीन पिसाई | फॉर्मवर्क जल्दी हटाना, सड़क मरम्मत |
| अल्प ऊष्मा | कम C₃S व C₃A | भारी कंक्रीट (बाँध) |
| सल्फेट प्रतिरोधी (SRC) | कम C₃A | सल्फेट युक्त मृदा, समुद्री व सीवेज कार्य |
| पोर्टलैंड पोज़ोलाना (PPC) | फ्लाई ऐश या निस्तप्त मृत्तिका | जलीय संरचनाएँ, भारी कंक्रीट, टिकाऊपन |
| पोर्टलैंड स्लैग (PSC) | दानेदार वात्या भट्टी धातुमल | समुद्री कार्य, कम ऊष्मा |
| सफ़ेद सीमेंट | अति न्यून आयरन ऑक्साइड | वास्तु सज्जा |

## प्रयोगशाला परीक्षण
1. **सूक्ष्मता**: ब्लेन वायु-पारगम्यता विधि (विशिष्ट पृष्ठ) या 90 µm छलनी अवशेष से। अधिक महीन सीमेंट = तेज़ जलयोजन व प्रारंभिक सामर्थ्य।
2. **मानक (सामान्य) सुसंगतता**: 10 mm प्लंजर वाला वीकैट उपकरण। वह जल प्रतिशत जिस पर प्लंजर साँचे के तल से 5–7 mm ऊपर रुके। सामान्य मान 26–33%।
3. **जमाव समय**: वीकैट उपकरण; प्रारंभिक जमाव हेतु 1 mm वर्गाकार सुई, अंतिम हेतु वलयाकार कॉलर वाली सुई। 0.85P जल से परीक्षण, जहाँ P मानक सुसंगतता है।
4. **अविकारिता**: ले-शातलिए उपकरण मुक्त चूने से प्रसार पकड़ता है; ऑटोक्लेव परीक्षण MgO से प्रसार पकड़ता है।
5. **संपीडन सामर्थ्य**: 1:3 मसाले के 70.6 mm घन, 3, 7 और 28 दिन पर परीक्षण।
`,
      examples: String.raw`
**प्रश्न।** सल्फेट युक्त मृदा के लिए उपयुक्त सीमेंट बनाने हेतु कौन-सा यौगिक घटाना चाहिए?

*उत्तर:* C₃A, क्योंकि सल्फेट जलयोजित C₃A से अभिक्रिया कर प्रसारी एट्रिंजाइट बनाते हैं।

**प्रश्न।** किसी सीमेंट की मानक सुसंगतता 30% है। 400 g सीमेंट के जमाव-समय परीक्षण में कितना जल लिया जाएगा?

$$0.85 \times 30\% = 25.5\% \Rightarrow 0.255 \times 400 = 102\ \text{g जल}$$
`,
      applications: String.raw`- **बाँध और मोटी राफ्ट** में तापीय दरारों से बचने हेतु अल्प ऊष्मा या PPC सीमेंट प्रयुक्त होता है।
- **सीवर, समुद्री कार्य और सल्फेट मृदा** में SRC (कम C₃A) या PSC चाहिए।
- **मरम्मत और प्रीकास्ट यार्ड** साँचे जल्दी हटाने हेतु शीघ्र कठोर होने वाला सीमेंट प्रयोग करते हैं।`,
      mistakes: String.raw`
- यह कहना कि C₂S प्रारंभिक सामर्थ्य देता है। यह **C₃S** है।
- ले-शातलिए (मुक्त चूना) और ऑटोक्लेव (मैग्नीशिया) परीक्षण में भ्रम।
- जमाव-समय परीक्षण में 0.85P की जगह P जल लेना।
- यह सोचना कि "53 ग्रेड" सूक्ष्मता दर्शाता है; यह MPa में 28-दिन संपीडन सामर्थ्य है।
`,
      tips: String.raw`- "**C₃S = जल्दी, C₂S = बाद में, C₃A = तत्क्षण व ऊष्मा**": तीन शब्दों में सार।
- जमाव समय सीमाएँ **30 मिनट / 600 मिनट**, अविकारिता **10 mm / 0.8%**: जोड़ियों में याद करें।
- ग्रेड संख्या (33, 43, 53) = MPa में 28-दिन सामर्थ्य।`,
      recap: String.raw`C₃S प्रारंभिक सामर्थ्य, C₂S बाद का सामर्थ्य, C₃A तत्क्षण जमाव व ऊष्मा, C₄AF रंग देता है। जिप्सम तत्क्षण जमाव रोकता है। मानक परीक्षण: सूक्ष्मता (ब्लेन), सुसंगतता व जमाव समय (वीकैट), अविकारिता (ले-शातलिए / ऑटोक्लेव), सामर्थ्य (70.6 mm घन, 1:3 मसाला)।`,
      checklist: ["मैं हर बोग यौगिक को उसकी भूमिका से मिला सकता हूँ", "मैं स्थल की स्थिति अनुसार सही सीमेंट चुन सकता हूँ", "मुझे जमाव समय व अविकारिता की सीमाएँ याद हैं", "मुझे सीमेंट सामर्थ्य हेतु घन का आकार व मिश्रण याद है"],
    },
  },

  // ───────────── CPM / PERT ─────────────
  "cpm-pert-floats": {
    intro: String.raw`Every construction project is a network of activities, some of which can slip without delaying completion and some of which cannot. CPM and PERT find the **critical path**, the **float** of each activity, and (with PERT) the **probability** of finishing on time.`,
    objectives: ["Compute PERT expected time, σ and variance", "Do forward and backward passes", "Calculate total, free and independent float", "Choose which activity to crash first"],
    prerequisites: ["Basic project scheduling terms (activity, event, duration)"],
    applications: String.raw`- **Site planning**: knowing the critical path tells the engineer which activities need extra supervision and resources.
- **Delay claims**: float determines whether a delay to one activity actually delays the project.
- **Crashing**: choosing the cheapest way to finish early (overtime, extra crew) on critical activities only.`,
    tips: String.raw`- $t_e = (t_o + 4t_m + t_p)/6$ is the single most asked formula; practise until it takes 10 seconds.
- Project variance = **sum of variances** of critical activities; project σ = its square root.
- Critical path = **longest** path = zero total float.`,
    recap: String.raw`PERT uses three time estimates and a β-distribution; CPM uses one deterministic time and supports crashing. Floats: TF = LS − ES, FF = ES(succ) − EF, IF = ES(succ) − LF(pred) − t. Crash the critical activity with the lowest cost slope.`,
    hi: {
      title: "CPM, PERT एवं फ्लोट",
      summary: "नेटवर्क की मूल बातें, PERT समय अनुमान, क्रांतिक पथ, और कुल, मुक्त व स्वतंत्र फ्लोट की गणना।",
      intro: String.raw`हर निर्माण परियोजना गतिविधियों का एक नेटवर्क है, जिनमें से कुछ खिसक सकती हैं बिना परियोजना में देरी के, और कुछ नहीं। CPM और PERT **क्रांतिक पथ**, हर गतिविधि का **फ्लोट**, और (PERT में) समय पर पूरा होने की **प्रायिकता** ज्ञात करते हैं।`,
      objectives: ["PERT प्रत्याशित समय, σ व प्रसरण निकालना", "अग्र व पश्च पास करना", "कुल, मुक्त व स्वतंत्र फ्लोट निकालना", "पहले किस गतिविधि को क्रैश करें, यह चुनना"],
      prerequisites: ["परियोजना अनुसूचन के मूल शब्द (गतिविधि, घटना, अवधि)"],
      shortNotes: String.raw`
- PERT प्रत्याशित समय: $t_e = \dfrac{t_o + 4t_m + t_p}{6}$, मानक विचलन $\sigma = \dfrac{t_p - t_o}{6}$।
- PERT **घटना-उन्मुख** व प्रायिकतात्मक (β-वितरण) है। CPM **गतिविधि-उन्मुख** व निर्धारणात्मक है।
- कुल फ्लोट: $TF = LS - ES = LF - EF$।
- मुक्त फ्लोट: $FF = ES_{\text{उत्तरवर्ती}} - EF$ (अर्थात TF − शीर्ष स्लैक)।
- स्वतंत्र फ्लोट: $IF = ES_{\text{उत्तरवर्ती}} - LF_{\text{पूर्ववर्ती}} - t$।
- क्रांतिक पथ पर **कुल फ्लोट शून्य** होता है और यह नेटवर्क का **सबसे लंबा** पथ है।
- क्रैशिंग हेतु लागत ढलान $= \dfrac{C_c - C_n}{T_n - T_c}$। न्यूनतम लागत ढलान वाली क्रांतिक गतिविधि को पहले क्रैश करें।
`,
      body: String.raw`
## नेटवर्क के शब्द
- **गतिविधि**: समय व संसाधन लेने वाला कार्य (AOA नेटवर्क में तीर)।
- **घटना**: गतिविधियों का आरंभ या अंत (नोड)।
- **डमी**: केवल तर्क दिखाने हेतु शून्य-अवधि गतिविधि।
- **शीघ्रतम आरंभ (ES)**: अग्र पास से। **विलंबतम समाप्ति (LF)**: पश्च पास से।

## PERT त्रि-समय अनुमान
$$t_e = \frac{t_o + 4t_m + t_p}{6}, \qquad \sigma = \frac{t_p - t_o}{6}, \qquad \text{प्रसरण} = \sigma^2$$

परियोजना के लिए क्रांतिक गतिविधियों के **प्रसरण** (मानक विचलन नहीं) जोड़ें। फिर

$$Z = \frac{T_s - T_e}{\sigma_{परियोजना}}$$

से निर्धारित समय $T_s$ तक परियोजना पूरी होने की प्रायिकता मिलती है।

## फ्लोट
| फ्लोट | सूत्र | अर्थ |
|---|---|---|
| कुल फ्लोट | $LS - ES$ | परियोजना में देरी किए बिना संभव विलंब |
| मुक्त फ्लोट | $ES_{उत्तर} - EF$ | अगली गतिविधि में देरी किए बिना संभव विलंब |
| स्वतंत्र फ्लोट | $ES_{उत्तर} - LF_{पूर्व} - t$ | सबसे खराब स्थिति में भी उपलब्ध फ्लोट |
| व्यतिकारी फ्लोट | $TF - FF$ | शीर्ष-घटना स्लैक के बराबर |

सदा $FF \le TF$ और $IF \le FF$।

## CPM बनाम PERT
| CPM | PERT |
|---|---|
| गतिविधि-उन्मुख | घटना-उन्मुख |
| एक समय अनुमान | तीन समय अनुमान |
| निर्धारणात्मक | प्रायिकतात्मक |
| पुनरावृत्त कार्य (निर्माण) हेतु | नई अनुसंधान-प्रकार परियोजनाओं हेतु |
| समय–लागत संतुलन (क्रैशिंग) | अनिश्चितता विश्लेषण |
`,
      examples: String.raw`
**उदाहरण।** किसी गतिविधि का आशावादी समय 4 दिन, सर्वाधिक संभावित 6 दिन और निराशावादी 14 दिन है।

$$t_e = \frac{4 + 4(6) + 14}{6} = \frac{42}{6} = 7\ \text{दिन}, \qquad \sigma = \frac{14-4}{6} = 1.67\ \text{दिन}, \qquad \sigma^2 = 2.78$$

**उदाहरण।** एक गतिविधि का ES = 5, अवधि 4, LF = 15। उसकी उत्तरवर्ती गतिविधि शीघ्रतम दिन 11 पर शुरू होती है।

$$TF = LF - (ES + t) = 15 - 9 = 6, \qquad FF = 11 - 9 = 2$$
`,
      applications: String.raw`- **स्थल नियोजन**: क्रांतिक पथ बताता है कि किन गतिविधियों पर अतिरिक्त पर्यवेक्षण व संसाधन चाहिए।
- **विलंब दावे**: फ्लोट तय करता है कि किसी गतिविधि की देरी वास्तव में परियोजना को देर करती है या नहीं।
- **क्रैशिंग**: केवल क्रांतिक गतिविधियों पर जल्दी पूरा करने का सबसे सस्ता तरीका (ओवरटाइम, अतिरिक्त दल) चुनना।`,
      mistakes: String.raw`
- क्रांतिक गतिविधियों के प्रसरण की जगह मानक विचलन जोड़ना।
- सबसे छोटे पथ को क्रांतिक कहना; क्रांतिक पथ **सबसे लंबा** होता है।
- अक्रांतिक गतिविधि को क्रैश करना, जिससे परियोजना छोटी नहीं होती।
- मुक्त और कुल फ्लोट की परिभाषाएँ उलट देना।
`,
      tips: String.raw`- $t_e = (t_o + 4t_m + t_p)/6$ सबसे अधिक पूछा जाने वाला सूत्र है; इतना अभ्यास करें कि 10 सेकंड लगें।
- परियोजना प्रसरण = क्रांतिक गतिविधियों के **प्रसरणों का योग**; परियोजना σ = उसका वर्गमूल।
- क्रांतिक पथ = **सबसे लंबा** पथ = शून्य कुल फ्लोट।`,
      recap: String.raw`PERT तीन समय अनुमान व β-वितरण लेता है; CPM एक निर्धारणात्मक समय लेता है और क्रैशिंग की सुविधा देता है। फ्लोट: TF = LS − ES, FF = ES(उत्तर) − EF, IF = ES(उत्तर) − LF(पूर्व) − t। न्यूनतम लागत ढलान वाली क्रांतिक गतिविधि को क्रैश करें।`,
      checklist: ["मैं किसी गतिविधि का te, σ और प्रसरण निकाल सकता हूँ", "मैं अग्र व पश्च पास कर सकता हूँ", "मैं TF, FF और IF निकाल सकता हूँ", "मुझे CPM व PERT के अंतर पता हैं", "मुझे पता है कि पहले किस गतिविधि को क्रैश करना है"],
    },
  },
};
