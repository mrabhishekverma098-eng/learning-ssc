import type { SeedLesson } from "../types.ts";

// Sprint 1 · Soil Mechanics: original bilingual lessons. Every numerical was worked by hand.

export const soilLessons: SeedLesson[] = [
  // ───────────────────────── Index properties & classification ─────────────────────────
  {
    topic: "soil-classification",
    slug: "index-properties-soil-classification",
    difficulty: "beginner",
    minutes: 35,
    title: "Index Properties & Soil Classification (IS and USCS)",
    summary: "Grain-size gradation (Cu, Cc), Atterberg limits and consistency indices, activity and sensitivity, and how the IS and Unified systems assign symbols like SW, CL or CI.",
    intro: String.raw`Before designing anything on soil, an engineer must *name* it. Index properties, gradation for coarse soils and plasticity for fine soils, let us classify soil quickly and predict its behaviour. SSC asks direct formula questions here as well as "what is the group symbol?" questions.`,
    objectives: ["Compute Cu and Cc and judge gradation", "Define LL, PL, SL and the PI, LI and CI", "Use the A-line and the plasticity chart", "Assign IS / USCS group symbols"],
    prerequisites: ["Phase relationships (water content)"],
    shortNotes: String.raw`
- $C_u = D_{60}/D_{10}$, $C_c = D_{30}^2/(D_{60}D_{10})$. Well graded: **gravel $C_u > 4$, sand $C_u > 6$**, and $1 \le C_c \le 3$.
- $PI = LL - PL$; liquidity index $LI = (w - PL)/PI$; consistency index $CI = (LL - w)/PI$, so $LI + CI = 1$.
- Activity $A = PI/(\%\ \text{clay} < 2\,\mu m)$; sensitivity $S_t = q_u(\text{undisturbed})/q_u(\text{remoulded})$.
- A-line: $PI = 0.73(LL - 20)$. Above it are clays (C); below it, silts (M) and organic soils (O).
- IS (IS 1498) compressibility: **L < 35, I 35–50, H > 50** (LL). USCS uses only L/H at LL = 50.
- Coarse-grained if more than 50% is retained on the **75 µm** sieve; gravel vs sand split at **4.75 mm**.
`,
    body: String.raw`
## Grain-size analysis
**Sieve analysis** is used for particles coarser than 75 µm; the **hydrometer** (based on Stokes' law) for finer ones. The particle-size distribution curve gives $D_{10}$ (effective size), $D_{30}$ and $D_{60}$.

$$C_u = \frac{D_{60}}{D_{10}}, \qquad C_c = \frac{D_{30}^2}{D_{60}\,D_{10}}$$

- **Well graded** (W): a wide range of sizes. Gravel needs $C_u > 4$, sand $C_u > 6$, and both need $1 \le C_c \le 3$.
- **Poorly graded** (P): uniform sizes, or **gap graded** (some sizes missing).

## Atterberg limits (consistency of fine soils)
| Limit | Meaning | Test |
|---|---|---|
| Liquid limit (LL) | Changes from plastic to liquid | Casagrande: groove closes 12.7 mm at **25 blows**; or cone penetration of 20 mm |
| Plastic limit (PL) | Changes from semi-solid to plastic | Thread crumbles at **3 mm** diameter |
| Shrinkage limit (SL) | Below it, drying causes no further volume reduction | Mercury displacement |

**Indices:**
$$PI = LL - PL,\qquad LI = \frac{w - PL}{PI},\qquad CI = \frac{LL - w}{PI}$$

$LI < 0$ means semi-solid; $0$–$1$ plastic; $> 1$ liquid (sensitive, quick clays).

**Activity** ($A$) tells which clay mineral dominates: kaolinite < 0.75 (inactive), illite 0.75–1.25 (normal), montmorillonite > 1.25 (active, highly expansive).

**Sensitivity** measures strength loss on remoulding; quick clays can exceed 16.

## Indian Standard classification (IS 1498)
1. **Coarse-grained** (more than 50% retained on 75 µm): **G** if most of the coarse fraction is retained on 4.75 mm, otherwise **S**. Add W/P for clean soils (less than 5% fines), or M/C for more than 12% fines.
2. **Fine-grained** (more than 50% passes 75 µm): use the **plasticity chart**.
   - Above the A-line, $PI = 0.73(LL - 20)$: **C** (clay); below it: **M** (silt) or **O** (organic).
   - Compressibility by LL: **L** (< 35), **I** (35–50), **H** (> 50).
3. Highly organic soil is **Pt** (peat).

**USCS** is the same idea but uses only **L/H with the boundary at LL = 50** (no "I").
`,
    examples: String.raw`
**Example 1: gradation.** $D_{10}$ = 0.1 mm, $D_{30}$ = 0.3 mm, $D_{60}$ = 0.9 mm for a sand.

$$C_u = \frac{0.9}{0.1} = 9, \qquad C_c = \frac{0.3^2}{0.9 \times 0.1} = 1.0 \quad\Rightarrow\quad \text{well graded (SW)}$$

**Example 2: indices.** LL = 45%, PL = 25%, natural water content 35%.

$$PI = 20\%,\qquad LI = \frac{35 - 25}{20} = 0.5,\qquad CI = \frac{45 - 35}{20} = 0.5$$

**Example 3: plasticity chart.** For the soil above, the A-line value at LL = 45 is $0.73(45 - 20) = 18.25$. Since PI = 20 lies above it and LL is between 35 and 50, the IS symbol is **CI** (clay of intermediate compressibility). In USCS it is **CL**.
`,
    applications: String.raw`
- **Subgrade selection** for roads: well-graded gravels and sands are preferred; high-plasticity clays (CH) swell and shrink.
- **Expansive (black cotton) soils**, rich in montmorillonite with high activity, need special foundations such as under-reamed piles.
- **Filter design** behind retaining walls and dams uses $D_{15}$ and $D_{85}$ from the gradation curve.
`,
    mistakes: String.raw`
- Using $C_u > 6$ for gravel. Gravel needs only $C_u > 4$.
- Reversing LI and CI: LI uses $(w - PL)$, CI uses $(LL - w)$.
- Using the USCS boundary (50) for IS compressibility, which has three bands: 35 and 50.
- Forgetting that the A-line is $0.73(LL - 20)$, not $0.73\,LL$.
`,
    tips: String.raw`
- $LI + CI = 1$ always. If one is given, the other is free.
- Group symbols are **two letters**: main type (G, S, M, C, O) followed by gradation (W, P) or plasticity (L, I, H).
- Sieve 75 µm splits coarse and fine; 4.75 mm splits gravel and sand. These two numbers appear constantly.
`,
    recap: String.raw`Coarse soils are classified by gradation ($C_u$, $C_c$); fine soils by Atterberg limits on the plasticity chart (A-line $0.73(LL-20)$; L/I/H in IS). PI, LI, CI, activity and sensitivity describe consistency and behaviour.`,
    checklist: ["I can compute Cu and Cc and decide W or P", "I can define LL, PL and SL and their tests", "I can compute PI, LI and CI", "I can locate a soil on the plasticity chart", "I can give the IS group symbol"],
    hi: {
      title: "सूचकांक गुण एवं मृदा वर्गीकरण (IS एवं USCS)",
      summary: "कण-आकार श्रेणीकरण (Cu, Cc), एटरबर्ग सीमाएँ व सुसंगतता सूचकांक, सक्रियता व संवेदनशीलता, और IS तथा यूनिफाइड प्रणालियाँ SW, CL या CI जैसे प्रतीक कैसे देती हैं।",
      intro: String.raw`मृदा पर कुछ भी अभिकल्पित करने से पहले अभियंता को उसका *नाम* देना होता है। सूचकांक गुण — मोटी मृदा के लिए श्रेणीकरण और महीन मृदा के लिए सुघट्यता — से हम मृदा को शीघ्र वर्गीकृत कर उसके व्यवहार का अनुमान लगाते हैं। SSC यहाँ सीधे सूत्र प्रश्न और "समूह प्रतीक क्या है?" प्रकार के प्रश्न पूछता है।`,
      objectives: ["Cu व Cc निकालकर श्रेणीकरण तय करना", "LL, PL, SL तथा PI, LI व CI की परिभाषा", "A-रेखा व सुघट्यता चार्ट का प्रयोग", "IS / USCS समूह प्रतीक देना"],
      prerequisites: ["प्रावस्था संबंध (जल अंश)"],
      shortNotes: String.raw`
- $C_u = D_{60}/D_{10}$, $C_c = D_{30}^2/(D_{60}D_{10})$। सुश्रेणीकृत: **बजरी $C_u > 4$, बालू $C_u > 6$**, तथा $1 \le C_c \le 3$।
- $PI = LL - PL$; द्रवता सूचकांक $LI = (w - PL)/PI$; सुसंगतता सूचकांक $CI = (LL - w)/PI$, अतः $LI + CI = 1$।
- सक्रियता $A = PI/(\%\ \text{मृत्तिका} < 2\,\mu m)$; संवेदनशीलता $S_t = q_u(\text{अविक्षुब्ध})/q_u(\text{पुनर्ढलित})$।
- A-रेखा: $PI = 0.73(LL - 20)$। इसके ऊपर मृत्तिका (C); नीचे गाद (M) व कार्बनिक मृदा (O)।
- IS (IS 1498) संपीड्यता: **L < 35, I 35–50, H > 50** (LL)। USCS केवल LL = 50 पर L/H प्रयोग करता है।
- **75 µm** छलनी पर 50% से अधिक रुके तो मोटे कण वाली; बजरी व बालू का विभाजन **4.75 mm** पर।
`,
      body: String.raw`
## कण-आकार विश्लेषण
75 µm से मोटे कणों हेतु **छलनी विश्लेषण**; महीन कणों हेतु **हाइड्रोमीटर** (स्टोक्स नियम पर आधारित)। कण-आकार वितरण वक्र से $D_{10}$ (प्रभावी आकार), $D_{30}$ और $D_{60}$ मिलते हैं।

$$C_u = \frac{D_{60}}{D_{10}}, \qquad C_c = \frac{D_{30}^2}{D_{60}\,D_{10}}$$

- **सुश्रेणीकृत** (W): आकारों की विस्तृत परास। बजरी हेतु $C_u > 4$, बालू हेतु $C_u > 6$, और दोनों हेतु $1 \le C_c \le 3$।
- **अल्पश्रेणीकृत** (P): एकसमान आकार, या **अंतराल-श्रेणीकृत** (कुछ आकार अनुपस्थित)।

## एटरबर्ग सीमाएँ (महीन मृदा की सुसंगतता)
| सीमा | अर्थ | परीक्षण |
|---|---|---|
| द्रव सीमा (LL) | सुघट्य से द्रव अवस्था में परिवर्तन | कासाग्रांडे: **25 प्रहार** पर खाँचा 12.7 mm बंद; या शंकु वेधन 20 mm |
| सुघट्य सीमा (PL) | अर्ध-ठोस से सुघट्य में परिवर्तन | धागा **3 mm** व्यास पर टूटता है |
| संकुचन सीमा (SL) | इसके नीचे सूखने पर आयतन और नहीं घटता | पारा विस्थापन |

**सूचकांक:**
$$PI = LL - PL,\qquad LI = \frac{w - PL}{PI},\qquad CI = \frac{LL - w}{PI}$$

$LI < 0$ अर्ध-ठोस; $0$–$1$ सुघट्य; $> 1$ द्रव (संवेदनशील, क्विक मृत्तिका)।

**सक्रियता** ($A$) बताती है कि कौन-सा मृत्तिका खनिज प्रमुख है: केओलिनाइट < 0.75 (निष्क्रिय), इलाइट 0.75–1.25 (सामान्य), मॉन्टमोरिलोनाइट > 1.25 (सक्रिय, अति प्रसारी)।

**संवेदनशीलता** पुनर्ढलन पर सामर्थ्य की हानि मापती है; क्विक मृत्तिका में यह 16 से अधिक हो सकती है।

## भारतीय मानक वर्गीकरण (IS 1498)
1. **मोटे कण वाली** (75 µm पर 50% से अधिक रुके): मोटे अंश का अधिकांश 4.75 mm पर रुके तो **G**, अन्यथा **S**। स्वच्छ मृदा (5% से कम महीन) हेतु W/P जोड़ें, या 12% से अधिक महीन हेतु M/C।
2. **महीन कण वाली** (75 µm से 50% से अधिक निकले): **सुघट्यता चार्ट** का प्रयोग करें।
   - A-रेखा $PI = 0.73(LL - 20)$ के ऊपर: **C** (मृत्तिका); नीचे: **M** (गाद) या **O** (कार्बनिक)।
   - LL से संपीड्यता: **L** (< 35), **I** (35–50), **H** (> 50)।
3. अति कार्बनिक मृदा **Pt** (पीट) है।

**USCS** यही विचार है पर केवल **LL = 50 पर L/H** सीमा प्रयोग करता है ("I" नहीं)।
`,
      examples: String.raw`
**उदाहरण 1: श्रेणीकरण।** एक बालू के लिए $D_{10}$ = 0.1 mm, $D_{30}$ = 0.3 mm, $D_{60}$ = 0.9 mm।

$$C_u = \frac{0.9}{0.1} = 9, \qquad C_c = \frac{0.3^2}{0.9 \times 0.1} = 1.0 \quad\Rightarrow\quad \text{सुश्रेणीकृत (SW)}$$

**उदाहरण 2: सूचकांक।** LL = 45%, PL = 25%, प्राकृतिक जल अंश 35%।

$$PI = 20\%,\qquad LI = \frac{35 - 25}{20} = 0.5,\qquad CI = \frac{45 - 35}{20} = 0.5$$

**उदाहरण 3: सुघट्यता चार्ट।** उपरोक्त मृदा के लिए LL = 45 पर A-रेखा मान $0.73(45 - 20) = 18.25$ है। चूँकि PI = 20 इसके ऊपर है और LL 35 व 50 के बीच है, IS प्रतीक **CI** (मध्यम संपीड्यता की मृत्तिका) है। USCS में यह **CL** है।
`,
      applications: String.raw`
- सड़कों हेतु **अधःस्तर चयन**: सुश्रेणीकृत बजरी व बालू वरीय हैं; अति सुघट्य मृत्तिका (CH) फूलती व सिकुड़ती है।
- मॉन्टमोरिलोनाइट-प्रधान, अधिक सक्रियता वाली **प्रसारी (काली कपास) मृदा** हेतु अंडर-रीम्ड पाइल जैसी विशेष नींव चाहिए।
- प्रतिधारक दीवारों व बाँधों के पीछे **फ़िल्टर अभिकल्पन** श्रेणीकरण वक्र के $D_{15}$ व $D_{85}$ से होता है।
`,
      mistakes: String.raw`
- बजरी हेतु $C_u > 6$ लेना; बजरी के लिए केवल $C_u > 4$ चाहिए।
- LI व CI उलट देना: LI में $(w - PL)$, CI में $(LL - w)$।
- IS संपीड्यता हेतु USCS सीमा (50) लेना; IS में तीन पट्टियाँ हैं: 35 व 50।
- A-रेखा को $0.73(LL - 20)$ के बजाय $0.73\,LL$ मानना।
`,
      tips: String.raw`
- सदा $LI + CI = 1$; एक दिया हो तो दूसरा मुफ़्त।
- समूह प्रतीक **दो अक्षर** के होते हैं: मुख्य प्रकार (G, S, M, C, O) फिर श्रेणीकरण (W, P) या सुघट्यता (L, I, H)।
- 75 µm छलनी मोटी व महीन को अलग करती है; 4.75 mm बजरी व बालू को। ये दो संख्याएँ बार-बार आती हैं।
`,
      recap: String.raw`मोटी मृदा श्रेणीकरण ($C_u$, $C_c$) से और महीन मृदा सुघट्यता चार्ट पर एटरबर्ग सीमाओं (A-रेखा $0.73(LL-20)$; IS में L/I/H) से वर्गीकृत होती है। PI, LI, CI, सक्रियता व संवेदनशीलता सुसंगतता व व्यवहार बताते हैं।`,
      checklist: ["मैं Cu व Cc निकालकर W या P तय कर सकता हूँ", "मैं LL, PL व SL तथा उनके परीक्षण बता सकता हूँ", "मैं PI, LI व CI निकाल सकता हूँ", "मैं सुघट्यता चार्ट पर मृदा की स्थिति बता सकता हूँ", "मैं IS समूह प्रतीक दे सकता हूँ"],
    },
  },

  // ───────────────────────── Permeability & seepage ─────────────────────────
  {
    topic: "soil-permeability",
    slug: "permeability-seepage-flow-nets",
    difficulty: "intermediate",
    minutes: 40,
    title: "Permeability, Seepage & Flow Nets",
    summary: "Darcy's law, laboratory permeability tests, layered soils, flow nets for 2-D seepage, uplift pressure, piping, seepage force and capillary rise.",
    intro: String.raw`Water flowing through soil controls how fast a foundation trench fills, how much water leaks under a dam, and whether the downstream soil "boils". Darcy's law plus the flow net answer all three.`,
    objectives: ["Apply Darcy's law and distinguish discharge and seepage velocity", "Compute k from constant- and falling-head tests", "Find equivalent k of layered soils", "Compute seepage from a flow net and check for piping"],
    prerequisites: ["Phase relationships (porosity)", "Basic hydraulics (head)"],
    shortNotes: String.raw`
- Darcy: $v = k\,i$, $Q = kiA$; seepage velocity $v_s = v/n$ (always greater than $v$).
- Constant head (coarse soils): $k = \dfrac{QL}{Aht}$. Falling head (fine soils): $k = 2.303\dfrac{aL}{At}\log_{10}\dfrac{h_1}{h_2}$.
- Hazen: $k = C\,D_{10}^2$ ($C \approx 100$, $k$ in cm/s, $D_{10}$ in cm).
- Layers: horizontal $k_h = \dfrac{\sum k_iH_i}{\sum H_i}$; vertical $k_v = \dfrac{\sum H_i}{\sum H_i/k_i}$; always $k_h > k_v$.
- Flow net seepage: $q = kH\dfrac{N_f}{N_d}$ per unit width.
- Critical gradient $i_c = \dfrac{G-1}{1+e} \approx 1$; seepage force per unit volume $= i\,\gamma_w$.
`,
    body: String.raw`
## Darcy's law
For laminar flow through soil, the discharge velocity is proportional to the hydraulic gradient:

$$v = k\,i, \qquad i = \frac{\Delta h}{L}, \qquad Q = k\,i\,A$$

$v$ is calculated on the **whole** cross-section. Water actually moves only through the pores, so the **seepage velocity** is $v_s = v/n$.

Typical $k$ (cm/s): gravel more than 1; clean sand $10^{-1}$ to $10^{-3}$; silt $10^{-3}$ to $10^{-5}$; clay less than $10^{-7}$.

**Factors affecting k:** grain size ($k \propto D_{10}^2$), void ratio, soil structure, degree of saturation (entrapped air lowers it), and fluid viscosity (warmer water flows more easily).

## Laboratory tests
| Test | Suitable for | Formula |
|---|---|---|
| Constant head | Coarse soils (high k) | $k = \dfrac{QL}{Aht}$ |
| Falling (variable) head | Fine soils (low k) | $k = 2.303\dfrac{aL}{At}\log_{10}\dfrac{h_1}{h_2}$ |

Field methods are pumping-out and pumping-in tests.

## Stratified soils
- Flow **parallel** to the layers: $k_h = \dfrac{\sum k_i H_i}{\sum H_i}$ (weighted average)
- Flow **perpendicular** to the layers: $k_v = \dfrac{\sum H_i}{\sum (H_i/k_i)}$ (governed by the least permeable layer)

## Two-dimensional seepage and flow nets
For steady flow in isotropic soil, head satisfies Laplace's equation. Its graphical solution is the **flow net**: flow lines and equipotential lines crossing at right angles to form "curvilinear squares".

$$q = k\,H\,\frac{N_f}{N_d}$$

where $H$ is the total head loss, $N_f$ the number of flow channels and $N_d$ the number of equipotential drops.

**Uplift pressure** at a point below a structure is $u = \gamma_w \times$ (pressure head at that point), read from the flow net.

## Piping, quicksand and seepage force
Upward flow reduces the effective stress. Soil grains are lifted (a **boil**) when the exit gradient reaches the critical gradient:

$$i_c = \frac{G - 1}{1 + e} \approx 1$$

Erosion that progresses backwards is **piping**. The **seepage force** per unit volume of soil is $j = i\,\gamma_w$, acting in the direction of flow. Typical factors of safety against piping are 3–4.

## Capillarity
Water rises in fine pores above the water table, creating **negative** pore pressure (suction) and increasing effective stress. Capillary rise is much larger in fine soils: Hazen's estimate is $h_c = C/(e\,D_{10})$.
`,
    examples: String.raw`
**Example 1: falling-head test.** $a$ = 1 cm², $A$ = 50 cm², $L$ = 10 cm; head falls from 50 cm to 25 cm in 300 s.

$$k = 2.303 \times \frac{1 \times 10}{50 \times 300}\log_{10}\frac{50}{25} = 1.535\times10^{-3}\times 0.301 = 4.62\times10^{-4}\ \text{cm/s}$$

**Example 2: flow net.** $k = 5\times10^{-6}$ m/s, head difference 6 m, $N_f$ = 4, $N_d$ = 12.

$$q = 5\times10^{-6} \times 6 \times \frac{4}{12} = 1.0\times10^{-5}\ \text{m}^3/\text{s per m} = 0.864\ \text{m}^3/\text{day per m}$$

**Example 3: layered soil.** Two layers, 2 m with $k = 10^{-4}$ cm/s and 2 m with $k = 10^{-6}$ cm/s.

$$k_h = \frac{2(10^{-4}) + 2(10^{-6})}{4} = 5.05\times10^{-5},\qquad k_v = \frac{4}{2/10^{-4} + 2/10^{-6}} = 1.98\times10^{-6}\ \text{cm/s}$$
`,
    applications: String.raw`
- **Dewatering** of excavations and sizing of sump pumps.
- **Seepage under weirs and dams**: flow nets give leakage, uplift on the floor, and exit gradient (piping check). Khosla's theory in irrigation builds on this.
- **Filters and drains** behind retaining walls relieve water pressure.
`,
    mistakes: String.raw`
- Using the discharge velocity as the seepage velocity. $v_s = v/n$ is larger.
- Using the falling-head formula without the 2.303 when using $\log_{10}$ (or with it when using ln).
- Averaging $k$ arithmetically for vertical flow. Use the harmonic form.
- Thinking quicksand is a type of soil. It's a **condition** caused by upward flow.
`,
    tips: String.raw`
- In layered soils, $k_h$ is dominated by the **most** permeable layer and $k_v$ by the **least** permeable layer.
- $i_c \approx 1$ for most soils ($G \approx 2.65$, $e \approx 0.65$).
- Flow net questions usually need just $q = kH N_f/N_d$; check whether the answer wants per second or per day.
`,
    recap: String.raw`Darcy's law $v = ki$ (seepage velocity $v/n$); constant head for sands, falling head for clays; $k_h > k_v$ in layered soil. Flow nets give $q = kHN_f/N_d$ and uplift; piping starts when the exit gradient reaches $i_c = (G-1)/(1+e) \approx 1$.`,
    checklist: ["I can apply Darcy's law and find seepage velocity", "I can choose and use constant- or falling-head formulas", "I can compute kh and kv for layers", "I can compute seepage from a flow net", "I can check for piping using the critical gradient"],
    hi: {
      title: "पारगम्यता, रिसाव एवं प्रवाह जाल",
      summary: "डार्सी नियम, प्रयोगशाला पारगम्यता परीक्षण, स्तरित मृदा, द्वि-विमीय रिसाव हेतु प्रवाह जाल, उत्थापन दाब, पाइपिंग, रिसाव बल और केशिकीय उत्थान।",
      intro: String.raw`मृदा से बहता जल तय करता है कि नींव की खाई कितनी तेज़ी से भरेगी, बाँध के नीचे से कितना जल रिसेगा, और क्या अनुप्रवाह की मृदा "उबलने" लगेगी। डार्सी नियम और प्रवाह जाल तीनों का उत्तर देते हैं।`,
      objectives: ["डार्सी नियम लगाना तथा निस्सरण व रिसाव वेग में अंतर", "स्थिर व गिरते शीर्ष परीक्षणों से k निकालना", "स्तरित मृदा की तुल्य k ज्ञात करना", "प्रवाह जाल से रिसाव निकालना व पाइपिंग की जाँच"],
      prerequisites: ["प्रावस्था संबंध (सरंध्रता)", "मूल द्रवचालिकी (शीर्ष)"],
      shortNotes: String.raw`
- डार्सी: $v = k\,i$, $Q = kiA$; रिसाव वेग $v_s = v/n$ (सदा $v$ से अधिक)।
- स्थिर शीर्ष (मोटी मृदा): $k = \dfrac{QL}{Aht}$। गिरता शीर्ष (महीन मृदा): $k = 2.303\dfrac{aL}{At}\log_{10}\dfrac{h_1}{h_2}$।
- हैज़न: $k = C\,D_{10}^2$ ($C \approx 100$, $k$ cm/s में, $D_{10}$ cm में)।
- परतें: क्षैतिज $k_h = \dfrac{\sum k_iH_i}{\sum H_i}$; ऊर्ध्वाधर $k_v = \dfrac{\sum H_i}{\sum H_i/k_i}$; सदा $k_h > k_v$।
- प्रवाह जाल से रिसाव: $q = kH\dfrac{N_f}{N_d}$ प्रति इकाई चौड़ाई।
- क्रांतिक प्रवणता $i_c = \dfrac{G-1}{1+e} \approx 1$; प्रति इकाई आयतन रिसाव बल $= i\,\gamma_w$।
`,
      body: String.raw`
## डार्सी नियम
मृदा में स्तरीय प्रवाह हेतु निस्सरण वेग द्रवीय प्रवणता के समानुपाती है:

$$v = k\,i, \qquad i = \frac{\Delta h}{L}, \qquad Q = k\,i\,A$$

$v$ **पूरी** अनुप्रस्थ काट पर गणित होता है। जल वास्तव में केवल छिद्रों से बहता है, अतः **रिसाव वेग** $v_s = v/n$।

सामान्य $k$ (cm/s): बजरी 1 से अधिक; स्वच्छ बालू $10^{-1}$ से $10^{-3}$; गाद $10^{-3}$ से $10^{-5}$; मृत्तिका $10^{-7}$ से कम।

**k को प्रभावित करने वाले कारक:** कण आकार ($k \propto D_{10}^2$), रिक्ति अनुपात, मृदा संरचना, संतृप्ति की कोटि (फँसी वायु इसे घटाती है), और तरल की श्यानता (गर्म जल अधिक आसानी से बहता है)।

## प्रयोगशाला परीक्षण
| परीक्षण | उपयुक्त | सूत्र |
|---|---|---|
| स्थिर शीर्ष | मोटी मृदा (अधिक k) | $k = \dfrac{QL}{Aht}$ |
| गिरता (परिवर्ती) शीर्ष | महीन मृदा (कम k) | $k = 2.303\dfrac{aL}{At}\log_{10}\dfrac{h_1}{h_2}$ |

क्षेत्र विधियाँ: पंपिंग-आउट और पंपिंग-इन परीक्षण।

## स्तरित मृदा
- परतों के **समांतर** प्रवाह: $k_h = \dfrac{\sum k_i H_i}{\sum H_i}$ (भारित औसत)
- परतों के **लंबवत** प्रवाह: $k_v = \dfrac{\sum H_i}{\sum (H_i/k_i)}$ (सबसे कम पारगम्य परत से नियंत्रित)

## द्वि-विमीय रिसाव एवं प्रवाह जाल
समदैशिक मृदा में स्थिर प्रवाह हेतु शीर्ष लाप्लास समीकरण को संतुष्ट करता है। इसका आलेखी हल **प्रवाह जाल** है: प्रवाह रेखाएँ और समविभव रेखाएँ समकोण पर काटकर "वक्ररेखीय वर्ग" बनाती हैं।

$$q = k\,H\,\frac{N_f}{N_d}$$

जहाँ $H$ कुल शीर्ष हानि, $N_f$ प्रवाह चैनलों की संख्या और $N_d$ समविभव पातों की संख्या है।

संरचना के नीचे किसी बिंदु पर **उत्थापन दाब** $u = \gamma_w \times$ (उस बिंदु पर दाब शीर्ष), जो प्रवाह जाल से पढ़ा जाता है।

## पाइपिंग, चल-बालू एवं रिसाव बल
ऊपर की ओर प्रवाह प्रभावी प्रतिबल घटाता है। निकास प्रवणता क्रांतिक प्रवणता तक पहुँचने पर मृदा कण ऊपर उठते हैं (**उबाल**):

$$i_c = \frac{G - 1}{1 + e} \approx 1$$

पीछे की ओर बढ़ता क्षरण **पाइपिंग** है। मृदा के प्रति इकाई आयतन **रिसाव बल** $j = i\,\gamma_w$, प्रवाह की दिशा में। पाइपिंग के विरुद्ध सामान्य सुरक्षा गुणांक 3–4 है।

## केशिकत्व
जल स्तर के ऊपर महीन छिद्रों में जल चढ़ता है, जिससे **ऋणात्मक** छिद्र दाब (चूषण) बनता है और प्रभावी प्रतिबल बढ़ता है। महीन मृदा में केशिकीय उत्थान बहुत अधिक होता है: हैज़न का अनुमान $h_c = C/(e\,D_{10})$।
`,
      examples: String.raw`
**उदाहरण 1: गिरता-शीर्ष परीक्षण।** $a$ = 1 cm², $A$ = 50 cm², $L$ = 10 cm; 300 s में शीर्ष 50 cm से 25 cm गिरता है।

$$k = 2.303 \times \frac{1 \times 10}{50 \times 300}\log_{10}\frac{50}{25} = 1.535\times10^{-3}\times 0.301 = 4.62\times10^{-4}\ \text{cm/s}$$

**उदाहरण 2: प्रवाह जाल।** $k = 5\times10^{-6}$ m/s, शीर्ष अंतर 6 m, $N_f$ = 4, $N_d$ = 12।

$$q = 5\times10^{-6} \times 6 \times \frac{4}{12} = 1.0\times10^{-5}\ \text{m}^3/\text{s प्रति m} = 0.864\ \text{m}^3/\text{दिन प्रति m}$$

**उदाहरण 3: स्तरित मृदा।** दो परतें: 2 m, $k = 10^{-4}$ cm/s तथा 2 m, $k = 10^{-6}$ cm/s।

$$k_h = \frac{2(10^{-4}) + 2(10^{-6})}{4} = 5.05\times10^{-5},\qquad k_v = \frac{4}{2/10^{-4} + 2/10^{-6}} = 1.98\times10^{-6}\ \text{cm/s}$$
`,
      applications: String.raw`
- उत्खनन का **जल निष्कासन** और संप पंपों का आकार।
- **वियर व बाँधों के नीचे रिसाव**: प्रवाह जाल से रिसाव, फर्श पर उत्थापन, और निकास प्रवणता (पाइपिंग जाँच) मिलती है। सिंचाई में खोसला का सिद्धांत इसी पर आधारित है।
- प्रतिधारक दीवारों के पीछे **फ़िल्टर व नालियाँ** जल दाब घटाती हैं।
`,
      mistakes: String.raw`
- निस्सरण वेग को रिसाव वेग मान लेना। $v_s = v/n$ बड़ा होता है।
- $\log_{10}$ लेते समय 2.303 छोड़ देना (या ln लेते समय जोड़ देना)।
- ऊर्ध्वाधर प्रवाह में $k$ का समांतर माध्य लेना; हरात्मक रूप प्रयोग करें।
- चल-बालू को मृदा का प्रकार मानना; यह ऊपर की ओर प्रवाह से उत्पन्न **स्थिति** है।
`,
      tips: String.raw`
- स्तरित मृदा में $k_h$ **सबसे अधिक** पारगम्य परत से और $k_v$ **सबसे कम** पारगम्य परत से नियंत्रित होता है।
- अधिकांश मृदाओं ($G \approx 2.65$, $e \approx 0.65$) हेतु $i_c \approx 1$।
- प्रवाह जाल प्रश्नों में प्रायः केवल $q = kH N_f/N_d$ चाहिए; देखें कि उत्तर प्रति सेकंड चाहिए या प्रति दिन।
`,
      recap: String.raw`डार्सी नियम $v = ki$ (रिसाव वेग $v/n$); बालू हेतु स्थिर शीर्ष, मृत्तिका हेतु गिरता शीर्ष; स्तरित मृदा में $k_h > k_v$। प्रवाह जाल से $q = kHN_f/N_d$ व उत्थापन मिलता है; निकास प्रवणता $i_c = (G-1)/(1+e) \approx 1$ तक पहुँचने पर पाइपिंग शुरू होती है।`,
      checklist: ["मैं डार्सी नियम लगाकर रिसाव वेग निकाल सकता हूँ", "मैं स्थिर या गिरते शीर्ष सूत्र चुनकर लगा सकता हूँ", "मैं परतों हेतु kh व kv निकाल सकता हूँ", "मैं प्रवाह जाल से रिसाव निकाल सकता हूँ", "मैं क्रांतिक प्रवणता से पाइपिंग की जाँच कर सकता हूँ"],
    },
  },

  // ───────────────────────── Effective stress & consolidation ─────────────────────────
  {
    topic: "soil-effective-stress-consolidation",
    slug: "effective-stress-consolidation",
    difficulty: "intermediate",
    minutes: 40,
    title: "Effective Stress, Quicksand & 1-D Consolidation",
    summary: "Terzaghi's principle σ′ = σ − u, the quicksand condition, consolidation settlement with Cc, and time rate of consolidation using cv and the time factor.",
    intro: String.raw`Soil grains carry load through their contacts; pore water simply pushes outward equally in all directions. **Effective stress** (the part carried by the skeleton) controls strength and settlement. When load is applied to saturated clay, the water must squeeze out before the skeleton takes the load: that slow process is **consolidation**.`,
    objectives: ["Compute total, pore and effective stress profiles", "Explain the quicksand condition", "Compute final consolidation settlement", "Find the time for a given degree of consolidation"],
    prerequisites: ["Unit weights (γsat, γ′)", "Permeability"],
    shortNotes: String.raw`
- $\sigma' = \sigma - u$. Below a static water table, $\sigma' = \gamma' z$.
- Upward seepage reduces $\sigma'$; at $i = i_c$, $\sigma' = 0$ (**quicksand**).
- Settlement (NC clay): $S = \dfrac{C_c H}{1+e_0}\log_{10}\dfrac{\sigma_0' + \Delta\sigma}{\sigma_0'}$; Skempton $C_c = 0.009(LL - 10)$.
- $m_v = a_v/(1+e_0)$; $S = m_v\,\Delta\sigma\,H$.
- $c_v = \dfrac{k}{m_v\gamma_w}$; time factor $T_v = \dfrac{c_v t}{d^2}$ with $d = H/2$ for **double** drainage.
- $T_{50} = 0.197$, $T_{90} = 0.848$; for $U \le 60\%$, $T_v = \dfrac{\pi}{4}U^2$.
- Time $\propto d^2$: single drainage takes **4×** as long as double drainage for the same layer.
`,
    body: String.raw`
## Terzaghi's effective stress principle
$$\sigma' = \sigma - u$$

- $\sigma$ (total stress) = weight of everything above: soil, water and surcharge.
- $u$ (pore water pressure) = $\gamma_w h_w$ for static water.
- Only $\sigma'$ changes volume and shear strength.

**Example profile:** with the water table at ground level, at depth $z$: $\sigma = \gamma_{sat}z$, $u = \gamma_w z$, so $\sigma' = (\gamma_{sat} - \gamma_w)z = \gamma' z$.

**Capillary zone:** above the water table, $u$ is negative, so $\sigma'$ is larger than $\sigma$.

## Seepage and the quicksand condition
With **upward** flow at gradient $i$, the effective stress at depth $z$ becomes $\sigma' = \gamma'z - i\gamma_w z$. It becomes zero when

$$i = i_c = \frac{\gamma'}{\gamma_w} = \frac{G-1}{1+e}$$

The soil then loses all strength. This is quicksand, a hydraulic **condition** most common in fine sands. Downward flow **increases** $\sigma'$.

## One-dimensional consolidation
**Terzaghi's assumptions:** the soil is saturated and homogeneous; water and grains are incompressible; flow and compression are one-dimensional (vertical); Darcy's law holds; $k$ and $m_v$ stay constant; the load is applied instantly.

**Spring analogy:** at the instant of loading the water carries all of $\Delta\sigma$ as **excess pore pressure**. As water drains, the load transfers to the skeleton and settlement occurs.

### Consolidation settlement
| Parameter | Meaning |
|---|---|
| $a_v = -\Delta e/\Delta\sigma'$ | coefficient of compressibility |
| $m_v = a_v/(1+e_0)$ | coefficient of volume compressibility |
| $C_c = \Delta e/\Delta\log\sigma'$ | compression index (slope of the e–log σ′ line) |

$$S = \frac{C_c H}{1 + e_0}\log_{10}\frac{\sigma_0' + \Delta\sigma}{\sigma_0'} \quad(\text{NC clay}) \qquad\text{or}\qquad S = m_v\,\Delta\sigma\,H$$

**Over-consolidation ratio** $OCR = \sigma_p'/\sigma_0'$. NC clay has OCR = 1; OC clay (OCR > 1) settles much less, along the flatter recompression index $C_r$.

### Time rate
$$c_v = \frac{k}{m_v\gamma_w}, \qquad T_v = \frac{c_v\,t}{d^2}$$

$d$ is the **drainage path**: $H/2$ if both faces drain, $H$ if only one does.

| Degree of consolidation U | 50% | 90% |
|---|---|---|
| Time factor $T_v$ | 0.197 | 0.848 |

For $U \le 60\%$: $T_v = \dfrac{\pi}{4}U^2$.
`,
    examples: String.raw`
**Example 1: effective stress.** Saturated soil, $\gamma_{sat}$ = 20 kN/m³, water table at the surface. At 5 m depth:

$$\sigma = 20\times5 = 100\ \text{kPa},\quad u = 9.81\times5 = 49.05\ \text{kPa},\quad \sigma' = 50.95\ \text{kPa}$$

**Example 2: settlement.** NC clay 4 m thick, $C_c$ = 0.3, $e_0$ = 1.0, $\sigma_0'$ = 100 kPa, $\Delta\sigma$ = 100 kPa.

$$S = \frac{0.3 \times 4}{1 + 1.0}\log_{10}\frac{200}{100} = 0.6 \times 0.301 = 0.181\ \text{m} \approx 181\ \text{mm}$$

**Example 3: time for 50% consolidation.** The 4 m layer drains top and bottom ($d$ = 2 m); $c_v$ = 2 m²/year.

$$t_{50} = \frac{T_{50}\,d^2}{c_v} = \frac{0.197 \times 4}{2} = 0.394\ \text{year} \approx 4.7\ \text{months}$$

If only the top drained, $d$ = 4 m and the time would be **4 times** longer (≈ 1.58 years).
`,
    applications: String.raw`
- **Settlement of buildings and embankments** on soft clay; preloading and sand drains or PVDs shorten the drainage path to speed consolidation.
- **Lowering the water table** increases effective stress and can cause regional subsidence.
- **Excavation stability** with upward seepage: check against quicksand and base heave.
`,
    mistakes: String.raw`
- Using $\gamma_{sat}$ instead of $\gamma'$ for effective stress below the water table.
- Taking $d = H$ for a layer with drainage on both faces. It is $H/2$.
- Using natural log in the settlement formula; it is $\log_{10}$.
- Thinking consolidation is the same as compaction. Consolidation expels **water** (slowly, in saturated clay); compaction expels **air** (quickly, by mechanical means).
`,
    tips: String.raw`
- Time questions are often ratios: $t \propto d^2/c_v$.
- $T_{50} = 0.197 \approx 0.2$ and $T_{90} = 0.848 \approx 0.85$: memorise both.
- Upward flow **reduces** effective stress; downward flow **increases** it.
`,
    recap: String.raw`Effective stress $\sigma - u$ governs soil behaviour; upward seepage at $i_c$ makes it zero (quicksand). NC clay settles $C_cH/(1+e_0)\log(\sigma_f'/\sigma_0')$, at a rate set by $T_v = c_vt/d^2$ ($T_{50}$ = 0.197, $T_{90}$ = 0.848).`,
    checklist: ["I can draw σ, u and σ′ profiles", "I can explain quicksand and compute ic", "I can compute consolidation settlement with Cc", "I can find t50 or t90 with the correct drainage path", "I know the difference between consolidation and compaction"],
    hi: {
      title: "प्रभावी प्रतिबल, चल-बालू एवं एक-विमीय समेकन",
      summary: "टरज़ाघी सिद्धांत σ′ = σ − u, चल-बालू स्थिति, Cc से समेकन अवसादन, और cv व समय गुणांक से समेकन की समय दर।",
      intro: String.raw`मृदा कण अपने संपर्कों से भार वहन करते हैं; छिद्र जल बस सभी दिशाओं में समान रूप से बाहर की ओर धकेलता है। **प्रभावी प्रतिबल** (कंकाल द्वारा वहन किया भाग) सामर्थ्य और अवसादन नियंत्रित करता है। संतृप्त मृत्तिका पर भार लगने पर पहले जल निचुड़ना चाहिए, तभी कंकाल भार लेता है: यह धीमी प्रक्रिया **समेकन** है।`,
      objectives: ["कुल, छिद्र व प्रभावी प्रतिबल प्रोफ़ाइल निकालना", "चल-बालू स्थिति समझाना", "अंतिम समेकन अवसादन निकालना", "दी गई समेकन कोटि हेतु समय ज्ञात करना"],
      prerequisites: ["इकाई भार (γsat, γ′)", "पारगम्यता"],
      shortNotes: String.raw`
- $\sigma' = \sigma - u$। स्थिर जल स्तर के नीचे $\sigma' = \gamma' z$।
- ऊपर की ओर रिसाव $\sigma'$ घटाता है; $i = i_c$ पर $\sigma' = 0$ (**चल-बालू**)।
- अवसादन (NC मृत्तिका): $S = \dfrac{C_c H}{1+e_0}\log_{10}\dfrac{\sigma_0' + \Delta\sigma}{\sigma_0'}$; स्केम्प्टन $C_c = 0.009(LL - 10)$।
- $m_v = a_v/(1+e_0)$; $S = m_v\,\Delta\sigma\,H$।
- $c_v = \dfrac{k}{m_v\gamma_w}$; समय गुणांक $T_v = \dfrac{c_v t}{d^2}$, **दोहरे** जल निकास हेतु $d = H/2$।
- $T_{50} = 0.197$, $T_{90} = 0.848$; $U \le 60\%$ हेतु $T_v = \dfrac{\pi}{4}U^2$।
- समय $\propto d^2$: समान परत हेतु एकल जल निकास में दोहरे से **4 गुना** समय लगता है।
`,
      body: String.raw`
## टरज़ाघी का प्रभावी प्रतिबल सिद्धांत
$$\sigma' = \sigma - u$$

- $\sigma$ (कुल प्रतिबल) = ऊपर की हर चीज़ का भार: मृदा, जल व अधिभार।
- $u$ (छिद्र जल दाब) = स्थिर जल हेतु $\gamma_w h_w$।
- केवल $\sigma'$ आयतन व अपरूपण सामर्थ्य बदलता है।

**उदाहरण प्रोफ़ाइल:** जल स्तर भूमि सतह पर हो तो गहराई $z$ पर: $\sigma = \gamma_{sat}z$, $u = \gamma_w z$, अतः $\sigma' = (\gamma_{sat} - \gamma_w)z = \gamma' z$।

**केशिकीय क्षेत्र:** जल स्तर के ऊपर $u$ ऋणात्मक है, अतः $\sigma'$, $\sigma$ से बड़ा होता है।

## रिसाव एवं चल-बालू स्थिति
प्रवणता $i$ पर **ऊपर की ओर** प्रवाह में गहराई $z$ पर प्रभावी प्रतिबल $\sigma' = \gamma'z - i\gamma_w z$ हो जाता है। यह शून्य होता है जब

$$i = i_c = \frac{\gamma'}{\gamma_w} = \frac{G-1}{1+e}$$

तब मृदा सारा सामर्थ्य खो देती है। यही चल-बालू है, एक द्रवीय **स्थिति**, जो महीन बालू में सबसे सामान्य है। नीचे की ओर प्रवाह $\sigma'$ **बढ़ाता** है।

## एक-विमीय समेकन
**टरज़ाघी की मान्यताएँ:** मृदा संतृप्त व समांगी है; जल व कण असंपीड्य हैं; प्रवाह व संपीडन एक-विमीय (ऊर्ध्वाधर) हैं; डार्सी नियम लागू है; $k$ व $m_v$ स्थिर रहते हैं; भार तत्काल लगता है।

**स्प्रिंग सादृश्य:** भार लगने के क्षण जल पूरा $\Delta\sigma$ **अतिरिक्त छिद्र दाब** के रूप में वहन करता है। जल निकलने के साथ भार कंकाल पर स्थानांतरित होता है और अवसादन होता है।

### समेकन अवसादन
| मापदंड | अर्थ |
|---|---|
| $a_v = -\Delta e/\Delta\sigma'$ | संपीड्यता गुणांक |
| $m_v = a_v/(1+e_0)$ | आयतन संपीड्यता गुणांक |
| $C_c = \Delta e/\Delta\log\sigma'$ | संपीडन सूचकांक (e–log σ′ रेखा की ढलान) |

$$S = \frac{C_c H}{1 + e_0}\log_{10}\frac{\sigma_0' + \Delta\sigma}{\sigma_0'} \quad(\text{NC मृत्तिका}) \qquad\text{या}\qquad S = m_v\,\Delta\sigma\,H$$

**अति-समेकन अनुपात** $OCR = \sigma_p'/\sigma_0'$। NC मृत्तिका में OCR = 1; OC मृत्तिका (OCR > 1) चपटे पुनर्संपीडन सूचकांक $C_r$ के साथ बहुत कम बैठती है।

### समय दर
$$c_v = \frac{k}{m_v\gamma_w}, \qquad T_v = \frac{c_v\,t}{d^2}$$

$d$ **जल निकास पथ** है: दोनों फलक जल निकासी करें तो $H/2$, केवल एक करे तो $H$।

| समेकन की कोटि U | 50% | 90% |
|---|---|---|
| समय गुणांक $T_v$ | 0.197 | 0.848 |

$U \le 60\%$ हेतु: $T_v = \dfrac{\pi}{4}U^2$।
`,
      examples: String.raw`
**उदाहरण 1: प्रभावी प्रतिबल।** संतृप्त मृदा, $\gamma_{sat}$ = 20 kN/m³, जल स्तर सतह पर। 5 m गहराई पर:

$$\sigma = 20\times5 = 100\ \text{kPa},\quad u = 9.81\times5 = 49.05\ \text{kPa},\quad \sigma' = 50.95\ \text{kPa}$$

**उदाहरण 2: अवसादन।** 4 m मोटी NC मृत्तिका, $C_c$ = 0.3, $e_0$ = 1.0, $\sigma_0'$ = 100 kPa, $\Delta\sigma$ = 100 kPa।

$$S = \frac{0.3 \times 4}{1 + 1.0}\log_{10}\frac{200}{100} = 0.6 \times 0.301 = 0.181\ \text{m} \approx 181\ \text{mm}$$

**उदाहरण 3: 50% समेकन का समय।** 4 m परत ऊपर-नीचे दोनों ओर जल निकासी करती है ($d$ = 2 m); $c_v$ = 2 m²/वर्ष।

$$t_{50} = \frac{T_{50}\,d^2}{c_v} = \frac{0.197 \times 4}{2} = 0.394\ \text{वर्ष} \approx 4.7\ \text{माह}$$

यदि केवल ऊपर से जल निकासी हो तो $d$ = 4 m और समय **4 गुना** (≈ 1.58 वर्ष) होगा।
`,
      applications: String.raw`
- नरम मृत्तिका पर **भवनों व तटबंधों का अवसादन**; पूर्व-भारण और बालू नालियाँ या PVD जल निकास पथ छोटा कर समेकन तेज़ करती हैं।
- **जल स्तर घटाने** से प्रभावी प्रतिबल बढ़ता है और क्षेत्रीय धँसाव हो सकता है।
- ऊपर की ओर रिसाव वाले **उत्खनन का स्थायित्व**: चल-बालू व तल उभार की जाँच।
`,
      mistakes: String.raw`
- जल स्तर के नीचे प्रभावी प्रतिबल हेतु $\gamma'$ की जगह $\gamma_{sat}$ लेना।
- दोनों फलकों पर जल निकासी वाली परत हेतु $d = H$ लेना; यह $H/2$ है।
- अवसादन सूत्र में प्राकृत लघुगणक लेना; यह $\log_{10}$ है।
- समेकन को संहनन समझना। समेकन **जल** निकालता है (संतृप्त मृत्तिका में, धीरे); संहनन **वायु** निकालता है (यांत्रिक रूप से, शीघ्र)।
`,
      tips: String.raw`
- समय प्रश्न प्रायः अनुपात के होते हैं: $t \propto d^2/c_v$।
- $T_{50} = 0.197 \approx 0.2$ और $T_{90} = 0.848 \approx 0.85$: दोनों याद रखें।
- ऊपर की ओर प्रवाह प्रभावी प्रतिबल **घटाता** है; नीचे की ओर **बढ़ाता** है।
`,
      recap: String.raw`प्रभावी प्रतिबल $\sigma - u$ मृदा व्यवहार नियंत्रित करता है; $i_c$ पर ऊपर की ओर रिसाव इसे शून्य कर देता है (चल-बालू)। NC मृत्तिका $C_cH/(1+e_0)\log(\sigma_f'/\sigma_0')$ बैठती है, जिसकी दर $T_v = c_vt/d^2$ से तय होती है ($T_{50}$ = 0.197, $T_{90}$ = 0.848)।`,
      checklist: ["मैं σ, u और σ′ प्रोफ़ाइल बना सकता हूँ", "मैं चल-बालू समझाकर ic निकाल सकता हूँ", "मैं Cc से समेकन अवसादन निकाल सकता हूँ", "मैं सही जल निकास पथ से t50 या t90 निकाल सकता हूँ", "मुझे समेकन व संहनन का अंतर पता है"],
    },
  },

  // ───────────────────────── Compaction ─────────────────────────
  {
    topic: "soil-compaction",
    slug: "compaction-proctor-omc-mdd",
    difficulty: "beginner",
    minutes: 30,
    title: "Compaction of Soils: Proctor Tests, OMC & MDD",
    summary: "Standard and modified Proctor tests, the compaction curve, zero-air-voids line, the effect of compactive effort and soil type, field rollers and field density tests.",
    intro: String.raw`Embankments, road subgrades and earth dams are built by spreading soil in layers and rolling it. **Compaction** packs the grains closer by expelling air, raising strength and lowering permeability and settlement. The Proctor test tells the field engineer the target density and water content.`,
    objectives: ["Describe standard and modified Proctor tests", "Read OMC and MDD from a compaction curve", "Compute dry density and the zero-air-voids density", "Choose the right roller and field density test"],
    prerequisites: ["Phase relationships (γd, w, G)"],
    shortNotes: String.raw`
- Compaction removes **air**, not water (unlike consolidation).
- Standard Proctor (IS 2720-7): 1000 ml mould, **2.6 kg** rammer, **310 mm** drop, **3 layers × 25 blows**.
- Modified Proctor (IS 2720-8): **4.9 kg** rammer, **450 mm** drop, **5 layers × 25 blows**; about 4.5× the energy.
- $\gamma_d = \dfrac{\gamma}{1+w}$. Zero-air-voids line: $\gamma_d = \dfrac{G\gamma_w}{1 + wG}$.
- More compactive effort → **higher MDD and lower OMC**.
- Rollers: smooth-wheel (granular base, finishing), **sheepsfoot (cohesive soils)**, pneumatic (most soils), vibratory (granular soils).
- Relative compaction = field $\gamma_d$ / lab MDD × 100, typically ≥ 95%.
`,
    body: String.raw`
## Why compact?
Compaction increases **shear strength** and bearing capacity, reduces **compressibility** and settlement, reduces **permeability**, and controls swelling and shrinkage.

## Proctor compaction test
Soil is compacted in a mould at several water contents. For each, the bulk density and water content give the dry density:

$$\gamma_d = \frac{\gamma}{1+w}$$

Plotting $\gamma_d$ against $w$ gives the compaction curve. Its peak gives the **maximum dry density (MDD)** at the **optimum moisture content (OMC)**.

| | Standard (IS 2720-7) | Modified (IS 2720-8) |
|---|---|---|
| Rammer mass | 2.6 kg | 4.9 kg |
| Drop | 310 mm | 450 mm |
| Layers × blows | 3 × 25 | 5 × 25 |
| Energy | 1× | ≈ 4.5× |

**Why a peak?** On the dry side, water lubricates the grains and helps them pack. Beyond the OMC, water occupies space that grains could fill, so the dry density falls.

## Zero-air-voids line
The theoretical maximum dry density at each water content (S = 1, no air):

$$\gamma_{d,zav} = \frac{G\gamma_w}{1 + wG}$$

The compaction curve always lies **below** this line. Lines of constant air voids ($n_a$ = 5%, 10%) lie below it: $\gamma_d = (1 - n_a)G\gamma_w/(1 + wG)$.

## Factors affecting compaction
- **Compactive effort:** more effort shifts the curve up and to the left (higher MDD, lower OMC).
- **Soil type:** well-graded coarse soils have high MDD and low OMC; clays have low MDD and high OMC.
- **Water content.**
- **Structure:** dry of optimum gives a **flocculated** structure (stronger, more permeable); wet of optimum gives a **dispersed** structure (more flexible, lower permeability, preferred for clay cores of dams).

## Field compaction and control
| Equipment | Best for |
|---|---|
| Smooth-wheel roller | Granular bases, finishing bituminous surfaces |
| Sheepsfoot roller | Cohesive (clayey) soils |
| Pneumatic-tyred roller | Most soils, including silty |
| Vibratory roller / plate | Cohesionless sands and gravels |

**Field density tests:** **sand replacement** (most soils, including gravelly), **core cutter** (soft cohesive soils), nuclear gauge. Specifications usually require relative compaction of 95–98%.
`,
    examples: String.raw`
**Example 1: dry density.** Wet soil of 2000 g fills a 1000 cm³ mould; water content 12%.

$$\gamma = \frac{2000}{1000} = 2.0\ \text{g/cm}^3, \qquad \gamma_d = \frac{2.0}{1.12} = 1.786\ \text{g/cm}^3$$

**Example 2: zero-air-voids density** at $w$ = 12%, $G$ = 2.7:

$$\gamma_{d,zav} = \frac{2.7 \times 1.0}{1 + 0.12 \times 2.7} = \frac{2.7}{1.324} = 2.039\ \text{g/cm}^3$$

The measured 1.786 g/cm³ lies below this, as it must.

**Example 3: relative compaction.** Lab MDD = 1.90 g/cm³; field dry density = 1.83 g/cm³ → $RC = 1.83/1.90 = 96.3\%$, which satisfies a 95% requirement.
`,
    applications: String.raw`
- **Highway subgrades and embankments**: layers of 200–300 mm are rolled to 95–97% of MDD.
- **Earth dam cores** are compacted slightly wet of optimum for low permeability and flexibility.
- **Backfill behind retaining walls** uses granular soil and vibratory plates, avoiding heavy rollers near the wall.
`,
    mistakes: String.raw`
- Confusing compaction (air out, quick) with consolidation (water out, slow).
- Saying more effort raises the OMC. It **lowers** it.
- Recommending a sheepsfoot roller for clean sand. Use a vibratory roller.
- Plotting bulk density instead of dry density on the compaction curve.
`,
    tips: String.raw`
- Standard Proctor numbers: **2.6 kg / 310 mm / 3 layers / 25 blows**. Modified: **4.9 kg / 450 mm / 5 layers / 25 blows**.
- The ZAV line uses $S = 1$; no real compaction point can lie above it.
`,
    recap: String.raw`Compaction removes air to raise dry density. Proctor tests give MDD at OMC; more effort means higher MDD and lower OMC. Points can't plot above the ZAV line $G\gamma_w/(1+wG)$. Choose rollers by soil type and verify with sand-replacement or core-cutter tests.`,
    checklist: ["I can list the standard and modified Proctor parameters", "I can compute γd from bulk density and water content", "I can compute the zero-air-voids density", "I know how effort and soil type shift the curve", "I can match rollers and field tests to soils"],
    hi: {
      title: "मृदा का संहनन: प्रॉक्टर परीक्षण, OMC एवं MDD",
      summary: "मानक व संशोधित प्रॉक्टर परीक्षण, संहनन वक्र, शून्य-वायु-रिक्ति रेखा, संहनन प्रयास व मृदा प्रकार का प्रभाव, क्षेत्र रोलर और क्षेत्र घनत्व परीक्षण।",
      intro: String.raw`तटबंध, सड़क अधःस्तर और मिट्टी के बाँध मृदा को परतों में फैलाकर व रोलर चलाकर बनते हैं। **संहनन** वायु निकालकर कणों को पास-पास कसता है, जिससे सामर्थ्य बढ़ता है और पारगम्यता व अवसादन घटते हैं। प्रॉक्टर परीक्षण क्षेत्र अभियंता को लक्ष्य घनत्व व जल अंश बताता है।`,
      objectives: ["मानक व संशोधित प्रॉक्टर परीक्षण का वर्णन", "संहनन वक्र से OMC व MDD पढ़ना", "शुष्क घनत्व व शून्य-वायु-रिक्ति घनत्व निकालना", "सही रोलर व क्षेत्र घनत्व परीक्षण चुनना"],
      prerequisites: ["प्रावस्था संबंध (γd, w, G)"],
      shortNotes: String.raw`
- संहनन **वायु** निकालता है, जल नहीं (समेकन के विपरीत)।
- मानक प्रॉक्टर (IS 2720-7): 1000 ml साँचा, **2.6 kg** दुरमुट, **310 mm** गिरान, **3 परत × 25 प्रहार**।
- संशोधित प्रॉक्टर (IS 2720-8): **4.9 kg** दुरमुट, **450 mm** गिरान, **5 परत × 25 प्रहार**; लगभग 4.5 गुना ऊर्जा।
- $\gamma_d = \dfrac{\gamma}{1+w}$। शून्य-वायु-रिक्ति रेखा: $\gamma_d = \dfrac{G\gamma_w}{1 + wG}$।
- अधिक संहनन प्रयास → **अधिक MDD और कम OMC**।
- रोलर: चिकना-पहिया (दानेदार आधार, अंतिम सज्जा), **भेड़-पद रोलर (संसंजक मृदा)**, न्यूमैटिक (अधिकांश मृदा), कंपन (दानेदार मृदा)।
- आपेक्षिक संहनन = क्षेत्र $\gamma_d$ / प्रयोगशाला MDD × 100, सामान्यतः ≥ 95%।
`,
      body: String.raw`
## संहनन क्यों?
संहनन **अपरूपण सामर्थ्य** व धारण क्षमता बढ़ाता है, **संपीड्यता** व अवसादन घटाता है, **पारगम्यता** घटाता है, और फूलने-सिकुड़ने को नियंत्रित करता है।

## प्रॉक्टर संहनन परीक्षण
मृदा को कई जल अंशों पर साँचे में संहनित किया जाता है। हर बार स्थूल घनत्व व जल अंश से शुष्क घनत्व मिलता है:

$$\gamma_d = \frac{\gamma}{1+w}$$

$\gamma_d$ बनाम $w$ आलेखित करने पर संहनन वक्र मिलता है। इसका शिखर **इष्टतम नमी अंश (OMC)** पर **अधिकतम शुष्क घनत्व (MDD)** देता है।

| | मानक (IS 2720-7) | संशोधित (IS 2720-8) |
|---|---|---|
| दुरमुट द्रव्यमान | 2.6 kg | 4.9 kg |
| गिरान | 310 mm | 450 mm |
| परत × प्रहार | 3 × 25 | 5 × 25 |
| ऊर्जा | 1× | ≈ 4.5× |

**शिखर क्यों?** शुष्क ओर जल कणों को चिकनाई देकर कसने में मदद करता है। OMC के बाद जल वह स्थान घेरता है जो कण भर सकते थे, इसलिए शुष्क घनत्व घटता है।

## शून्य-वायु-रिक्ति रेखा
हर जल अंश पर सैद्धांतिक अधिकतम शुष्क घनत्व (S = 1, वायु नहीं):

$$\gamma_{d,zav} = \frac{G\gamma_w}{1 + wG}$$

संहनन वक्र सदा इस रेखा के **नीचे** रहता है। स्थिर वायु रिक्ति ($n_a$ = 5%, 10%) की रेखाएँ इसके नीचे होती हैं: $\gamma_d = (1 - n_a)G\gamma_w/(1 + wG)$।

## संहनन को प्रभावित करने वाले कारक
- **संहनन प्रयास:** अधिक प्रयास वक्र को ऊपर व बाईं ओर ले जाता है (अधिक MDD, कम OMC)।
- **मृदा प्रकार:** सुश्रेणीकृत मोटी मृदा में MDD अधिक व OMC कम; मृत्तिका में MDD कम व OMC अधिक।
- **जल अंश।**
- **संरचना:** OMC से शुष्क ओर **ऊर्णित** संरचना (अधिक सामर्थ्य, अधिक पारगम्य); आर्द्र ओर **परिक्षेपित** संरचना (अधिक लचीली, कम पारगम्य, बाँधों के मृत्तिका कोर हेतु वरीय)।

## क्षेत्र संहनन एवं नियंत्रण
| उपकरण | सर्वोत्तम |
|---|---|
| चिकना-पहिया रोलर | दानेदार आधार, बिटुमिनस सतह की अंतिम सज्जा |
| भेड़-पद रोलर | संसंजक (मृत्तिकामय) मृदा |
| न्यूमैटिक-टायर रोलर | अधिकांश मृदा, गादयुक्त सहित |
| कंपन रोलर / प्लेट | असंसंजक बालू व बजरी |

**क्षेत्र घनत्व परीक्षण:** **बालू प्रतिस्थापन** (अधिकांश मृदा, बजरीयुक्त सहित), **कोर कटर** (नरम संसंजक मृदा), न्यूक्लियर गेज। विनिर्देश प्रायः 95–98% आपेक्षिक संहनन माँगते हैं।
`,
      examples: String.raw`
**उदाहरण 1: शुष्क घनत्व।** 2000 g गीली मृदा 1000 cm³ साँचा भरती है; जल अंश 12%।

$$\gamma = \frac{2000}{1000} = 2.0\ \text{g/cm}^3, \qquad \gamma_d = \frac{2.0}{1.12} = 1.786\ \text{g/cm}^3$$

**उदाहरण 2: शून्य-वायु-रिक्ति घनत्व** $w$ = 12%, $G$ = 2.7 पर:

$$\gamma_{d,zav} = \frac{2.7 \times 1.0}{1 + 0.12 \times 2.7} = \frac{2.7}{1.324} = 2.039\ \text{g/cm}^3$$

मापा गया 1.786 g/cm³ इससे नीचे है, जैसा होना चाहिए।

**उदाहरण 3: आपेक्षिक संहनन।** प्रयोगशाला MDD = 1.90 g/cm³; क्षेत्र शुष्क घनत्व = 1.83 g/cm³ → $RC = 1.83/1.90 = 96.3\%$, जो 95% की शर्त पूरी करता है।
`,
      applications: String.raw`
- **राजमार्ग अधःस्तर व तटबंध**: 200–300 mm की परतों को MDD के 95–97% तक रोल किया जाता है।
- **मिट्टी के बाँध के कोर** कम पारगम्यता व लचीलेपन हेतु OMC से थोड़ा आर्द्र ओर संहनित होते हैं।
- **प्रतिधारक दीवारों के पीछे भराव** में दानेदार मृदा व कंपन प्लेट प्रयोग होती है; दीवार के पास भारी रोलर नहीं।
`,
      mistakes: String.raw`
- संहनन (वायु निकालना, शीघ्र) को समेकन (जल निकालना, धीरे) से भ्रमित करना।
- यह कहना कि अधिक प्रयास से OMC बढ़ता है; यह **घटता** है।
- स्वच्छ बालू हेतु भेड़-पद रोलर सुझाना; कंपन रोलर प्रयोग करें।
- संहनन वक्र पर शुष्क घनत्व की जगह स्थूल घनत्व आलेखित करना।
`,
      tips: String.raw`
- मानक प्रॉक्टर अंक: **2.6 kg / 310 mm / 3 परत / 25 प्रहार**। संशोधित: **4.9 kg / 450 mm / 5 परत / 25 प्रहार**।
- ZAV रेखा $S = 1$ लेती है; कोई वास्तविक संहनन बिंदु इसके ऊपर नहीं हो सकता।
`,
      recap: String.raw`संहनन वायु निकालकर शुष्क घनत्व बढ़ाता है। प्रॉक्टर परीक्षण OMC पर MDD देते हैं; अधिक प्रयास = अधिक MDD व कम OMC। कोई बिंदु ZAV रेखा $G\gamma_w/(1+wG)$ के ऊपर नहीं आ सकता। मृदा प्रकार अनुसार रोलर चुनें और बालू-प्रतिस्थापन या कोर-कटर परीक्षण से जाँचें।`,
      checklist: ["मुझे मानक व संशोधित प्रॉक्टर मापदंड याद हैं", "मैं स्थूल घनत्व व जल अंश से γd निकाल सकता हूँ", "मैं शून्य-वायु-रिक्ति घनत्व निकाल सकता हूँ", "मुझे पता है कि प्रयास व मृदा प्रकार वक्र को कैसे खिसकाते हैं", "मैं मृदा के अनुसार रोलर व क्षेत्र परीक्षण चुन सकता हूँ"],
    },
  },

  // ───────────────────────── Shear strength ─────────────────────────
  {
    topic: "soil-shear-strength",
    slug: "shear-strength-mohr-coulomb",
    difficulty: "intermediate",
    minutes: 40,
    title: "Shear Strength of Soil & Mohr's Circle",
    summary: "The Mohr–Coulomb criterion in total and effective stress, Mohr's circle and the failure plane, direct shear, triaxial (UU, CU, CD), UCS and vane tests, and stress–strain behaviour of sands and clays.",
    intro: String.raw`Soils almost never fail by crushing; they fail by **shearing**, with one mass sliding over another. Bearing capacity, slope stability and earth pressure all depend on shear strength. This lesson gives the criterion, the tests that measure it and the classic results.`,
    objectives: ["Write the Mohr–Coulomb equation in total and effective stress", "Use Mohr's circle to find the failure plane", "Choose the right laboratory test and drainage condition", "Relate σ1 and σ3 at failure"],
    prerequisites: ["Effective stress", "Principal stresses (basic idea)"],
    shortNotes: String.raw`
- Mohr–Coulomb: $\tau_f = c + \sigma\tan\phi$; effective: $\tau_f = c' + \sigma'\tan\phi'$.
- Failure plane makes **$45° + \phi/2$** with the major principal plane.
- At failure: $\sigma_1 = \sigma_3\tan^2(45 + \phi/2) + 2c\tan(45 + \phi/2)$.
- Cohesionless: $\sin\phi = \dfrac{\sigma_1 - \sigma_3}{\sigma_1 + \sigma_3}$.
- Saturated clay, UU test: $\phi_u = 0$, $c_u = q_u/2$ (also from UCS).
- Vane shear: $\tau = \dfrac{T}{\pi D^2(H/2 + D/6)}$.
- Dense sand: peak, then dilates. Loose sand: contracts, no peak. NC clay: $c' \approx 0$.
`,
    body: String.raw`
## Mohr–Coulomb failure criterion
$$\tau_f = c + \sigma\tan\phi \qquad\text{(total)}, \qquad \tau_f = c' + \sigma'\tan\phi' \qquad\text{(effective)}$$

$c$ is cohesion and $\phi$ the angle of shearing resistance. Long-term (drained) behaviour is governed by the **effective** parameters $c'$ and $\phi'$; short-term undrained loading of clays uses $c_u$ with $\phi_u = 0$.

## Mohr's circle
For principal stresses $\sigma_1 > \sigma_3$, the circle has centre $(\sigma_1 + \sigma_3)/2$ and radius $(\sigma_1 - \sigma_3)/2$. Failure occurs when the circle **touches** the Mohr–Coulomb line.

~~~diagram
mohr-circle
~~~

From the geometry at failure:

$$\sigma_1 = \sigma_3\tan^2\!\left(45° + \frac{\phi}{2}\right) + 2c\tan\!\left(45° + \frac{\phi}{2}\right)$$

The **failure plane** makes $45° + \phi/2$ with the major principal plane.

## Laboratory tests
| Test | Measures | Notes |
|---|---|---|
| Direct shear (box) | $c$, $\phi$ on a predetermined plane | Simple; drainage not controlled; good for sands |
| Triaxial UU (unconsolidated undrained) | $c_u$ ($\phi_u = 0$ for saturated clay) | Quick; short-term stability |
| Triaxial CU | $c_{cu}$, $\phi_{cu}$; with pore pressure → $c'$, $\phi'$ | Rapid drawdown, staged construction |
| Triaxial CD | $c'$, $\phi'$ | Slow; long-term stability |
| Unconfined compression (UCS) | $q_u$; $c_u = q_u/2$ | Triaxial with $\sigma_3 = 0$; clays only |
| Vane shear | $c_u$ of soft clays, in situ | $\tau = T/[\pi D^2(H/2 + D/6)]$ |

**Pore-pressure parameters** (Skempton): $\Delta u = B[\Delta\sigma_3 + A(\Delta\sigma_1 - \Delta\sigma_3)]$; $B = 1$ for saturated soil.

## Stress–strain behaviour
- **Dense sand / OC clay:** a peak strength followed by a drop to the residual value; volume **increases** (dilation); negative pore pressure in undrained shear.
- **Loose sand / NC clay:** strength rises gradually to an ultimate value; volume **decreases**; positive pore pressure in undrained shear (loose saturated sand can liquefy).
- **Critical state:** large strain at constant volume, the same for dense and loose states.
`,
    examples: String.raw`
**Example 1: friction angle of a sand.** A drained triaxial test on dry sand: $\sigma_3$ = 100 kPa, $\sigma_1$ at failure = 300 kPa.

$$\sin\phi = \frac{300 - 100}{300 + 100} = 0.5 \Rightarrow \phi = 30°$$

Failure plane: $45 + 15 = 60°$ to the major principal plane.

**Example 2: σ1 at failure.** For $c$ = 10 kPa, $\phi$ = 20°, $\sigma_3$ = 50 kPa: $\tan(55°) = 1.428$, $\tan^2(55°) = 2.040$.

$$\sigma_1 = 50 \times 2.040 + 2 \times 10 \times 1.428 = 102.0 + 28.6 = 130.6\ \text{kPa}$$

**Example 3: UCS.** A saturated clay fails at $q_u$ = 120 kPa → $c_u$ = **60 kPa**.
`,
    applications: String.raw`
- **Bearing capacity** and **earth pressure** formulas both take $c$ and $\phi$ as inputs.
- **Embankment on soft clay:** end-of-construction stability uses $c_u$ (UU); long-term stability uses $c'$, $\phi'$ (CD/CU).
- **Liquefaction** of loose saturated sands during earthquakes is an extreme case of positive pore pressure in undrained shear.
`,
    mistakes: String.raw`
- Using $45° - \phi/2$ for the failure plane measured from the major principal plane. It is $45° + \phi/2$ (and $45° - \phi/2$ from the **minor** principal plane).
- Taking $c_u = q_u$. It is $q_u/2$.
- Using total-stress parameters for long-term drained problems.
- Thinking the direct shear test controls drainage. It doesn't, which is a key limitation.
`,
    tips: String.raw`
- For sand ($c = 0$): $\sigma_1/\sigma_3 = \tan^2(45 + \phi/2) = K_p$. For $\phi = 30°$ the ratio is **3**.
- UU on saturated clay always gives a horizontal envelope ($\phi = 0$).
`,
    recap: String.raw`Shear strength $\tau_f = c' + \sigma'\tan\phi'$; failure when Mohr's circle touches the envelope, on a plane at $45 + \phi/2$ to the major principal plane. Choose UU/CU/CD to match drainage in the field; UCS and vane tests give $c_u$ for clays.`,
    checklist: ["I can write the Mohr–Coulomb equation in total and effective terms", "I can find φ from σ1 and σ3 for a sand", "I know the failure plane angle", "I can match UU, CU, CD to field situations", "I can describe dense vs loose sand behaviour"],
    hi: {
      title: "मृदा का अपरूपण सामर्थ्य एवं मोर वृत्त",
      summary: "कुल व प्रभावी प्रतिबल में मोर–कूलॉम्ब मानदंड, मोर वृत्त व विफलता तल, प्रत्यक्ष अपरूपण, त्रि-अक्षीय (UU, CU, CD), UCS व वेन परीक्षण, और बालू व मृत्तिका का प्रतिबल–विकृति व्यवहार।",
      intro: String.raw`मृदा लगभग कभी कुचलकर विफल नहीं होती; वह **अपरूपण** से विफल होती है, जब एक पिंड दूसरे पर फिसलता है। धारण क्षमता, ढलान स्थायित्व और मृदा दाब सभी अपरूपण सामर्थ्य पर निर्भर हैं। यह पाठ मानदंड, उसे मापने वाले परीक्षण और प्रमुख परिणाम देता है।`,
      objectives: ["कुल व प्रभावी प्रतिबल में मोर–कूलॉम्ब समीकरण लिखना", "मोर वृत्त से विफलता तल ज्ञात करना", "सही प्रयोगशाला परीक्षण व जल निकास स्थिति चुनना", "विफलता पर σ1 व σ3 का संबंध"],
      prerequisites: ["प्रभावी प्रतिबल", "मुख्य प्रतिबल (मूल विचार)"],
      shortNotes: String.raw`
- मोर–कूलॉम्ब: $\tau_f = c + \sigma\tan\phi$; प्रभावी: $\tau_f = c' + \sigma'\tan\phi'$।
- विफलता तल मुख्य (major) प्रधान तल से **$45° + \phi/2$** बनाता है।
- विफलता पर: $\sigma_1 = \sigma_3\tan^2(45 + \phi/2) + 2c\tan(45 + \phi/2)$।
- असंसंजक: $\sin\phi = \dfrac{\sigma_1 - \sigma_3}{\sigma_1 + \sigma_3}$।
- संतृप्त मृत्तिका, UU परीक्षण: $\phi_u = 0$, $c_u = q_u/2$ (UCS से भी)।
- वेन अपरूपण: $\tau = \dfrac{T}{\pi D^2(H/2 + D/6)}$।
- सघन बालू: शिखर, फिर फैलाव। ढीली बालू: सिकुड़न, शिखर नहीं। NC मृत्तिका: $c' \approx 0$।
`,
      body: String.raw`
## मोर–कूलॉम्ब विफलता मानदंड
$$\tau_f = c + \sigma\tan\phi \qquad\text{(कुल)}, \qquad \tau_f = c' + \sigma'\tan\phi' \qquad\text{(प्रभावी)}$$

$c$ संसंजन और $\phi$ अपरूपण प्रतिरोध कोण है। दीर्घकालिक (जल निकासित) व्यवहार **प्रभावी** मापदंडों $c'$, $\phi'$ से नियंत्रित होता है; मृत्तिका पर अल्पकालिक अजल-निकासित भारण में $\phi_u = 0$ के साथ $c_u$ प्रयुक्त होता है।

## मोर वृत्त
प्रधान प्रतिबल $\sigma_1 > \sigma_3$ हेतु वृत्त का केंद्र $(\sigma_1 + \sigma_3)/2$ और त्रिज्या $(\sigma_1 - \sigma_3)/2$। विफलता तब होती है जब वृत्त मोर–कूलॉम्ब रेखा को **स्पर्श** करे।

~~~diagram
mohr-circle
~~~

विफलता पर ज्यामिति से:

$$\sigma_1 = \sigma_3\tan^2\!\left(45° + \frac{\phi}{2}\right) + 2c\tan\!\left(45° + \frac{\phi}{2}\right)$$

**विफलता तल** मुख्य प्रधान तल से $45° + \phi/2$ बनाता है।

## प्रयोगशाला परीक्षण
| परीक्षण | मापता है | टिप्पणी |
|---|---|---|
| प्रत्यक्ष अपरूपण (बॉक्स) | पूर्व-निर्धारित तल पर $c$, $\phi$ | सरल; जल निकास अनियंत्रित; बालू हेतु उपयुक्त |
| त्रि-अक्षीय UU (असमेकित अजल-निकासित) | $c_u$ (संतृप्त मृत्तिका हेतु $\phi_u = 0$) | शीघ्र; अल्पकालिक स्थायित्व |
| त्रि-अक्षीय CU | $c_{cu}$, $\phi_{cu}$; छिद्र दाब सहित → $c'$, $\phi'$ | तीव्र जल-अवतरण, चरणबद्ध निर्माण |
| त्रि-अक्षीय CD | $c'$, $\phi'$ | धीमा; दीर्घकालिक स्थायित्व |
| अपरिरुद्ध संपीडन (UCS) | $q_u$; $c_u = q_u/2$ | $\sigma_3 = 0$ वाला त्रि-अक्षीय; केवल मृत्तिका |
| वेन अपरूपण | नरम मृत्तिका का स्व-स्थाने $c_u$ | $\tau = T/[\pi D^2(H/2 + D/6)]$ |

**छिद्र-दाब मापदंड** (स्केम्प्टन): $\Delta u = B[\Delta\sigma_3 + A(\Delta\sigma_1 - \Delta\sigma_3)]$; संतृप्त मृदा हेतु $B = 1$।

## प्रतिबल–विकृति व्यवहार
- **सघन बालू / OC मृत्तिका:** शिखर सामर्थ्य फिर अवशिष्ट मान तक गिरावट; आयतन **बढ़ता** है (फैलाव); अजल-निकासित अपरूपण में ऋणात्मक छिद्र दाब।
- **ढीली बालू / NC मृत्तिका:** सामर्थ्य धीरे-धीरे परम मान तक बढ़ता है; आयतन **घटता** है; अजल-निकासित अपरूपण में धनात्मक छिद्र दाब (ढीली संतृप्त बालू द्रवीकृत हो सकती है)।
- **क्रांतिक अवस्था:** स्थिर आयतन पर बड़ी विकृति, सघन व ढीली दोनों हेतु समान।
`,
      examples: String.raw`
**उदाहरण 1: बालू का घर्षण कोण।** शुष्क बालू पर जल-निकासित त्रि-अक्षीय परीक्षण: $\sigma_3$ = 100 kPa, विफलता पर $\sigma_1$ = 300 kPa।

$$\sin\phi = \frac{300 - 100}{300 + 100} = 0.5 \Rightarrow \phi = 30°$$

विफलता तल: मुख्य प्रधान तल से $45 + 15 = 60°$।

**उदाहरण 2: विफलता पर σ1।** $c$ = 10 kPa, $\phi$ = 20°, $\sigma_3$ = 50 kPa हेतु: $\tan(55°) = 1.428$, $\tan^2(55°) = 2.040$।

$$\sigma_1 = 50 \times 2.040 + 2 \times 10 \times 1.428 = 102.0 + 28.6 = 130.6\ \text{kPa}$$

**उदाहरण 3: UCS।** एक संतृप्त मृत्तिका $q_u$ = 120 kPa पर विफल होती है → $c_u$ = **60 kPa**।
`,
      applications: String.raw`
- **धारण क्षमता** और **मृदा दाब** सूत्र दोनों $c$ व $\phi$ लेते हैं।
- **नरम मृत्तिका पर तटबंध:** निर्माण-अंत स्थायित्व हेतु $c_u$ (UU); दीर्घकालिक हेतु $c'$, $\phi'$ (CD/CU)।
- भूकंप में ढीली संतृप्त बालू का **द्रवीकरण** अजल-निकासित अपरूपण में धनात्मक छिद्र दाब की चरम स्थिति है।
`,
      mistakes: String.raw`
- मुख्य प्रधान तल से विफलता तल हेतु $45° - \phi/2$ लेना। यह $45° + \phi/2$ है (और **गौण** प्रधान तल से $45° - \phi/2$)।
- $c_u = q_u$ लेना; यह $q_u/2$ है।
- दीर्घकालिक जल-निकासित समस्याओं में कुल-प्रतिबल मापदंड लेना।
- यह सोचना कि प्रत्यक्ष अपरूपण परीक्षण जल निकास नियंत्रित करता है; नहीं करता — यह इसकी मुख्य सीमा है।
`,
      tips: String.raw`
- बालू ($c = 0$) हेतु: $\sigma_1/\sigma_3 = \tan^2(45 + \phi/2) = K_p$। $\phi = 30°$ पर अनुपात **3** है।
- संतृप्त मृत्तिका पर UU सदा क्षैतिज आवरण ($\phi = 0$) देता है।
`,
      recap: String.raw`अपरूपण सामर्थ्य $\tau_f = c' + \sigma'\tan\phi'$; विफलता तब जब मोर वृत्त आवरण को स्पर्श करे, मुख्य प्रधान तल से $45 + \phi/2$ के तल पर। क्षेत्र की जल निकास स्थिति अनुसार UU/CU/CD चुनें; UCS व वेन परीक्षण मृत्तिका का $c_u$ देते हैं।`,
      checklist: ["मैं कुल व प्रभावी रूप में मोर–कूलॉम्ब समीकरण लिख सकता हूँ", "मैं बालू हेतु σ1 व σ3 से φ निकाल सकता हूँ", "मुझे विफलता तल का कोण पता है", "मैं UU, CU, CD को क्षेत्र स्थितियों से मिला सकता हूँ", "मैं सघन बनाम ढीली बालू का व्यवहार बता सकता हूँ"],
    },
  },

  // ───────────────────────── Earth pressure ─────────────────────────
  {
    topic: "soil-earth-pressure",
    slug: "earth-pressure-rankine-coulomb",
    difficulty: "intermediate",
    minutes: 35,
    title: "Lateral Earth Pressure: Rankine & Coulomb",
    summary: "At-rest, active and passive pressure, Rankine's Ka and Kp, cohesive backfill and tension cracks, surcharge and water, Coulomb's wedge, and slope stability basics.",
    intro: String.raw`A retaining wall, basement wall or bridge abutment is loaded sideways by the soil behind it. How much depends on whether the wall **stays put** (at-rest), **moves away** (active) or **is pushed into** the soil (passive). These pressures are the design loads for the RCC retaining walls in Paper II.`,
    objectives: ["Distinguish at-rest, active and passive states", "Compute Ka, Kp and the resultant thrust and its position", "Handle cohesion, surcharge and water table", "State Coulomb's approach and the infinite-slope FS"],
    prerequisites: ["Shear strength (c, φ)", "Effective stress"],
    shortNotes: String.raw`
- At rest: $K_0 = 1 - \sin\phi'$ (Jaky). Active: $K_a = \dfrac{1-\sin\phi}{1+\sin\phi}$. Passive: $K_p = 1/K_a$.
- Always $K_a < K_0 < K_p$. For $\phi = 30°$: $K_a = 1/3$, $K_p = 3$.
- Active thrust (dry, cohesionless): $P_a = \tfrac12 K_a\gamma H^2$, acting at **H/3** above the base.
- Uniform surcharge $q$ adds $K_a q$ (rectangular), resultant at $H/2$.
- Cohesive soil: $p_a = K_a\gamma z - 2c\sqrt{K_a}$; tension crack depth $z_c = \dfrac{2c}{\gamma\sqrt{K_a}}$.
- Below the water table: use $\gamma'$ for soil and add full hydrostatic pressure $\gamma_w z$.
- Infinite slope, cohesionless, dry: $FS = \tan\phi/\tan\beta$.
`,
    body: String.raw`
## Three states of lateral pressure
| State | Wall movement | Coefficient |
|---|---|---|
| At rest | None | $K_0 = 1 - \sin\phi'$ |
| Active | Away from the soil (soil expands) | $K_a$, the minimum |
| Passive | Towards the soil (soil compressed) | $K_p$, the maximum |

Only a small movement (about 0.1–0.5% of the height) mobilises the active state; the passive state needs much more.

## Rankine's theory (smooth vertical wall, horizontal backfill)
$$K_a = \frac{1 - \sin\phi}{1 + \sin\phi} = \tan^2\!\left(45 - \frac\phi2\right), \qquad K_p = \frac{1 + \sin\phi}{1 - \sin\phi} = \tan^2\!\left(45 + \frac\phi2\right)$$

**Dry cohesionless backfill:** pressure grows linearly, $p_a = K_a\gamma z$.

$$P_a = \frac12 K_a\gamma H^2 \quad\text{at } H/3 \text{ above the base}$$

**Surcharge $q$:** adds a uniform $K_a q$ over the full height; its resultant $K_a qH$ acts at $H/2$.

**Submerged backfill:** soil pressure uses $\gamma'$, plus the water pressure $\gamma_w z$ (which is **not** multiplied by $K_a$). A high water table can roughly double the thrust, which is why weep holes and drains matter.

**Cohesive backfill ($c$–$\phi$):**
$$p_a = K_a\gamma z - 2c\sqrt{K_a}$$

The negative part near the top represents tension; the soil cracks to a depth

$$z_c = \frac{2c}{\gamma\sqrt{K_a}} \qquad(\text{for }\phi = 0: z_c = 2c/\gamma)$$

## Coulomb's wedge theory
Coulomb considers a rigid **wedge** of soil sliding on a plane failure surface, and allows for **wall friction** ($\delta$), inclined walls and sloping backfill. It gives the total thrust directly from force equilibrium of the critical wedge. For a smooth vertical wall with horizontal backfill, it agrees with Rankine.

## Stability of slopes (basics)
- **Infinite slope**, cohesionless, dry: $FS = \dfrac{\tan\phi}{\tan\beta}$. With seepage parallel to the slope: $FS \approx \dfrac{\gamma'}{\gamma_{sat}}\dfrac{\tan\phi}{\tan\beta}$, roughly half.
- **Finite slopes:** the Swedish slip-circle (method of slices) and **Taylor's stability number** $S_n = \dfrac{c}{F\,\gamma\,H}$.
`,
    examples: String.raw`
**Example 1: active and passive thrust.** A 6 m wall with dry sand backfill: $\gamma$ = 18 kN/m³, $\phi$ = 30°.

$$K_a = \frac13, \quad P_a = \frac12\cdot\frac13\cdot18\cdot6^2 = 108\ \text{kN/m}\ \ \text{at 2 m above the base}$$

$$K_p = 3, \quad P_p = \frac12\cdot3\cdot18\cdot36 = 972\ \text{kN/m}$$

**Example 2: with surcharge.** Add $q$ = 10 kPa: extra thrust $K_a qH = \tfrac13 \times 10 \times 6 = 20$ kN/m at 3 m. Total = 128 kN/m.

**Example 3: tension crack.** Clay with $c$ = 10 kPa, $\phi$ = 0, $\gamma$ = 18 kN/m³:

$$z_c = \frac{2c}{\gamma} = \frac{20}{18} = 1.11\ \text{m}$$
`,
    applications: String.raw`
- **Retaining walls and basement walls** are designed for active thrust (with an FS), plus surcharge and water pressure if drains may block.
- **Abutments and anchored walls** can mobilise passive resistance in front of the toe, used in sliding checks.
- **Excavation slopes and embankments** use slope-stability analysis.
`,
    mistakes: String.raw`
- Multiplying water pressure by $K_a$. Water pressure acts fully (coefficient 1).
- Placing the active thrust at $H/2$. For triangular pressure it acts at **$H/3$**; only a uniform surcharge acts at $H/2$.
- Using $K_0$ for a wall that can yield. Cantilever walls usually develop active pressure.
- Swapping $K_a$ and $K_p$ formulas: active has $(1 - \sin\phi)$ on top.
`,
    tips: String.raw`
- $\phi = 30°$ gives the easiest numbers: $K_a = 1/3$, $K_p = 3$, $K_0 = 0.5$.
- $K_a \cdot K_p = 1$ in Rankine's theory.
- Passive thrust for $\phi = 30°$ is **9 times** the active thrust.
`,
    recap: String.raw`Lateral pressure is $K\gamma z$ with $K_a < K_0 < K_p$; Rankine gives $K_a = (1-\sin\phi)/(1+\sin\phi)$ and $P_a = \tfrac12K_a\gamma H^2$ at $H/3$. Add $K_aq$ for surcharge and full water pressure below the water table; cohesion creates a tension crack of depth $2c/(\gamma\sqrt{K_a})$.`,
    checklist: ["I can define at-rest, active and passive states", "I can compute Ka, Kp and the thrust with its location", "I can add surcharge and water pressure correctly", "I can find the tension crack depth", "I know FS of an infinite dry slope"],
    hi: {
      title: "पार्श्व मृदा दाब: रैंकिन एवं कूलॉम्ब",
      summary: "विराम, सक्रिय व निष्क्रिय दाब, रैंकिन के Ka व Kp, संसंजक भराव व तनाव दरारें, अधिभार व जल, कूलॉम्ब का वेज, और ढलान स्थायित्व की मूल बातें।",
      intro: String.raw`प्रतिधारक दीवार, तहखाने की दीवार या पुल का अंत्याधार पीछे की मृदा से पार्श्व रूप से भारित होता है। यह भार कितना होगा, यह इस पर निर्भर है कि दीवार **स्थिर रहती है** (विराम), **दूर हटती है** (सक्रिय) या **मृदा में धकेली जाती है** (निष्क्रिय)। ये दाब पेपर II की RCC प्रतिधारक दीवारों के अभिकल्पन भार हैं।`,
      objectives: ["विराम, सक्रिय व निष्क्रिय अवस्थाओं में अंतर", "Ka, Kp व परिणामी प्रणोद और उसकी स्थिति निकालना", "संसंजन, अधिभार व जल स्तर का समावेश", "कूलॉम्ब का दृष्टिकोण व अनंत ढलान का FS बताना"],
      prerequisites: ["अपरूपण सामर्थ्य (c, φ)", "प्रभावी प्रतिबल"],
      shortNotes: String.raw`
- विराम: $K_0 = 1 - \sin\phi'$ (जैकी)। सक्रिय: $K_a = \dfrac{1-\sin\phi}{1+\sin\phi}$। निष्क्रिय: $K_p = 1/K_a$।
- सदा $K_a < K_0 < K_p$। $\phi = 30°$ हेतु: $K_a = 1/3$, $K_p = 3$।
- सक्रिय प्रणोद (शुष्क, असंसंजक): $P_a = \tfrac12 K_a\gamma H^2$, आधार से **H/3** ऊपर।
- एकसमान अधिभार $q$, $K_a q$ (आयताकार) जोड़ता है; परिणामी $H/2$ पर।
- संसंजक मृदा: $p_a = K_a\gamma z - 2c\sqrt{K_a}$; तनाव दरार गहराई $z_c = \dfrac{2c}{\gamma\sqrt{K_a}}$।
- जल स्तर के नीचे: मृदा हेतु $\gamma'$ लें और पूरा द्रवस्थैतिक दाब $\gamma_w z$ जोड़ें।
- अनंत ढलान, असंसंजक, शुष्क: $FS = \tan\phi/\tan\beta$।
`,
      body: String.raw`
## पार्श्व दाब की तीन अवस्थाएँ
| अवस्था | दीवार की गति | गुणांक |
|---|---|---|
| विराम | कोई नहीं | $K_0 = 1 - \sin\phi'$ |
| सक्रिय | मृदा से दूर (मृदा फैलती है) | $K_a$, न्यूनतम |
| निष्क्रिय | मृदा की ओर (मृदा संपीडित) | $K_p$, अधिकतम |

सक्रिय अवस्था हेतु बहुत कम गति (ऊँचाई का लगभग 0.1–0.5%) पर्याप्त है; निष्क्रिय हेतु कहीं अधिक चाहिए।

## रैंकिन सिद्धांत (चिकनी ऊर्ध्वाधर दीवार, क्षैतिज भराव)
$$K_a = \frac{1 - \sin\phi}{1 + \sin\phi} = \tan^2\!\left(45 - \frac\phi2\right), \qquad K_p = \frac{1 + \sin\phi}{1 - \sin\phi} = \tan^2\!\left(45 + \frac\phi2\right)$$

**शुष्क असंसंजक भराव:** दाब रैखिक रूप से बढ़ता है, $p_a = K_a\gamma z$।

$$P_a = \frac12 K_a\gamma H^2 \quad\text{आधार से } H/3 \text{ ऊपर}$$

**अधिभार $q$:** पूरी ऊँचाई पर एकसमान $K_a q$ जोड़ता है; इसका परिणामी $K_a qH$, $H/2$ पर।

**निमज्जित भराव:** मृदा दाब $\gamma'$ से, साथ में जल दाब $\gamma_w z$ (जिसे $K_a$ से गुणा **नहीं** करते)। ऊँचा जल स्तर प्रणोद लगभग दुगुना कर सकता है; इसीलिए वीप-होल व नालियाँ महत्वपूर्ण हैं।

**संसंजक भराव ($c$–$\phi$):**
$$p_a = K_a\gamma z - 2c\sqrt{K_a}$$

ऊपर का ऋणात्मक भाग तनाव दर्शाता है; मृदा इस गहराई तक दरकती है:

$$z_c = \frac{2c}{\gamma\sqrt{K_a}} \qquad(\phi = 0 \text{ हेतु}: z_c = 2c/\gamma)$$

## कूलॉम्ब का वेज सिद्धांत
कूलॉम्ब समतल विफलता सतह पर फिसलते मृदा के दृढ़ **वेज** पर विचार करता है और **दीवार घर्षण** ($\delta$), झुकी दीवार व ढलानदार भराव को शामिल करता है। क्रांतिक वेज के बल-साम्य से सीधे कुल प्रणोद मिलता है। चिकनी ऊर्ध्वाधर दीवार व क्षैतिज भराव हेतु यह रैंकिन से मेल खाता है।

## ढलानों का स्थायित्व (मूल)
- **अनंत ढलान**, असंसंजक, शुष्क: $FS = \dfrac{\tan\phi}{\tan\beta}$। ढलान के समांतर रिसाव सहित: $FS \approx \dfrac{\gamma'}{\gamma_{sat}}\dfrac{\tan\phi}{\tan\beta}$, लगभग आधा।
- **परिमित ढलान:** स्वीडिश स्लिप-वृत्त (खंड विधि) और **टेलर स्थायित्व संख्या** $S_n = \dfrac{c}{F\,\gamma\,H}$।
`,
      examples: String.raw`
**उदाहरण 1: सक्रिय व निष्क्रिय प्रणोद।** 6 m दीवार, शुष्क बालू भराव: $\gamma$ = 18 kN/m³, $\phi$ = 30°।

$$K_a = \frac13, \quad P_a = \frac12\cdot\frac13\cdot18\cdot6^2 = 108\ \text{kN/m}\ \ \text{आधार से 2 m ऊपर}$$

$$K_p = 3, \quad P_p = \frac12\cdot3\cdot18\cdot36 = 972\ \text{kN/m}$$

**उदाहरण 2: अधिभार सहित।** $q$ = 10 kPa जोड़ें: अतिरिक्त प्रणोद $K_a qH = \tfrac13 \times 10 \times 6 = 20$ kN/m, 3 m पर। कुल = 128 kN/m।

**उदाहरण 3: तनाव दरार।** मृत्तिका, $c$ = 10 kPa, $\phi$ = 0, $\gamma$ = 18 kN/m³:

$$z_c = \frac{2c}{\gamma} = \frac{20}{18} = 1.11\ \text{m}$$
`,
      applications: String.raw`
- **प्रतिधारक व तहखाने की दीवारें** सक्रिय प्रणोद (सुरक्षा गुणांक सहित) तथा अधिभार व — नालियाँ रुक सकती हों तो — जल दाब हेतु अभिकल्पित होती हैं।
- **अंत्याधार व लंगरबद्ध दीवारें** पाद के आगे निष्क्रिय प्रतिरोध जुटा सकती हैं, जो फिसलन जाँच में प्रयुक्त होता है।
- **उत्खनन ढलान व तटबंध** ढलान-स्थायित्व विश्लेषण से जाँचे जाते हैं।
`,
      mistakes: String.raw`
- जल दाब को $K_a$ से गुणा करना; जल दाब पूरा (गुणांक 1) लगता है।
- सक्रिय प्रणोद को $H/2$ पर रखना। त्रिभुजाकार दाब हेतु यह **$H/3$** पर है; केवल एकसमान अधिभार $H/2$ पर।
- झुक सकने वाली दीवार हेतु $K_0$ लेना; कैंटिलीवर दीवारों में प्रायः सक्रिय दाब बनता है।
- $K_a$ व $K_p$ सूत्र उलट देना: सक्रिय में अंश में $(1 - \sin\phi)$।
`,
      tips: String.raw`
- $\phi = 30°$ सबसे आसान अंक देता है: $K_a = 1/3$, $K_p = 3$, $K_0 = 0.5$।
- रैंकिन सिद्धांत में $K_a \cdot K_p = 1$।
- $\phi = 30°$ हेतु निष्क्रिय प्रणोद सक्रिय का **9 गुना** है।
`,
      recap: String.raw`पार्श्व दाब $K\gamma z$ है, जहाँ $K_a < K_0 < K_p$; रैंकिन $K_a = (1-\sin\phi)/(1+\sin\phi)$ और $P_a = \tfrac12K_a\gamma H^2$, $H/3$ पर देता है। अधिभार हेतु $K_aq$ और जल स्तर के नीचे पूरा जल दाब जोड़ें; संसंजन $2c/(\gamma\sqrt{K_a})$ गहराई की तनाव दरार बनाता है।`,
      checklist: ["मैं विराम, सक्रिय व निष्क्रिय अवस्थाएँ बता सकता हूँ", "मैं Ka, Kp व प्रणोद और उसकी स्थिति निकाल सकता हूँ", "मैं अधिभार व जल दाब सही ढंग से जोड़ सकता हूँ", "मैं तनाव दरार की गहराई निकाल सकता हूँ", "मुझे अनंत शुष्क ढलान का FS पता है"],
    },
  },

  // ───────────────────────── Bearing capacity & foundations ─────────────────────────
  {
    topic: "soil-foundations",
    slug: "bearing-capacity-foundations",
    difficulty: "intermediate",
    minutes: 40,
    title: "Bearing Capacity & Foundations",
    summary: "Terzaghi's bearing capacity equations, net and safe bearing capacity, water-table effects, plate load and SPT tests, types of shallow foundations, and pile capacity basics.",
    intro: String.raw`A footing must do two things: **not fail in shear** (bearing capacity) and **not settle too much**. This lesson covers the first in detail and the field tests that feed both. It underpins the RCC footing design asked in Paper II.`,
    objectives: ["Apply Terzaghi's equation for strip, square and circular footings", "Distinguish ultimate, net, safe and allowable bearing pressure", "Correct for the water table", "Interpret plate load and SPT results; estimate pile capacity"],
    prerequisites: ["Shear strength (c, φ)", "Effective stress"],
    shortNotes: String.raw`
- Strip: $q_u = cN_c + qN_q + 0.5\gamma BN_\gamma$, with $q = \gamma D_f$.
- Square: $1.3cN_c + qN_q + 0.4\gamma BN_\gamma$. Circular: $1.3cN_c + qN_q + 0.3\gamma BN_\gamma$.
- Clay with $\phi = 0$: $N_c = 5.7$ (Terzaghi), $N_q = 1$, $N_\gamma = 0$.
- Net ultimate: $q_{nu} = q_u - \gamma D_f$. Safe: $q_s = q_{nu}/F + \gamma D_f$, with F = 2.5–3.
- Water table at the base of the footing: halve the $\gamma$ in the $N_\gamma$ term (use $\gamma'$).
- SPT: 63.5 kg hammer, 750 mm drop; N = blows for the last 300 mm of a 450 mm drive. Dilatancy correction: $N' = 15 + \tfrac12(N - 15)$ for N > 15 in submerged fine sand.
- Pile: $Q_u = Q_b + Q_s$ (end bearing plus skin friction).
`,
    body: String.raw`
## Modes of shear failure
- **General shear:** dense sand, stiff clay; well-defined failure surfaces and bulging.
- **Local shear:** medium-dense soils; Terzaghi reduces $c$ and $\tan\phi$ to $2/3$.
- **Punching shear:** loose sand, soft clay; the footing sinks with little bulging.

## Terzaghi's bearing capacity equations
$$q_u = cN_c + \gamma D_f N_q + 0.5\gamma B N_\gamma \qquad(\text{strip})$$

| Footing | Equation |
|---|---|
| Strip, width B | $cN_c + qN_q + 0.5\gamma BN_\gamma$ |
| Square, side B | $1.3cN_c + qN_q + 0.4\gamma BN_\gamma$ |
| Circular, diameter B | $1.3cN_c + qN_q + 0.3\gamma BN_\gamma$ |

$N_c$, $N_q$, $N_\gamma$ depend only on $\phi$. For **purely cohesive soil** ($\phi = 0$): $N_c = 5.7$, $N_q = 1$, $N_\gamma = 0$ (Skempton gives 5.14 for a surface strip footing).

## Definitions
| Term | Meaning |
|---|---|
| Ultimate bearing capacity $q_u$ | Pressure at shear failure |
| Net ultimate $q_{nu} = q_u - \gamma D_f$ | Excess over the overburden removed |
| Net safe $q_{ns} = q_{nu}/F$ | With factor of safety F (usually 3) |
| Safe bearing capacity $q_s = q_{nu}/F + \gamma D_f$ | Gross pressure allowed against shear |
| Allowable bearing pressure | The lower of safe bearing capacity and the pressure for tolerable settlement |

## Effect of the water table
The water table reduces $\gamma$ to about $\gamma'$ ≈ $\gamma/2$:
- At ground level: halve both the $N_q$ and $N_\gamma$ terms.
- At the base of the footing: halve the $N_\gamma$ term only.
- At depth $\ge B$ below the base: no correction.

## Field tests
**Plate load test:** a 300–750 mm plate loaded in increments gives a load–settlement curve. Ultimate capacity scales with width for sands and is independent of width for clays. Settlement for granular soil:

$$S_f = S_p\left[\frac{B(B_p + 0.3)}{B_p(B + 0.3)}\right]^2$$

**Standard penetration test (SPT):** a 63.5 kg hammer falling 750 mm drives a split spoon. **N** is the number of blows for the last 300 mm of a 450 mm drive. Corrections cover overburden pressure and dilatancy ($N' = 15 + \tfrac12(N - 15)$ for N > 15 in fine or silty sand below the water table).

## Types of shallow foundations
Isolated (pad) footings, combined footings (two columns), strap footings, strip (wall) footings, and raft (mat) foundations for weak soil or heavy loads. A foundation is shallow when $D_f \le B$.

## Pile foundations (basics)
$$Q_u = Q_b + Q_s = q_b A_b + \sum f_s A_s$$

Piles are classed as end-bearing or friction piles, and as driven, bored or under-reamed (used in expansive soils). **Group efficiency** $\eta = Q_{group}/(n\,Q_{single})$. The dynamic **Engineering News formula** is $Q_a = \dfrac{WH}{F(S + C)}$ with F = 6.
`,
    examples: String.raw`
**Example 1: strip footing on clay.** $c_u$ = 50 kPa, $\phi$ = 0, $D_f$ = 1 m, $\gamma$ = 18 kN/m³, F = 3.

$$q_u = 5.7 \times 50 + 18 \times 1 \times 1 = 285 + 18 = 303\ \text{kPa}$$

$$q_{nu} = 303 - 18 = 285\ \text{kPa}, \qquad q_s = \frac{285}{3} + 18 = 113\ \text{kPa}$$

**Example 2: square vs strip.** For the same clay, a square footing gives $1.3 \times 5.7 \times 50 = 370.5$ kPa for the cohesion term, **30% more** than a strip.

**Example 3: SPT correction.** N = 31 in a saturated fine sand: $N' = 15 + \tfrac12(31 - 15) = 23$.
`,
    applications: String.raw`
- **Building footings** are sized so the pressure is within the allowable bearing pressure; RCC then designs thickness and steel.
- **Rafts** are used when isolated footings would cover more than about half the plan area.
- **Under-reamed piles** are standard in black cotton soils in India.
`,
    mistakes: String.raw`
- Forgetting to add $\gamma D_f$ back when computing safe bearing capacity from net values.
- Using $N_c = 5.7$ with $N_\gamma \ne 0$ for $\phi = 0$ clay. $N_\gamma = 0$.
- Using strip-footing coefficients (0.5) for square footings (0.4) or circular (0.3).
- Applying the water-table correction to the cohesion term. Only the $\gamma$ terms change.
`,
    tips: String.raw`
- Shape factors: **1.3** on $cN_c$ for square or circular; **0.4 / 0.3** on $\gamma BN_\gamma$.
- For clay ($\phi = 0$), bearing capacity **doesn't depend on footing width**; for sand it increases with width.
- SPT numbers: **63.5 kg, 750 mm, last 300 mm of 450 mm**.
`,
    recap: String.raw`Terzaghi: $q_u = cN_c + qN_q + 0.5\gamma BN_\gamma$ (strip), with shape factors 1.3 / 0.4 / 0.3; for $\phi = 0$ clay, $N_c = 5.7$. Safe capacity $= q_{nu}/F + \gamma D_f$. Correct the $\gamma$ terms for the water table; use plate load and SPT for field values; piles carry load by end bearing plus skin friction.`,
    checklist: ["I can write Terzaghi's equation for strip, square and circular footings", "I can compute qu, qnu and qs", "I can apply the water table correction", "I know the SPT procedure and dilatancy correction", "I can list types of shallow foundations and pile capacity components"],
    hi: {
      title: "धारण क्षमता एवं नींव",
      summary: "टरज़ाघी के धारण क्षमता समीकरण, शुद्ध व सुरक्षित धारण क्षमता, जल स्तर का प्रभाव, प्लेट भार व SPT परीक्षण, उथली नींव के प्रकार और पाइल क्षमता की मूल बातें।",
      intro: String.raw`नींव को दो काम करने होते हैं: **अपरूपण में विफल न हो** (धारण क्षमता) और **अधिक न बैठे**। यह पाठ पहले को विस्तार से और दोनों को आधार देने वाले क्षेत्र परीक्षणों को समझाता है। पेपर II में पूछे जाने वाले RCC फुटिंग अभिकल्पन का आधार यही है।`,
      objectives: ["पट्टी, वर्गाकार व वृत्ताकार नींव हेतु टरज़ाघी समीकरण लगाना", "परम, शुद्ध, सुरक्षित व अनुमेय धारण दाब में अंतर", "जल स्तर का संशोधन", "प्लेट भार व SPT परिणाम समझना; पाइल क्षमता का अनुमान"],
      prerequisites: ["अपरूपण सामर्थ्य (c, φ)", "प्रभावी प्रतिबल"],
      shortNotes: String.raw`
- पट्टी: $q_u = cN_c + qN_q + 0.5\gamma BN_\gamma$, जहाँ $q = \gamma D_f$।
- वर्गाकार: $1.3cN_c + qN_q + 0.4\gamma BN_\gamma$। वृत्ताकार: $1.3cN_c + qN_q + 0.3\gamma BN_\gamma$।
- $\phi = 0$ वाली मृत्तिका: $N_c = 5.7$ (टरज़ाघी), $N_q = 1$, $N_\gamma = 0$।
- शुद्ध परम: $q_{nu} = q_u - \gamma D_f$। सुरक्षित: $q_s = q_{nu}/F + \gamma D_f$, F = 2.5–3।
- जल स्तर नींव के आधार पर: $N_\gamma$ पद में $\gamma$ आधा करें ($\gamma'$ लें)।
- SPT: 63.5 kg हथौड़ा, 750 mm गिरान; N = 450 mm प्रवेश के अंतिम 300 mm हेतु प्रहार। फैलाव संशोधन: निमज्जित महीन बालू में N > 15 हेतु $N' = 15 + \tfrac12(N - 15)$।
- पाइल: $Q_u = Q_b + Q_s$ (सिरा धारण + त्वचा घर्षण)।
`,
      body: String.raw`
## अपरूपण विफलता के ढंग
- **सामान्य अपरूपण:** सघन बालू, कठोर मृत्तिका; स्पष्ट विफलता सतहें व उभार।
- **स्थानीय अपरूपण:** मध्यम-सघन मृदा; टरज़ाघी $c$ व $\tan\phi$ को $2/3$ कर देते हैं।
- **वेधन अपरूपण:** ढीली बालू, नरम मृत्तिका; नींव कम उभार के साथ धँसती है।

## टरज़ाघी के धारण क्षमता समीकरण
$$q_u = cN_c + \gamma D_f N_q + 0.5\gamma B N_\gamma \qquad(\text{पट्टी})$$

| नींव | समीकरण |
|---|---|
| पट्टी, चौड़ाई B | $cN_c + qN_q + 0.5\gamma BN_\gamma$ |
| वर्गाकार, भुजा B | $1.3cN_c + qN_q + 0.4\gamma BN_\gamma$ |
| वृत्ताकार, व्यास B | $1.3cN_c + qN_q + 0.3\gamma BN_\gamma$ |

$N_c$, $N_q$, $N_\gamma$ केवल $\phi$ पर निर्भर हैं। **शुद्ध संसंजक मृदा** ($\phi = 0$) हेतु: $N_c = 5.7$, $N_q = 1$, $N_\gamma = 0$ (सतही पट्टी नींव हेतु स्केम्प्टन 5.14 देते हैं)।

## परिभाषाएँ
| पद | अर्थ |
|---|---|
| परम धारण क्षमता $q_u$ | अपरूपण विफलता पर दाब |
| शुद्ध परम $q_{nu} = q_u - \gamma D_f$ | हटाए गए अधिभार से अधिक |
| शुद्ध सुरक्षित $q_{ns} = q_{nu}/F$ | सुरक्षा गुणांक F (सामान्यतः 3) सहित |
| सुरक्षित धारण क्षमता $q_s = q_{nu}/F + \gamma D_f$ | अपरूपण के विरुद्ध अनुमत सकल दाब |
| अनुमेय धारण दाब | सुरक्षित धारण क्षमता और सहनीय अवसादन वाले दाब में से कम |

## जल स्तर का प्रभाव
जल स्तर $\gamma$ को लगभग $\gamma'$ ≈ $\gamma/2$ कर देता है:
- भूमि सतह पर: $N_q$ व $N_\gamma$ दोनों पद आधे।
- नींव के आधार पर: केवल $N_\gamma$ पद आधा।
- आधार से $\ge B$ नीचे: कोई संशोधन नहीं।

## क्षेत्र परीक्षण
**प्लेट भार परीक्षण:** चरणों में भारित 300–750 mm की प्लेट से भार–अवसादन वक्र मिलता है। परम क्षमता बालू में चौड़ाई के साथ बढ़ती है और मृत्तिका में चौड़ाई से स्वतंत्र होती है। दानेदार मृदा हेतु अवसादन:

$$S_f = S_p\left[\frac{B(B_p + 0.3)}{B_p(B + 0.3)}\right]^2$$

**मानक वेधन परीक्षण (SPT):** 63.5 kg हथौड़ा 750 mm से गिरकर स्प्लिट स्पून चलाता है। **N** = 450 mm प्रवेश के अंतिम 300 mm हेतु प्रहारों की संख्या। संशोधन: अधिभार दाब तथा फैलाव (जल स्तर के नीचे महीन या गादयुक्त बालू में N > 15 हेतु $N' = 15 + \tfrac12(N - 15)$)।

## उथली नींव के प्रकार
पृथक (पैड) नींव, संयुक्त नींव (दो स्तंभ), स्ट्रैप नींव, पट्टी (दीवार) नींव, और कमज़ोर मृदा या भारी भार हेतु राफ्ट (मैट) नींव। नींव उथली है जब $D_f \le B$।

## पाइल नींव (मूल)
$$Q_u = Q_b + Q_s = q_b A_b + \sum f_s A_s$$

पाइल सिरा-धारण या घर्षण पाइल, तथा चालित, बेधित या अंडर-रीम्ड (प्रसारी मृदा में प्रयुक्त) होते हैं। **समूह दक्षता** $\eta = Q_{समूह}/(n\,Q_{एकल})$। गतिक **इंजीनियरिंग न्यूज़ सूत्र** $Q_a = \dfrac{WH}{F(S + C)}$, F = 6।
`,
      examples: String.raw`
**उदाहरण 1: मृत्तिका पर पट्टी नींव।** $c_u$ = 50 kPa, $\phi$ = 0, $D_f$ = 1 m, $\gamma$ = 18 kN/m³, F = 3।

$$q_u = 5.7 \times 50 + 18 \times 1 \times 1 = 285 + 18 = 303\ \text{kPa}$$

$$q_{nu} = 303 - 18 = 285\ \text{kPa}, \qquad q_s = \frac{285}{3} + 18 = 113\ \text{kPa}$$

**उदाहरण 2: वर्गाकार बनाम पट्टी।** उसी मृत्तिका हेतु वर्गाकार नींव का संसंजन पद $1.3 \times 5.7 \times 50 = 370.5$ kPa, पट्टी से **30% अधिक**।

**उदाहरण 3: SPT संशोधन।** संतृप्त महीन बालू में N = 31: $N' = 15 + \tfrac12(31 - 15) = 23$।
`,
      applications: String.raw`
- **भवन की नींव** इस प्रकार आकारित होती है कि दाब अनुमेय धारण दाब के भीतर रहे; फिर RCC मोटाई व इस्पात अभिकल्पित करता है।
- **राफ्ट** तब प्रयुक्त होता है जब पृथक नींव योजना क्षेत्र के लगभग आधे से अधिक को ढकें।
- भारत की काली कपास मृदा में **अंडर-रीम्ड पाइल** मानक हैं।
`,
      mistakes: String.raw`
- शुद्ध मानों से सुरक्षित धारण क्षमता निकालते समय $\gamma D_f$ वापस जोड़ना भूलना।
- $\phi = 0$ मृत्तिका हेतु $N_c = 5.7$ के साथ $N_\gamma \ne 0$ लेना; $N_\gamma = 0$।
- वर्गाकार (0.4) या वृत्ताकार (0.3) नींव हेतु पट्टी गुणांक (0.5) लेना।
- संसंजन पद पर जल स्तर संशोधन लगाना; केवल $\gamma$ वाले पद बदलते हैं।
`,
      tips: String.raw`
- आकार गुणांक: वर्गाकार या वृत्ताकार हेतु $cN_c$ पर **1.3**; $\gamma BN_\gamma$ पर **0.4 / 0.3**।
- मृत्तिका ($\phi = 0$) में धारण क्षमता **नींव की चौड़ाई पर निर्भर नहीं**; बालू में चौड़ाई के साथ बढ़ती है।
- SPT अंक: **63.5 kg, 750 mm, 450 mm का अंतिम 300 mm**।
`,
      recap: String.raw`टरज़ाघी: $q_u = cN_c + qN_q + 0.5\gamma BN_\gamma$ (पट्टी), आकार गुणांक 1.3 / 0.4 / 0.3; $\phi = 0$ मृत्तिका हेतु $N_c = 5.7$। सुरक्षित क्षमता $= q_{nu}/F + \gamma D_f$। जल स्तर हेतु $\gamma$ पद संशोधित करें; क्षेत्र मान हेतु प्लेट भार व SPT; पाइल सिरा धारण + त्वचा घर्षण से भार वहन करते हैं।`,
      checklist: ["मैं पट्टी, वर्गाकार व वृत्ताकार नींव हेतु टरज़ाघी समीकरण लिख सकता हूँ", "मैं qu, qnu व qs निकाल सकता हूँ", "मैं जल स्तर संशोधन लगा सकता हूँ", "मुझे SPT विधि व फैलाव संशोधन पता है", "मैं उथली नींव के प्रकार व पाइल क्षमता के घटक बता सकता हूँ"],
    },
  },
];
