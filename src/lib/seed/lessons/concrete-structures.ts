import type { SeedLesson } from "../types.ts";

// Sprint 1 · Concrete Structures (IS 456:2000): original bilingual lessons. Numbers worked by hand.

export const concreteLessons: SeedLesson[] = [
  // ───────────────────────── Design philosophy ─────────────────────────
  {
    topic: "rcc-design-philosophy",
    slug: "rcc-wsm-lsm-design-philosophy",
    difficulty: "beginner",
    minutes: 30,
    title: "Working Stress vs Limit State Design (IS 456)",
    summary: "How WSM and LSM differ, characteristic strength and load, partial safety factors and load combinations, modular ratio, Ec and flexural strength of concrete.",
    intro: String.raw`IS 456:2000 allows two philosophies. **Working stress method (WSM)** keeps stresses under service loads below permissible values. **Limit state method (LSM)** checks that the structure won't collapse under *factored* loads and stays serviceable under working loads. SSC asks both, often as "which statement is correct" questions.`,
    objectives: ["Contrast WSM, ULM and LSM", "Define characteristic strength and characteristic load", "Apply partial safety factors and load combinations", "Recall Ec, fcr and the modular ratio"],
    prerequisites: ["Basic statistics (mean, standard deviation)", "Simple bending theory"],
    shortNotes: String.raw`
- Characteristic strength $f_{ck} = f_m - 1.65\,s$ (only **5%** of results may fall below it).
- Partial safety factors (materials): **γc = 1.5**, **γs = 1.15**.
- Load factors: DL + LL → **1.5**; DL + LL + WL/EL → **1.2**; DL + WL → 1.5 (or 0.9 DL where DL helps).
- $E_c = 5000\sqrt{f_{ck}}$ MPa; flexural strength $f_{cr} = 0.7\sqrt{f_{ck}}$ MPa.
- WSM modular ratio $m = \dfrac{280}{3\sigma_{cbc}}$; M20: $\sigma_{cbc}$ = 7 MPa, $m$ = 13.33.
- WSM permissible steel stress: Fe 250 → 140 MPa, Fe 415 → 230 MPa.
- Limit states: **collapse** (flexure, shear, torsion, compression) and **serviceability** (deflection, cracking).
`,
    body: String.raw`
## Three design philosophies
| | Working stress (WSM) | Ultimate load (ULM) | Limit state (LSM) |
|---|---|---|---|
| Basis | Elastic behaviour at service load | Collapse load | Collapse **and** serviceability |
| Safety | Factor on material strength | Factor on load | Partial factors on **both** |
| Weakness | Ignores real failure; uneconomical | Ignores deflection and cracking | — (current basis of IS 456) |

## Characteristic values
**Characteristic strength:** the strength below which not more than 5% of test results are expected to fall:

$$f_{ck} = f_m - 1.65\,s$$

**Characteristic load:** the load that has 95% probability of not being exceeded during the life of the structure.

## Partial safety factors
**Materials** (limit state of collapse): concrete $\gamma_m = 1.5$, steel $\gamma_m = 1.15$. So the design strength of concrete is $0.67f_{ck}/1.5 = 0.446f_{ck}$ and of steel $f_y/1.15 = 0.87f_y$.

**Loads** (IS 456 Table 18, limit state of collapse):
| Combination | DL | LL | WL / EL |
|---|---|---|---|
| DL + LL | 1.5 | 1.5 | — |
| DL + WL | 1.5 or 0.9* | — | 1.5 |
| DL + LL + WL | 1.2 | 1.2 | 1.2 |

\*0.9 is used when dead load *resists* overturning. For serviceability, factors are 1.0 (0.8 with wind).

## Elastic properties of concrete
$$E_c = 5000\sqrt{f_{ck}}\ \text{MPa}, \qquad f_{cr} = 0.7\sqrt{f_{ck}}\ \text{MPa}$$

## WSM essentials
Permissible compressive stress in bending $\sigma_{cbc}$ (M15: 5, M20: 7, M25: 8.5 MPa). Steel in tension: 140 MPa (Fe 250), 230 MPa (Fe 415). The modular ratio

$$m = \frac{280}{3\sigma_{cbc}}$$

partly allows for creep. The balanced neutral-axis factor is $k = \dfrac{m\sigma_{cbc}}{m\sigma_{cbc} + \sigma_{st}}$.

## Durability basics (IS 456)
Minimum grade M20 for RCC in mild exposure. Nominal cover: 20 / 30 / 45 / 50 / 75 mm for mild to extreme exposure. Columns need at least 40 mm and footings 50 mm.
`,
    examples: String.raw`
**Example 1: characteristic strength.** Mean cube strength 26.6 MPa, standard deviation 4 MPa:

$$f_{ck} = 26.6 - 1.65 \times 4 = 20.0\ \text{MPa (M20)}$$

**Example 2: elastic constants for M25.**

$$E_c = 5000\sqrt{25} = 25\,000\ \text{MPa}, \qquad f_{cr} = 0.7\sqrt{25} = 3.5\ \text{MPa}$$

**Example 3: factored load.** A beam carries DL 10 kN/m and LL 5 kN/m: $w_u = 1.5(10 + 5) = 22.5$ kN/m.

**Example 4: modular ratio for M20.** $m = 280/(3 \times 7) = 13.33$.
`,
    applications: String.raw`
- LSM is the default for all new RCC design in India; WSM survives in water-retaining structures and some older codes.
- Load combinations decide the critical case for frames under wind or earthquake.
`,
    mistakes: String.raw`
- Using 1.5 on DL + LL + WL. It is **1.2**.
- Saying $f_{ck}$ is the mean strength. It's the **5% fractile**.
- Writing $E_c = 5700\sqrt{f_{ck}}$ (an older value). IS 456:2000 gives **5000**.
- Applying the material factor 1.5 to steel. Steel uses 1.15.
`,
    tips: String.raw`
- "**1.5, 1.15, 1.5, 1.2**": concrete, steel, DL+LL, DL+LL+WL.
- If a question asks for $f_{cr}$ of M20: $0.7\sqrt{20} = 3.13$ MPa.
`,
    recap: String.raw`LSM checks collapse and serviceability using characteristic values ($f_{ck} = f_m - 1.65s$) and partial factors (1.5 concrete, 1.15 steel; 1.5 DL+LL, 1.2 with wind). WSM uses permissible stresses and $m = 280/3\sigma_{cbc}$. $E_c = 5000\sqrt{f_{ck}}$, $f_{cr} = 0.7\sqrt{f_{ck}}$.`,
    checklist: ["I can contrast WSM, ULM and LSM", "I can compute fck from mean and standard deviation", "I know material and load partial safety factors", "I can compute Ec, fcr and the modular ratio", "I know the nominal covers"],
    hi: {
      title: "कार्यकारी प्रतिबल बनाम सीमा अवस्था अभिकल्पन (IS 456)",
      summary: "WSM व LSM में अंतर, अभिलाक्षणिक सामर्थ्य व भार, आंशिक सुरक्षा गुणांक व भार संयोजन, मॉड्यूलर अनुपात, Ec और कंक्रीट का आनमन सामर्थ्य।",
      intro: String.raw`IS 456:2000 दो दर्शन स्वीकार करता है। **कार्यकारी प्रतिबल विधि (WSM)** सेवा भार पर प्रतिबलों को अनुमेय मानों से कम रखती है। **सीमा अवस्था विधि (LSM)** जाँचती है कि *गुणित* भार पर संरचना ध्वस्त न हो और कार्यकारी भार पर सेवा-योग्य रहे। SSC दोनों पूछता है, प्रायः "कौन-सा कथन सही है" प्रकार में।`,
      objectives: ["WSM, ULM व LSM की तुलना", "अभिलाक्षणिक सामर्थ्य व अभिलाक्षणिक भार की परिभाषा", "आंशिक सुरक्षा गुणांक व भार संयोजन लगाना", "Ec, fcr व मॉड्यूलर अनुपात याद रखना"],
      prerequisites: ["मूल सांख्यिकी (माध्य, मानक विचलन)", "सरल बंकन सिद्धांत"],
      shortNotes: String.raw`
- अभिलाक्षणिक सामर्थ्य $f_{ck} = f_m - 1.65\,s$ (केवल **5%** परिणाम इससे नीचे आ सकते हैं)।
- आंशिक सुरक्षा गुणांक (पदार्थ): **γc = 1.5**, **γs = 1.15**।
- भार गुणांक: DL + LL → **1.5**; DL + LL + WL/EL → **1.2**; DL + WL → 1.5 (या जहाँ DL सहायक हो वहाँ 0.9 DL)।
- $E_c = 5000\sqrt{f_{ck}}$ MPa; आनमन सामर्थ्य $f_{cr} = 0.7\sqrt{f_{ck}}$ MPa।
- WSM मॉड्यूलर अनुपात $m = \dfrac{280}{3\sigma_{cbc}}$; M20: $\sigma_{cbc}$ = 7 MPa, $m$ = 13.33।
- WSM अनुमेय इस्पात प्रतिबल: Fe 250 → 140 MPa, Fe 415 → 230 MPa।
- सीमा अवस्थाएँ: **ध्वंस** (बंकन, अपरूपण, ऐंठन, संपीडन) तथा **सेवा-योग्यता** (विक्षेप, दरारें)।
`,
      body: String.raw`
## तीन अभिकल्पन दर्शन
| | कार्यकारी प्रतिबल (WSM) | चरम भार (ULM) | सीमा अवस्था (LSM) |
|---|---|---|---|
| आधार | सेवा भार पर प्रत्यास्थ व्यवहार | ध्वंस भार | ध्वंस **एवं** सेवा-योग्यता |
| सुरक्षा | पदार्थ सामर्थ्य पर गुणांक | भार पर गुणांक | **दोनों** पर आंशिक गुणांक |
| कमज़ोरी | वास्तविक विफलता की उपेक्षा; अमितव्ययी | विक्षेप व दरारों की उपेक्षा | — (IS 456 का वर्तमान आधार) |

## अभिलाक्षणिक मान
**अभिलाक्षणिक सामर्थ्य:** वह सामर्थ्य जिससे नीचे 5% से अधिक परीक्षण परिणाम आने की अपेक्षा नहीं:

$$f_{ck} = f_m - 1.65\,s$$

**अभिलाक्षणिक भार:** वह भार जिसके संरचना के जीवनकाल में अधिक न होने की 95% प्रायिकता है।

## आंशिक सुरक्षा गुणांक
**पदार्थ** (ध्वंस की सीमा अवस्था): कंक्रीट $\gamma_m = 1.5$, इस्पात $\gamma_m = 1.15$। अतः कंक्रीट का अभिकल्पित सामर्थ्य $0.67f_{ck}/1.5 = 0.446f_{ck}$ और इस्पात का $f_y/1.15 = 0.87f_y$।

**भार** (IS 456 तालिका 18, ध्वंस की सीमा अवस्था):
| संयोजन | DL | LL | WL / EL |
|---|---|---|---|
| DL + LL | 1.5 | 1.5 | — |
| DL + WL | 1.5 या 0.9* | — | 1.5 |
| DL + LL + WL | 1.2 | 1.2 | 1.2 |

\*0.9 तब, जब स्व-भार उलटने का *प्रतिरोध* करे। सेवा-योग्यता हेतु गुणांक 1.0 (वायु सहित 0.8)।

## कंक्रीट के प्रत्यास्थ गुण
$$E_c = 5000\sqrt{f_{ck}}\ \text{MPa}, \qquad f_{cr} = 0.7\sqrt{f_{ck}}\ \text{MPa}$$

## WSM के मूल तत्व
बंकन में अनुमेय संपीडक प्रतिबल $\sigma_{cbc}$ (M15: 5, M20: 7, M25: 8.5 MPa)। तनाव में इस्पात: 140 MPa (Fe 250), 230 MPa (Fe 415)। मॉड्यूलर अनुपात

$$m = \frac{280}{3\sigma_{cbc}}$$

आंशिक रूप से विसर्पण (creep) का ध्यान रखता है। संतुलित उदासीन-अक्ष गुणांक $k = \dfrac{m\sigma_{cbc}}{m\sigma_{cbc} + \sigma_{st}}$।

## टिकाऊपन की मूल बातें (IS 456)
मृदु अनावरण में RCC हेतु न्यूनतम ग्रेड M20। नाममात्र आवरण: मृदु से चरम तक 20 / 30 / 45 / 50 / 75 mm। स्तंभों हेतु न्यूनतम 40 mm और नींव हेतु 50 mm।
`,
      examples: String.raw`
**उदाहरण 1: अभिलाक्षणिक सामर्थ्य।** माध्य घन सामर्थ्य 26.6 MPa, मानक विचलन 4 MPa:

$$f_{ck} = 26.6 - 1.65 \times 4 = 20.0\ \text{MPa (M20)}$$

**उदाहरण 2: M25 के प्रत्यास्थ नियतांक।**

$$E_c = 5000\sqrt{25} = 25\,000\ \text{MPa}, \qquad f_{cr} = 0.7\sqrt{25} = 3.5\ \text{MPa}$$

**उदाहरण 3: गुणित भार।** धरन पर DL 10 kN/m व LL 5 kN/m: $w_u = 1.5(10 + 5) = 22.5$ kN/m।

**उदाहरण 4: M20 हेतु मॉड्यूलर अनुपात।** $m = 280/(3 \times 7) = 13.33$।
`,
      applications: String.raw`
- भारत में सभी नए RCC अभिकल्पन हेतु LSM मानक है; WSM जल-धारक संरचनाओं व कुछ पुराने कोडों में बचा है।
- वायु या भूकंप वाले फ्रेमों में भार संयोजन क्रांतिक स्थिति तय करते हैं।
`,
      mistakes: String.raw`
- DL + LL + WL पर 1.5 लेना; यह **1.2** है।
- $f_{ck}$ को माध्य सामर्थ्य कहना; यह **5% फ्रैक्टाइल** है।
- $E_c = 5000\sqrt{f_{ck}}$ के बजाय पुराना $5700\sqrt{f_{ck}}$ लिखना; IS 456:2000 **5000** देता है।
- इस्पात पर पदार्थ गुणांक 1.5 लगाना; इस्पात हेतु 1.15।
`,
      tips: String.raw`
- "**1.5, 1.15, 1.5, 1.2**": कंक्रीट, इस्पात, DL+LL, DL+LL+WL।
- M20 का $f_{cr}$ पूछे तो: $0.7\sqrt{20} = 3.13$ MPa।
`,
      recap: String.raw`LSM अभिलाक्षणिक मानों ($f_{ck} = f_m - 1.65s$) व आंशिक गुणांकों (कंक्रीट 1.5, इस्पात 1.15; DL+LL 1.5, वायु सहित 1.2) से ध्वंस व सेवा-योग्यता जाँचता है। WSM अनुमेय प्रतिबल और $m = 280/3\sigma_{cbc}$ लेता है। $E_c = 5000\sqrt{f_{ck}}$, $f_{cr} = 0.7\sqrt{f_{ck}}$।`,
      checklist: ["मैं WSM, ULM व LSM की तुलना कर सकता हूँ", "मैं माध्य व मानक विचलन से fck निकाल सकता हूँ", "मुझे पदार्थ व भार के आंशिक सुरक्षा गुणांक पता हैं", "मैं Ec, fcr व मॉड्यूलर अनुपात निकाल सकता हूँ", "मुझे नाममात्र आवरण याद हैं"],
    },
  },

  // ───────────────────────── Shear & bond ─────────────────────────
  {
    topic: "rcc-shear-bond",
    slug: "rcc-shear-bond-development-length",
    difficulty: "intermediate",
    minutes: 35,
    title: "Shear Design, Bond & Development Length",
    summary: "Nominal shear stress, τc and τc,max from IS 456, minimum and designed stirrups, maximum spacing, development length Ld = φσs/4τbd and lap lengths.",
    intro: String.raw`Beams don't only bend: near supports, **diagonal tension** caused by shear can split them. Stirrups take the shear that concrete can't. And steel bars work only if they are **anchored** far enough into concrete to develop their stress. That's the development length.`,
    objectives: ["Compute τv and compare with τc and τc,max", "Design vertical stirrups and check spacing limits", "Compute development length for plain and deformed bars", "Recall lap length rules"],
    prerequisites: ["LSM flexure basics", "Shear force diagrams"],
    shortNotes: String.raw`
- $\tau_v = \dfrac{V_u}{bd}$. Compare with $\tau_c$ (IS 456 Table 19, depends on $p_t$ and grade) and $\tau_{c,max}$ (Table 20: M20 2.8, M25 3.1 MPa).
- $\tau_v > \tau_{c,max}$: **redesign** the section. $\tau_c < \tau_v \le \tau_{c,max}$: design stirrups. $\tau_v \le \tau_c$: minimum stirrups.
- Vertical stirrups: $V_{us} = \dfrac{0.87 f_y A_{sv} d}{s_v}$, with $V_{us} = V_u - \tau_c bd$.
- Minimum: $\dfrac{A_{sv}}{b\,s_v} \ge \dfrac{0.4}{0.87 f_y}$. Max spacing: **0.75d or 300 mm**, whichever is less.
- $L_d = \dfrac{\phi\,\sigma_s}{4\,\tau_{bd}}$, $\sigma_s = 0.87f_y$. $\tau_{bd}$ (plain, tension): M20 1.2, M25 1.4, M30 1.5 MPa; **+60% for deformed bars**, +25% in compression.
- Fe 415, M20, deformed bars: $L_d \approx 47\phi$.
`,
    body: String.raw`
## Nominal shear stress
$$\tau_v = \frac{V_u}{b\,d}$$

**Design shear strength of concrete** $\tau_c$ comes from IS 456 Table 19, based on the tension steel percentage $p_t = 100A_{st}/bd$ and the grade. For M20 it rises from 0.28 MPa ($p_t \le 0.15$) to 0.82 MPa ($p_t \ge 2.5$).

**Maximum shear stress** $\tau_{c,max}$ (Table 20): M15 2.5, M20 2.8, M25 3.1, M30 3.5, M35 3.7, M40 and above 4.0 MPa. Above this, stirrups can't help: the web would crush, so the section must be enlarged.

## Design procedure
| Case | Action |
|---|---|
| $\tau_v > \tau_{c,max}$ | Increase $b$ or $d$ |
| $\tau_c < \tau_v \le \tau_{c,max}$ | Design stirrups for $V_{us} = V_u - \tau_c b d$ |
| $\tau_v \le \tau_c$ | Provide minimum stirrups |

**Vertical stirrups:**
$$V_{us} = \frac{0.87 f_y A_{sv} d}{s_v} \quad\Rightarrow\quad s_v = \frac{0.87 f_y A_{sv} d}{V_{us}}$$

**Bent-up bars** can share the shear, but they may carry no more than half of $V_{us}$.

**Minimum shear reinforcement** (controls sudden diagonal cracking):
$$\frac{A_{sv}}{b\,s_v} \ge \frac{0.4}{0.87 f_y}$$

**Maximum spacing:** $0.75d$ for vertical stirrups, and never more than **300 mm**.

## Bond and development length
**Bond** is the grip between steel and concrete that transfers stress. A bar must extend a **development length** beyond the point of maximum stress:

$$L_d = \frac{\phi\,\sigma_s}{4\,\tau_{bd}}, \qquad \sigma_s = 0.87 f_y$$

Design bond stress $\tau_{bd}$ for plain bars in tension: M20 1.2, M25 1.4, M30 1.5, M35 1.7, M40 1.9 MPa. Increase by **60%** for deformed (HYSD) bars and by **25%** for bars in compression.

## Laps and anchorage
- **Lap length:** in flexural tension, the larger of $L_d$ and $30\phi$; in direct tension $2L_d$ or $30\phi$; in compression the larger of $L_{d}$ (compression) and $24\phi$.
- **Anchorage values:** a standard 90° bend adds $8\phi$ and a 180° hook $16\phi$ (each 4φ of bend radius counted).
- At simple supports, $L_d \le 1.3\,M_1/V + L_0$ (the check that bars are not too thick near supports).
`,
    examples: String.raw`
**Example: stirrup design.** $b$ = 250 mm, $d$ = 450 mm, $V_u$ = 150 kN, M20, Fe 415, $p_t$ = 1.0% (so $\tau_c$ = 0.62 MPa).

$$\tau_v = \frac{150\,000}{250 \times 450} = 1.33\ \text{MPa} \quad(\tau_c = 0.62 < \tau_v < \tau_{c,max} = 2.8)$$

$$V_{us} = 150 - \frac{0.62 \times 250 \times 450}{1000} = 150 - 69.75 = 80.25\ \text{kN}$$

Using 2-legged 8 mm stirrups ($A_{sv}$ = 100.5 mm²):

$$s_v = \frac{0.87 \times 415 \times 100.5 \times 450}{80\,250} = 203\ \text{mm}$$

Provide **8 mm 2-legged stirrups at 200 mm c/c**, which is within $0.75d$ = 337 mm and 300 mm.

**Example: development length.** 16 mm HYSD bar, Fe 415, M20: $\tau_{bd} = 1.2 \times 1.6 = 1.92$ MPa.

$$L_d = \frac{16 \times 0.87 \times 415}{4 \times 1.92} = \frac{5776.8}{7.68} = 752\ \text{mm} \approx 47\phi$$
`,
    applications: String.raw`
- Stirrups are closest near supports, where shear is largest, and spaced out towards mid-span.
- Beam bars are extended past column faces by at least $L_d$; laps are staggered and placed away from maximum moment.
`,
    mistakes: String.raw`
- Forgetting to subtract the concrete share: design stirrups for $V_u - \tau_c bd$, not $V_u$.
- Providing stirrups at spacing over 300 mm because $0.75d$ allows it.
- Using plain-bar $\tau_{bd}$ for HYSD bars (missing the 60% increase).
- Reading $\tau_c$ from the table with the **total** steel instead of the tension steel percentage.
`,
    tips: String.raw`
- **47φ** (Fe 415, M20, deformed, tension) is a handy number to remember for $L_d$.
- The real exam console shows the IS 456 table (Tables 19 and 20), so focus on the procedure, not memorising every $\tau_c$.
`,
    recap: String.raw`Check $\tau_v = V_u/bd$ against $\tau_c$ (Table 19) and $\tau_{c,max}$ (Table 20); design stirrups for $V_u - \tau_c bd$ with $s_v = 0.87f_yA_{sv}d/V_{us}$, spacing ≤ 0.75d and 300 mm. Development length $L_d = \phi(0.87f_y)/4\tau_{bd}$, with τbd raised 60% for deformed bars.`,
    checklist: ["I can compute τv and choose the design case", "I can design vertical stirrups", "I know the minimum and maximum stirrup rules", "I can compute Ld for plain and HYSD bars", "I know lap length rules"],
    hi: {
      title: "अपरूपण अभिकल्पन, बंध एवं विकास लंबाई",
      summary: "नाममात्र अपरूपण प्रतिबल, IS 456 से τc व τc,max, न्यूनतम व अभिकल्पित रकाब, अधिकतम अंतराल, विकास लंबाई Ld = φσs/4τbd तथा लैप लंबाई।",
      intro: String.raw`धरनें केवल मुड़ती नहीं: आधारों के पास अपरूपण से उत्पन्न **विकर्ण तनाव** उन्हें फाड़ सकता है। रकाब (स्टिरप) वह अपरूपण लेते हैं जो कंक्रीट नहीं ले सकता। और इस्पात छड़ें तभी काम करती हैं जब वे कंक्रीट में पर्याप्त दूर तक **लंगरबद्ध** हों ताकि अपना प्रतिबल विकसित कर सकें — यही विकास लंबाई है।`,
      objectives: ["τv निकालकर τc व τc,max से तुलना", "ऊर्ध्वाधर रकाब अभिकल्पित करना व अंतराल सीमाएँ जाँचना", "सादी व विरूपित छड़ों हेतु विकास लंबाई निकालना", "लैप लंबाई के नियम याद रखना"],
      prerequisites: ["LSM बंकन की मूल बातें", "अपरूपण बल आरेख"],
      shortNotes: String.raw`
- $\tau_v = \dfrac{V_u}{bd}$। $\tau_c$ (IS 456 तालिका 19, $p_t$ व ग्रेड पर निर्भर) और $\tau_{c,max}$ (तालिका 20: M20 2.8, M25 3.1 MPa) से तुलना करें।
- $\tau_v > \tau_{c,max}$: काट का **पुनः अभिकल्पन**। $\tau_c < \tau_v \le \tau_{c,max}$: रकाब अभिकल्पित करें। $\tau_v \le \tau_c$: न्यूनतम रकाब।
- ऊर्ध्वाधर रकाब: $V_{us} = \dfrac{0.87 f_y A_{sv} d}{s_v}$, जहाँ $V_{us} = V_u - \tau_c bd$।
- न्यूनतम: $\dfrac{A_{sv}}{b\,s_v} \ge \dfrac{0.4}{0.87 f_y}$। अधिकतम अंतराल: **0.75d या 300 mm**, जो कम हो।
- $L_d = \dfrac{\phi\,\sigma_s}{4\,\tau_{bd}}$, $\sigma_s = 0.87f_y$। $\tau_{bd}$ (सादी, तनाव): M20 1.2, M25 1.4, M30 1.5 MPa; **विरूपित छड़ों हेतु +60%**, संपीडन में +25%।
- Fe 415, M20, विरूपित छड़ें: $L_d \approx 47\phi$।
`,
      body: String.raw`
## नाममात्र अपरूपण प्रतिबल
$$\tau_v = \frac{V_u}{b\,d}$$

**कंक्रीट का अभिकल्पित अपरूपण सामर्थ्य** $\tau_c$ IS 456 तालिका 19 से, तनाव इस्पात प्रतिशत $p_t = 100A_{st}/bd$ व ग्रेड के आधार पर। M20 हेतु यह 0.28 MPa ($p_t \le 0.15$) से 0.82 MPa ($p_t \ge 2.5$) तक बढ़ता है।

**अधिकतम अपरूपण प्रतिबल** $\tau_{c,max}$ (तालिका 20): M15 2.5, M20 2.8, M25 3.1, M30 3.5, M35 3.7, M40 व अधिक 4.0 MPa। इससे ऊपर रकाब सहायता नहीं कर सकते: वेब कुचल जाएगा, अतः काट बड़ी करनी होगी।

## अभिकल्पन प्रक्रिया
| स्थिति | कार्यवाही |
|---|---|
| $\tau_v > \tau_{c,max}$ | $b$ या $d$ बढ़ाएँ |
| $\tau_c < \tau_v \le \tau_{c,max}$ | $V_{us} = V_u - \tau_c b d$ हेतु रकाब अभिकल्पित करें |
| $\tau_v \le \tau_c$ | न्यूनतम रकाब दें |

**ऊर्ध्वाधर रकाब:**
$$V_{us} = \frac{0.87 f_y A_{sv} d}{s_v} \quad\Rightarrow\quad s_v = \frac{0.87 f_y A_{sv} d}{V_{us}}$$

**मोड़ी गई छड़ें** अपरूपण बाँट सकती हैं, पर $V_{us}$ का आधे से अधिक नहीं।

**न्यूनतम अपरूपण प्रबलन** (अचानक विकर्ण दरार रोकता है):
$$\frac{A_{sv}}{b\,s_v} \ge \frac{0.4}{0.87 f_y}$$

**अधिकतम अंतराल:** ऊर्ध्वाधर रकाब हेतु $0.75d$, और कभी भी **300 mm** से अधिक नहीं।

## बंध एवं विकास लंबाई
**बंध** इस्पात व कंक्रीट की पकड़ है जो प्रतिबल स्थानांतरित करती है। छड़ को अधिकतम प्रतिबल वाले बिंदु से आगे **विकास लंबाई** तक बढ़ाना चाहिए:

$$L_d = \frac{\phi\,\sigma_s}{4\,\tau_{bd}}, \qquad \sigma_s = 0.87 f_y$$

तनाव में सादी छड़ों हेतु अभिकल्पित बंध प्रतिबल $\tau_{bd}$: M20 1.2, M25 1.4, M30 1.5, M35 1.7, M40 1.9 MPa। विरूपित (HYSD) छड़ों हेतु **60%** और संपीडन में **25%** बढ़ाएँ।

## लैप व लंगरबंदी
- **लैप लंबाई:** बंकन तनाव में $L_d$ व $30\phi$ में से बड़ी; प्रत्यक्ष तनाव में $2L_d$ या $30\phi$; संपीडन में $L_d$ (संपीडन) व $24\phi$ में से बड़ी।
- **लंगरबंदी मान:** मानक 90° मोड़ $8\phi$ और 180° हुक $16\phi$ जोड़ता है (प्रत्येक में 4φ मोड़ त्रिज्या गिनी गई)।
- सरल आधारों पर $L_d \le 1.3\,M_1/V + L_0$ (यह जाँच कि आधार के पास छड़ें अधिक मोटी न हों)।
`,
      examples: String.raw`
**उदाहरण: रकाब अभिकल्पन।** $b$ = 250 mm, $d$ = 450 mm, $V_u$ = 150 kN, M20, Fe 415, $p_t$ = 1.0% (अतः $\tau_c$ = 0.62 MPa)।

$$\tau_v = \frac{150\,000}{250 \times 450} = 1.33\ \text{MPa} \quad(\tau_c = 0.62 < \tau_v < \tau_{c,max} = 2.8)$$

$$V_{us} = 150 - \frac{0.62 \times 250 \times 450}{1000} = 150 - 69.75 = 80.25\ \text{kN}$$

2-भुजा 8 mm रकाब ($A_{sv}$ = 100.5 mm²) से:

$$s_v = \frac{0.87 \times 415 \times 100.5 \times 450}{80\,250} = 203\ \text{mm}$$

**8 mm 2-भुजा रकाब 200 mm c/c** दें, जो $0.75d$ = 337 mm व 300 mm के भीतर है।

**उदाहरण: विकास लंबाई।** 16 mm HYSD छड़, Fe 415, M20: $\tau_{bd} = 1.2 \times 1.6 = 1.92$ MPa।

$$L_d = \frac{16 \times 0.87 \times 415}{4 \times 1.92} = \frac{5776.8}{7.68} = 752\ \text{mm} \approx 47\phi$$
`,
      applications: String.raw`
- रकाब आधारों के पास, जहाँ अपरूपण सर्वाधिक है, सबसे पास-पास और मध्य-विस्तार की ओर दूर-दूर रखे जाते हैं।
- धरन की छड़ें स्तंभ फलक से कम से कम $L_d$ आगे बढ़ाई जाती हैं; लैप क्रमबद्ध (staggered) और अधिकतम आघूर्ण से दूर रखे जाते हैं।
`,
      mistakes: String.raw`
- कंक्रीट का हिस्सा घटाना भूलना: रकाब $V_u$ नहीं, $V_u - \tau_c bd$ हेतु अभिकल्पित करें।
- $0.75d$ अनुमति दे तो भी 300 mm से अधिक अंतराल पर रकाब देना।
- HYSD छड़ों हेतु सादी छड़ का $\tau_{bd}$ लेना (60% वृद्धि छूट जाना)।
- तालिका से $\tau_c$ पढ़ते समय तनाव इस्पात प्रतिशत की जगह **कुल** इस्पात लेना।
`,
      tips: String.raw`
- **47φ** (Fe 415, M20, विरूपित, तनाव) $L_d$ हेतु याद रखने योग्य अंक है।
- वास्तविक परीक्षा कंसोल IS 456 की तालिकाएँ (19 व 20) दिखाता है; हर $\tau_c$ रटने के बजाय प्रक्रिया पर ध्यान दें।
`,
      recap: String.raw`$\tau_v = V_u/bd$ की तुलना $\tau_c$ (तालिका 19) व $\tau_{c,max}$ (तालिका 20) से करें; $V_u - \tau_c bd$ हेतु $s_v = 0.87f_yA_{sv}d/V_{us}$ से रकाब, अंतराल ≤ 0.75d व 300 mm। विकास लंबाई $L_d = \phi(0.87f_y)/4\tau_{bd}$, विरूपित छड़ों हेतु τbd 60% अधिक।`,
      checklist: ["मैं τv निकालकर अभिकल्पन स्थिति चुन सकता हूँ", "मैं ऊर्ध्वाधर रकाब अभिकल्पित कर सकता हूँ", "मुझे न्यूनतम व अधिकतम रकाब नियम पता हैं", "मैं सादी व HYSD छड़ों हेतु Ld निकाल सकता हूँ", "मुझे लैप लंबाई के नियम पता हैं"],
    },
  },

  // ───────────────────────── Slabs ─────────────────────────
  {
    topic: "rcc-slabs",
    slug: "rcc-slab-design",
    difficulty: "intermediate",
    minutes: 35,
    title: "Design of One-Way & Two-Way Slabs",
    summary: "When a slab is one-way or two-way, span/depth ratios for deflection, effective span, minimum and maximum reinforcement and spacing rules, with a full one-way slab design.",
    intro: String.raw`Slabs are the most repeated RCC element in any building. Their design is usually governed by **deflection** (thickness) and by **detailing rules** (minimum steel, spacing), which are exactly what SSC asks.`,
    objectives: ["Classify a slab as one-way or two-way", "Fix thickness from span/depth ratios", "Compute design moment and check Mu,lim", "Apply minimum steel, bar size and spacing rules"],
    prerequisites: ["LSM flexure", "Factored loads"],
    shortNotes: String.raw`
- One-way if $L_y/L_x > 2$; two-way if $L_y/L_x \le 2$ (supported on all four sides).
- Basic span/effective depth: **cantilever 7, simply supported 20, continuous 26** (spans up to 10 m), multiplied by a modification factor for tension steel.
- Minimum steel: **0.12%** of gross area (HYSD), **0.15%** (mild steel).
- Max bar diameter = $D/8$.
- Spacing: main bars ≤ **3d or 300 mm**; distribution bars ≤ **5d or 450 mm**.
- Effective span: the lesser of (clear span + d) and (c/c of supports).
- Slabs usually don't need shear stirrups; $\tau_c$ is enhanced by the factor $k$ for thin slabs.
`,
    body: String.raw`
## One-way vs two-way
- **One-way slab:** supported on two opposite sides, or on four sides with $L_y/L_x > 2$. It bends mainly along the short span; main steel runs along the short span, with distribution steel across it.
- **Two-way slab:** supported on four sides with $L_y/L_x \le 2$. It bends in both directions, with moments from IS 456 coefficients: $M_x = \alpha_x w L_x^2$, $M_y = \alpha_y w L_x^2$. Corners of restrained slabs need **torsion steel**.

## Thickness from deflection (IS 456 Cl. 23.2)
| Support | Basic span / effective depth |
|---|---|
| Cantilever | 7 |
| Simply supported | 20 |
| Continuous | 26 |

These are multiplied by a **modification factor** (1.0–2.0) that depends on the steel stress and percentage; slabs with low steel get high factors, so slabs are usually thinner than beams for the same span. For spans above 10 m (except cantilevers) multiply by 10/span.

## Effective span
The lesser of: clear span + effective depth, or centre-to-centre of supports. For a cantilever: length to the face of the support + $d/2$.

## Reinforcement rules (IS 456 Cl. 26.5.2)
| Rule | Value |
|---|---|
| Minimum steel, either direction | 0.12% of $bD$ (HYSD); 0.15% (mild steel) |
| Maximum bar diameter | $D/8$ |
| Main bar spacing | ≤ 3d or 300 mm |
| Distribution bar spacing | ≤ 5d or 450 mm |
| Nominal cover | 20 mm (mild exposure) |

## Shear in slabs
Slabs normally carry shear without stirrups. IS 456 raises $\tau_c$ by a factor $k$ (1.3 for $D \le 150$ mm, decreasing to 1.0 at 300 mm).
`,
    examples: String.raw`
**Example: one-way simply supported slab.** Effective span 3.5 m; live load 3 kN/m²; floor finish 1 kN/m²; M20, Fe 415.

**1. Thickness.** Take $L/d = 20 \times 1.4$ (modification factor for low steel) $= 28$: $d = 3500/28 = 125$ mm. With 20 mm cover and 10 mm bars, $D = 125 + 20 + 5 = 150$ mm.

**2. Loads (per m width).** Self-weight $0.15 \times 25 = 3.75$; finish 1.0; live 3.0 → $w = 7.75$ kN/m², so $w_u = 1.5 \times 7.75 = 11.625$ kN/m.

**3. Moment.**
$$M_u = \frac{w_u L^2}{8} = \frac{11.625 \times 3.5^2}{8} = 17.8\ \text{kN·m per m}$$

**4. Check depth.** $M_{u,lim} = 0.138 \times 20 \times 1000 \times 125^2 = 43.1$ kN·m > 17.8, so the section is under-reinforced. ✓

**5. Minimum steel.** $0.12\% \times 1000 \times 150 = 180$ mm²/m. The steel needed for 17.8 kN·m (≈ 420 mm²/m) governs, so provide **10 mm bars at 180 mm c/c** (436 mm²/m); spacing ≤ 3d = 375 and 300 ✓.
`,
    applications: String.raw`
- Floor and roof slabs of buildings, staircase waist slabs (designed as one-way inclined slabs), and the slab parts of T-beams.
- Two-way slabs in square-ish rooms save steel compared with one-way slabs.
`,
    mistakes: String.raw`
- Calling a slab supported on four sides "two-way" when $L_y/L_x > 2$. It behaves as one-way.
- Using 0.12% for mild steel. Mild steel needs 0.15%.
- Spacing main bars at 5d. That limit is for distribution bars.
- Taking the span/depth ratio for a continuous slab as 20 (it's 26).
`,
    tips: String.raw`
- Numbers to memorise: **2** (Ly/Lx), **7/20/26**, **0.12/0.15%**, **3d-300 / 5d-450**, **D/8**.
`,
    recap: String.raw`A slab is two-way if $L_y/L_x \le 2$. Thickness comes from span/depth (7, 20, 26 × modification factor); moments from $wL^2/8$ (one-way) or IS coefficients (two-way). Detailing: 0.12% min HYSD steel, bars ≤ D/8, spacing 3d/300 (main) and 5d/450 (distribution).`,
    checklist: ["I can classify a slab as one-way or two-way", "I know the basic span/depth ratios", "I can design a one-way slab end-to-end", "I know minimum steel and spacing rules", "I know the maximum bar diameter rule"],
    hi: {
      title: "एक-दिशीय एवं द्वि-दिशीय स्लैब का अभिकल्पन",
      summary: "स्लैब कब एक-दिशीय या द्वि-दिशीय है, विक्षेप हेतु विस्तार/गहराई अनुपात, प्रभावी विस्तार, न्यूनतम व अधिकतम प्रबलन व अंतराल नियम, तथा पूर्ण एक-दिशीय स्लैब अभिकल्पन।",
      intro: String.raw`किसी भी भवन में स्लैब सबसे अधिक दोहराया जाने वाला RCC अवयव है। इसका अभिकल्पन प्रायः **विक्षेप** (मोटाई) और **विवरण नियमों** (न्यूनतम इस्पात, अंतराल) से नियंत्रित होता है — और SSC ठीक यही पूछता है।`,
      objectives: ["स्लैब को एक-दिशीय या द्वि-दिशीय में वर्गीकृत करना", "विस्तार/गहराई अनुपात से मोटाई तय करना", "अभिकल्पित आघूर्ण निकालकर Mu,lim जाँचना", "न्यूनतम इस्पात, छड़ आकार व अंतराल नियम लगाना"],
      prerequisites: ["LSM बंकन", "गुणित भार"],
      shortNotes: String.raw`
- एक-दिशीय यदि $L_y/L_x > 2$; द्वि-दिशीय यदि $L_y/L_x \le 2$ (चारों ओर से आलंबित)।
- मूल विस्तार/प्रभावी गहराई: **कैंटिलीवर 7, शुद्धालंबित 20, सतत 26** (10 m तक विस्तार), तनाव इस्पात हेतु संशोधन गुणांक से गुणा।
- न्यूनतम इस्पात: सकल क्षेत्र का **0.12%** (HYSD), **0.15%** (मृदु इस्पात)।
- अधिकतम छड़ व्यास = $D/8$।
- अंतराल: मुख्य छड़ें ≤ **3d या 300 mm**; वितरण छड़ें ≤ **5d या 450 mm**।
- प्रभावी विस्तार: (स्वच्छ विस्तार + d) व (आधारों के केंद्र से केंद्र) में से कम।
- स्लैब में प्रायः अपरूपण रकाब नहीं चाहिए; पतले स्लैब हेतु $\tau_c$ गुणांक $k$ से बढ़ाया जाता है।
`,
      body: String.raw`
## एक-दिशीय बनाम द्वि-दिशीय
- **एक-दिशीय स्लैब:** दो सम्मुख किनारों पर, या $L_y/L_x > 2$ के साथ चारों किनारों पर आलंबित। मुख्यतः छोटे विस्तार की दिशा में मुड़ता है; मुख्य इस्पात छोटे विस्तार में, वितरण इस्पात उसके लंबवत।
- **द्वि-दिशीय स्लैब:** $L_y/L_x \le 2$ के साथ चारों किनारों पर आलंबित। दोनों दिशाओं में मुड़ता है; आघूर्ण IS 456 गुणांकों से: $M_x = \alpha_x w L_x^2$, $M_y = \alpha_y w L_x^2$। अवरुद्ध स्लैब के कोनों पर **ऐंठन इस्पात** चाहिए।

## विक्षेप से मोटाई (IS 456 खंड 23.2)
| आधार | मूल विस्तार / प्रभावी गहराई |
|---|---|
| कैंटिलीवर | 7 |
| शुद्धालंबित | 20 |
| सतत | 26 |

इन्हें **संशोधन गुणांक** (1.0–2.0) से गुणा करते हैं जो इस्पात प्रतिबल व प्रतिशत पर निर्भर है; कम इस्पात वाले स्लैब को अधिक गुणांक मिलता है, इसलिए समान विस्तार पर स्लैब प्रायः धरन से पतले होते हैं। 10 m से अधिक विस्तार (कैंटिलीवर छोड़कर) पर 10/विस्तार से गुणा करें।

## प्रभावी विस्तार
इनमें से कम: स्वच्छ विस्तार + प्रभावी गहराई, या आधारों का केंद्र से केंद्र। कैंटिलीवर हेतु: आधार फलक तक लंबाई + $d/2$।

## प्रबलन नियम (IS 456 खंड 26.5.2)
| नियम | मान |
|---|---|
| किसी भी दिशा में न्यूनतम इस्पात | $bD$ का 0.12% (HYSD); 0.15% (मृदु इस्पात) |
| अधिकतम छड़ व्यास | $D/8$ |
| मुख्य छड़ अंतराल | ≤ 3d या 300 mm |
| वितरण छड़ अंतराल | ≤ 5d या 450 mm |
| नाममात्र आवरण | 20 mm (मृदु अनावरण) |

## स्लैब में अपरूपण
स्लैब सामान्यतः बिना रकाब के अपरूपण वहन करते हैं। IS 456 $\tau_c$ को गुणांक $k$ से बढ़ाता है ($D \le 150$ mm हेतु 1.3, 300 mm पर घटकर 1.0)।
`,
      examples: String.raw`
**उदाहरण: एक-दिशीय शुद्धालंबित स्लैब।** प्रभावी विस्तार 3.5 m; जीवित भार 3 kN/m²; फर्श सज्जा 1 kN/m²; M20, Fe 415।

**1. मोटाई।** $L/d = 20 \times 1.4$ (कम इस्पात हेतु संशोधन गुणांक) $= 28$ लें: $d = 3500/28 = 125$ mm। 20 mm आवरण व 10 mm छड़ों से $D = 125 + 20 + 5 = 150$ mm।

**2. भार (प्रति m चौड़ाई)।** स्व-भार $0.15 \times 25 = 3.75$; सज्जा 1.0; जीवित 3.0 → $w = 7.75$ kN/m², अतः $w_u = 1.5 \times 7.75 = 11.625$ kN/m।

**3. आघूर्ण।**
$$M_u = \frac{w_u L^2}{8} = \frac{11.625 \times 3.5^2}{8} = 17.8\ \text{kN·m प्रति m}$$

**4. गहराई जाँच।** $M_{u,lim} = 0.138 \times 20 \times 1000 \times 125^2 = 43.1$ kN·m > 17.8, अतः काट न्यून-प्रबलित है। ✓

**5. न्यूनतम इस्पात।** $0.12\% \times 1000 \times 150 = 180$ mm²/m। 17.8 kN·m हेतु आवश्यक इस्पात (≈ 420 mm²/m) नियंत्रक है, अतः **10 mm छड़ें 180 mm c/c** (436 mm²/m) दें; अंतराल ≤ 3d = 375 व 300 ✓।
`,
      applications: String.raw`
- भवनों के फर्श व छत स्लैब, सीढ़ी के वेस्ट स्लैब (एक-दिशीय झुके स्लैब के रूप में अभिकल्पित), तथा T-धरनों के स्लैब भाग।
- लगभग वर्गाकार कमरों में द्वि-दिशीय स्लैब एक-दिशीय की तुलना में इस्पात बचाते हैं।
`,
      mistakes: String.raw`
- $L_y/L_x > 2$ होने पर भी चारों ओर आलंबित स्लैब को "द्वि-दिशीय" कहना; वह एक-दिशीय व्यवहार करता है।
- मृदु इस्पात हेतु 0.12% लेना; मृदु इस्पात हेतु 0.15% चाहिए।
- मुख्य छड़ें 5d पर रखना; वह सीमा वितरण छड़ों की है।
- सतत स्लैब हेतु विस्तार/गहराई अनुपात 20 लेना (यह 26 है)।
`,
      tips: String.raw`
- याद रखने योग्य अंक: **2** (Ly/Lx), **7/20/26**, **0.12/0.15%**, **3d-300 / 5d-450**, **D/8**।
`,
      recap: String.raw`$L_y/L_x \le 2$ हो तो स्लैब द्वि-दिशीय है। मोटाई विस्तार/गहराई (7, 20, 26 × संशोधन गुणांक) से; आघूर्ण $wL^2/8$ (एक-दिशीय) या IS गुणांकों (द्वि-दिशीय) से। विवरण: न्यूनतम HYSD इस्पात 0.12%, छड़ ≤ D/8, अंतराल 3d/300 (मुख्य) व 5d/450 (वितरण)।`,
      checklist: ["मैं स्लैब को एक-दिशीय या द्वि-दिशीय में वर्गीकृत कर सकता हूँ", "मुझे मूल विस्तार/गहराई अनुपात पता हैं", "मैं एक-दिशीय स्लैब का पूरा अभिकल्पन कर सकता हूँ", "मुझे न्यूनतम इस्पात व अंतराल नियम पता हैं", "मुझे अधिकतम छड़ व्यास नियम पता है"],
    },
  },

  // ───────────────────────── Columns & footings ─────────────────────────
  {
    topic: "rcc-columns-footings",
    slug: "rcc-columns-isolated-footings",
    difficulty: "intermediate",
    minutes: 40,
    title: "Design of Columns & Isolated Footings",
    summary: "Short vs slender columns, minimum eccentricity, Pu = 0.4fckAc + 0.67fyAsc, longitudinal and lateral tie rules, and sizing and checking an isolated footing for bending and punching shear.",
    intro: String.raw`Columns carry the building down to the footings, and footings spread that load onto soil. Both are compression members governed by a short list of IS 456 rules. Questions on "minimum steel", "tie spacing" or "critical section for punching shear" appear every year.`,
    objectives: ["Classify short and slender columns", "Compute the axial capacity of a short column", "Apply longitudinal and tie detailing rules", "Size an isolated footing and locate its critical sections"],
    prerequisites: ["Design philosophy (partial safety factors)", "Bearing capacity of soil"],
    shortNotes: String.raw`
- Short column if $L_{ex}/D$ and $L_{ey}/b$ are both **< 12**; otherwise slender (extra moments).
- Minimum eccentricity $e_{min} = \dfrac{L}{500} + \dfrac{D}{30} \ge 20$ mm.
- If $e_{min} \le 0.05D$: $P_u = 0.4f_{ck}A_c + 0.67f_yA_{sc}$. Helical ties raise it by **5%**.
- Longitudinal steel **0.8% – 4%** (6% max including laps); at least **4 bars** (rectangular), **6** (circular); bar diameter ≥ **12 mm**.
- Tie diameter ≥ $\tfrac14$ of the largest bar and ≥ 6 mm; pitch ≤ least lateral dimension, $16\phi_{min}$ and 300 mm.
- Cover: columns 40 mm, footings 50 mm. Footing edge depth ≥ **150 mm**.
- Critical sections: bending at the column face; one-way shear at **d**; punching shear at **d/2** from the face.
`,
    body: String.raw`
## Short and slender columns
The **effective length** depends on end restraint, like Euler columns. A column is **short** if $L_e/D < 12$ about both axes; otherwise it is **slender** and must be designed for additional moments from lateral deflection.

## Minimum eccentricity
Every column must be designed for at least

$$e_{min} = \frac{L}{500} + \frac{D}{30}, \quad \text{not less than } 20 \text{ mm}$$

## Axially loaded short columns
When $e_{min} \le 0.05D$, IS 456 allows

$$P_u = 0.4 f_{ck} A_c + 0.67 f_y A_{sc}$$

where $A_c$ is the net concrete area ($A_g - A_{sc}$). The reduced factors (0.4 instead of 0.446; 0.67 instead of 0.87) allow for the minimum eccentricity. Closely spaced **helical** reinforcement increases capacity by 5%.

## Detailing rules (IS 456 Cl. 26.5.3)
| Item | Rule |
|---|---|
| Longitudinal steel | 0.8% to 4% (6% at laps) of $A_g$ |
| Number of bars | ≥ 4 (rectangular), ≥ 6 (circular) |
| Bar diameter | ≥ 12 mm |
| Tie diameter | ≥ largest bar/4 and ≥ 6 mm |
| Tie pitch | ≤ least lateral dimension, 16 × smallest longitudinal bar, 300 mm |
| Nominal cover | 40 mm (or the bar diameter, if larger) |

## Isolated footings
1. **Area** = (column load + about 10% self-weight) / safe bearing capacity.
2. **Net upward pressure** for design = factored column load / area.
3. **Bending** is checked at the face of the column.
4. **One-way shear** is checked at distance $d$ from the face.
5. **Two-way (punching) shear** is checked on a perimeter at $d/2$ from the face, against $k_s\,0.25\sqrt{f_{ck}}$.
6. **Edge depth** ≥ 150 mm (on soil); bars must be developed beyond the critical section.
`,
    examples: String.raw`
**Example 1: column capacity.** 400 × 400 mm column, M20, Fe 415, $A_{sc}$ = 1% of $A_g$.

$$A_g = 160\,000,\quad A_{sc} = 1600,\quad A_c = 158\,400\ \text{mm}^2$$

$$P_u = 0.4 \times 20 \times 158\,400 + 0.67 \times 415 \times 1600 = 1\,267\,200 + 444\,880 = 1\,712\,080\ \text{N} \approx 1712\ \text{kN}$$

**Example 2: minimum eccentricity.** $L$ = 3.5 m, $D$ = 400 mm: $e_{min} = 3500/500 + 400/30 = 7 + 13.3 = 20.3$ mm (≥ 20 mm ✓). Since $0.05D = 20$ mm and $e_{min}$ slightly exceeds it, the simple axial formula is marginal; strictly, design for the moment $P_u \times e_{min}$.

**Example 3: footing area.** Service column load 800 kN, safe bearing capacity 200 kN/m², 10% for self-weight:

$$A = \frac{1.1 \times 800}{200} = 4.4\ \text{m}^2 \Rightarrow 2.1\ \text{m} \times 2.1\ \text{m}\ (4.41\ \text{m}^2)$$
`,
    applications: String.raw`
- Ground-floor columns of multi-storey buildings carry the largest axial loads; their size and steel decrease up the building.
- Isolated footings suit firm soil and moderate loads; combined footings are used near property lines.
`,
    mistakes: String.raw`
- Using $A_g$ instead of $A_c = A_g - A_{sc}$ in the concrete term.
- Taking the tie pitch as 16 × the **largest** bar. It's the smallest longitudinal bar.
- Checking punching shear at $d$ from the column face. It's at $d/2$.
- Forgetting to add self-weight when sizing footing area, or adding it again when computing net upward pressure.
`,
    tips: String.raw`
- Column numbers: **12** (L/D), **0.8–4%**, **4/6 bars**, **12 mm**, **16φ/300 mm**, **40 mm cover**.
- Footing numbers: **150 mm edge**, **50 mm cover**, critical sections at **face / d / d/2**.
`,
    recap: String.raw`Columns are short when $L_e/D < 12$; design for $e_{min} = L/500 + D/30 \ge 20$ mm; capacity $0.4f_{ck}A_c + 0.67f_yA_{sc}$ (×1.05 with helical ties). Steel 0.8–4%, ≥ 4 bars of ≥ 12 mm, ties at ≤ min(b, 16φ, 300). Footings: area from SBC; check bending at the face, one-way shear at d and punching at d/2.`,
    checklist: ["I can classify short and slender columns", "I can compute emin", "I can compute Pu of a short axially loaded column", "I know longitudinal and tie detailing rules", "I know the critical sections of an isolated footing"],
    hi: {
      title: "स्तंभ एवं पृथक नींव का अभिकल्पन",
      summary: "लघु बनाम तनु स्तंभ, न्यूनतम उत्केंद्रता, Pu = 0.4fckAc + 0.67fyAsc, अनुदैर्ध्य व पार्श्व टाई नियम, तथा पृथक नींव का आकार निर्धारण व बंकन तथा वेधन अपरूपण जाँच।",
      intro: String.raw`स्तंभ भवन का भार नींव तक ले जाते हैं, और नींव उस भार को मृदा पर फैलाती है। दोनों IS 456 के कुछ नियमों से नियंत्रित संपीडन अवयव हैं। "न्यूनतम इस्पात", "टाई अंतराल" या "वेधन अपरूपण का क्रांतिक काट" वाले प्रश्न हर वर्ष आते हैं।`,
      objectives: ["लघु व तनु स्तंभों का वर्गीकरण", "लघु स्तंभ की अक्षीय क्षमता निकालना", "अनुदैर्ध्य व टाई विवरण नियम लगाना", "पृथक नींव का आकार व उसके क्रांतिक काट तय करना"],
      prerequisites: ["अभिकल्पन दर्शन (आंशिक सुरक्षा गुणांक)", "मृदा की धारण क्षमता"],
      shortNotes: String.raw`
- लघु स्तंभ यदि $L_{ex}/D$ व $L_{ey}/b$ दोनों **< 12**; अन्यथा तनु (अतिरिक्त आघूर्ण)।
- न्यूनतम उत्केंद्रता $e_{min} = \dfrac{L}{500} + \dfrac{D}{30} \ge 20$ mm।
- यदि $e_{min} \le 0.05D$: $P_u = 0.4f_{ck}A_c + 0.67f_yA_{sc}$। कुंडलित टाई इसे **5%** बढ़ाती हैं।
- अनुदैर्ध्य इस्पात **0.8% – 4%** (लैप सहित अधिकतम 6%); न्यूनतम **4 छड़ें** (आयताकार), **6** (वृत्ताकार); छड़ व्यास ≥ **12 mm**।
- टाई व्यास ≥ सबसे बड़ी छड़ का $\tfrac14$ और ≥ 6 mm; पिच ≤ न्यूनतम पार्श्व विमा, $16\phi_{min}$ व 300 mm।
- आवरण: स्तंभ 40 mm, नींव 50 mm। नींव की किनारी गहराई ≥ **150 mm**।
- क्रांतिक काट: बंकन स्तंभ फलक पर; एक-दिशीय अपरूपण **d** पर; वेधन अपरूपण फलक से **d/2** पर।
`,
      body: String.raw`
## लघु एवं तनु स्तंभ
**प्रभावी लंबाई** सिरा-अवरोध पर निर्भर है, ऑयलर स्तंभों की तरह। स्तंभ **लघु** है यदि दोनों अक्षों के परितः $L_e/D < 12$; अन्यथा **तनु** है और पार्श्व विक्षेप से उत्पन्न अतिरिक्त आघूर्णों हेतु अभिकल्पित होना चाहिए।

## न्यूनतम उत्केंद्रता
हर स्तंभ कम से कम इस उत्केंद्रता हेतु अभिकल्पित होना चाहिए:

$$e_{min} = \frac{L}{500} + \frac{D}{30}, \quad 20 \text{ mm से कम नहीं}$$

## अक्षीय भारित लघु स्तंभ
जब $e_{min} \le 0.05D$, IS 456 अनुमति देता है:

$$P_u = 0.4 f_{ck} A_c + 0.67 f_y A_{sc}$$

जहाँ $A_c$ शुद्ध कंक्रीट क्षेत्र ($A_g - A_{sc}$) है। घटे गुणांक (0.446 के स्थान पर 0.4; 0.87 के स्थान पर 0.67) न्यूनतम उत्केंद्रता का ध्यान रखते हैं। पास-पास **कुंडलित** प्रबलन क्षमता 5% बढ़ाता है।

## विवरण नियम (IS 456 खंड 26.5.3)
| मद | नियम |
|---|---|
| अनुदैर्ध्य इस्पात | $A_g$ का 0.8% से 4% (लैप पर 6%) |
| छड़ों की संख्या | ≥ 4 (आयताकार), ≥ 6 (वृत्ताकार) |
| छड़ व्यास | ≥ 12 mm |
| टाई व्यास | ≥ सबसे बड़ी छड़/4 तथा ≥ 6 mm |
| टाई पिच | ≤ न्यूनतम पार्श्व विमा, 16 × सबसे छोटी अनुदैर्ध्य छड़, 300 mm |
| नाममात्र आवरण | 40 mm (या छड़ व्यास, जो अधिक हो) |

## पृथक नींव
1. **क्षेत्रफल** = (स्तंभ भार + लगभग 10% स्व-भार) / सुरक्षित धारण क्षमता।
2. अभिकल्पन हेतु **शुद्ध ऊर्ध्वमुखी दाब** = गुणित स्तंभ भार / क्षेत्रफल।
3. **बंकन** स्तंभ फलक पर जाँचें।
4. **एक-दिशीय अपरूपण** फलक से $d$ दूरी पर।
5. **द्वि-दिशीय (वेधन) अपरूपण** फलक से $d/2$ पर परिधि पर, $k_s\,0.25\sqrt{f_{ck}}$ के विरुद्ध।
6. **किनारी गहराई** ≥ 150 mm (मृदा पर); छड़ें क्रांतिक काट से आगे विकसित होनी चाहिए।
`,
      examples: String.raw`
**उदाहरण 1: स्तंभ क्षमता।** 400 × 400 mm स्तंभ, M20, Fe 415, $A_{sc}$ = $A_g$ का 1%।

$$A_g = 160\,000,\quad A_{sc} = 1600,\quad A_c = 158\,400\ \text{mm}^2$$

$$P_u = 0.4 \times 20 \times 158\,400 + 0.67 \times 415 \times 1600 = 1\,267\,200 + 444\,880 = 1\,712\,080\ \text{N} \approx 1712\ \text{kN}$$

**उदाहरण 2: न्यूनतम उत्केंद्रता।** $L$ = 3.5 m, $D$ = 400 mm: $e_{min} = 3500/500 + 400/30 = 7 + 13.3 = 20.3$ mm। $0.05D = 0.05 \times 400 = 20$ mm, अतः $e_{min}$ इससे थोड़ा अधिक है और सरल सूत्र सीमांत है; आघूर्ण $P_u \times e_{min}$ हेतु अभिकल्पित करें।

**उदाहरण 3: नींव का क्षेत्रफल।** सेवा स्तंभ भार 800 kN, सुरक्षित धारण क्षमता 200 kN/m², स्व-भार हेतु 10%:

$$A = \frac{1.1 \times 800}{200} = 4.4\ \text{m}^2 \Rightarrow 2.1\ \text{m} \times 2.1\ \text{m}\ (4.41\ \text{m}^2)$$
`,
      applications: String.raw`
- बहुमंज़िला भवनों के भूतल स्तंभ सबसे अधिक अक्षीय भार वहन करते हैं; ऊपर की मंज़िलों में उनका आकार व इस्पात घटता है।
- पृथक नींव दृढ़ मृदा व मध्यम भार हेतु उपयुक्त; संपत्ति सीमा के पास संयुक्त नींव प्रयुक्त होती है।
`,
      mistakes: String.raw`
- कंक्रीट पद में $A_c = A_g - A_{sc}$ के बजाय $A_g$ लेना।
- टाई पिच को **सबसे बड़ी** छड़ का 16 गुना लेना; यह सबसे छोटी अनुदैर्ध्य छड़ का है।
- वेधन अपरूपण स्तंभ फलक से $d$ पर जाँचना; यह $d/2$ पर है।
- नींव क्षेत्रफल निकालते समय स्व-भार भूलना, या शुद्ध ऊर्ध्वमुखी दाब निकालते समय उसे फिर जोड़ना।
`,
      tips: String.raw`
- स्तंभ अंक: **12** (L/D), **0.8–4%**, **4/6 छड़ें**, **12 mm**, **16φ/300 mm**, **40 mm आवरण**।
- नींव अंक: **150 mm किनारी**, **50 mm आवरण**, क्रांतिक काट **फलक / d / d/2** पर।
`,
      recap: String.raw`$L_e/D < 12$ हो तो स्तंभ लघु है; $e_{min} = L/500 + D/30 \ge 20$ mm हेतु अभिकल्पन; क्षमता $0.4f_{ck}A_c + 0.67f_yA_{sc}$ (कुंडलित टाई से ×1.05)। इस्पात 0.8–4%, ≥ 12 mm की ≥ 4 छड़ें, टाई ≤ min(b, 16φ, 300) पर। नींव: क्षेत्रफल SBC से; फलक पर बंकन, d पर एक-दिशीय अपरूपण व d/2 पर वेधन जाँचें।`,
      checklist: ["मैं लघु व तनु स्तंभ का वर्गीकरण कर सकता हूँ", "मैं emin निकाल सकता हूँ", "मैं लघु अक्षीय भारित स्तंभ का Pu निकाल सकता हूँ", "मुझे अनुदैर्ध्य व टाई विवरण नियम पता हैं", "मुझे पृथक नींव के क्रांतिक काट पता हैं"],
    },
  },

  // ───────────────────────── Retaining walls ─────────────────────────
  {
    topic: "rcc-retaining-walls",
    slug: "rcc-retaining-walls",
    difficulty: "intermediate",
    minutes: 35,
    title: "Retaining Walls: Types, Stability & Proportioning",
    summary: "Gravity, cantilever and counterfort walls, earth pressure as the design load, stability checks against overturning, sliding and bearing (IS 456 Cl. 20), proportioning a cantilever wall, shear keys and drainage.",
    intro: String.raw`A retaining wall holds back soil at a different level: road cuttings, basements, bridge approaches. Paper II's official syllabus lists "Foundation and Retaining Walls" under Concrete Structures. Questions focus on wall **types**, the three **stability checks**, and simple **proportioning rules**.`,
    objectives: ["Choose a wall type for a given height", "Compute active thrust and its overturning moment", "Check overturning, sliding and base pressure", "Proportion a cantilever wall and detail its drainage"],
    prerequisites: ["Rankine earth pressure (Ka, Pa)", "Combined direct and bending stress (middle third)"],
    shortNotes: String.raw`
- **Gravity wall:** up to about 3 m; stability from its own weight (masonry or plain concrete).
- **Cantilever wall:** about 3–6/7 m; stem, toe slab and heel slab act as cantilevers.
- **Counterfort wall:** above about 6–7 m; counterforts tie stem and heel at intervals (stem and heel then span between them like continuous slabs).
- IS 456 Cl. 20: overturning: restoring moment ≥ **1.2 × (DL overturning) + 1.4 × (imposed overturning)**; sliding: **FS ≥ 1.4**.
- Base pressure: resultant within the **middle third** (no tension); $p_{max} \le$ SBC.
- Proportioning: base width ≈ **0.5–0.6 H**; toe ≈ **B/3**; stem ≈ **H/12** at the base (≥ 200 mm at the top).
- Shear key below the base increases sliding resistance; **weep holes** and a filter relieve water pressure.
`,
    body: String.raw`
## Types of retaining walls
| Type | Typical height | How it works |
|---|---|---|
| Gravity | ≤ 3 m | Mass resists overturning and sliding |
| Cantilever (T or L shape) | 3 – 6/7 m | RCC stem, toe and heel cantilevers; backfill on the heel adds stability |
| Counterfort | > 6–7 m | Triangular counterforts on the earth side tie stem to heel |
| Buttressed | > 6–7 m | Buttresses on the front (exposed) side; less common |

## Loads
- **Active earth pressure** from the backfill (Rankine): $P_a = \tfrac12K_a\gamma H^2$ at $H/3$, plus surcharge $K_aqH$ at $H/2$.
- **Water pressure** if drainage fails, which is why weep holes are essential.
- **Weights:** stem, base slab, and soil on the heel (which helps stability).
- **Passive resistance** in front of the toe is usually ignored, or taken only partly.

## Stability checks
1. **Overturning** about the toe: per IS 456 Cl. 20.1, the restoring moment ≥ 1.2 × overturning moment from characteristic dead load + 1.4 × that from imposed loads. Textbook practice often uses FS ≥ 1.5–2.0.
2. **Sliding:** $FS = \dfrac{\mu \sum W}{P_h} \ge 1.4$ (IS 456 Cl. 20.2). If it fails, add a **shear key** below the base.
3. **Bearing pressure:** the resultant should fall within the **middle third** of the base, so there's no tension. Then

$$p_{max,min} = \frac{\sum W}{B}\left(1 \pm \frac{6e}{B}\right) \le \text{SBC}$$

## Proportioning a cantilever wall (first trial)
| Part | Rule of thumb |
|---|---|
| Base width B | 0.5 H to 0.6 H |
| Toe projection | about B/3 |
| Stem thickness at base | about H/12 (≥ 200 mm at the top) |
| Base slab thickness | about H/12 |

**Design of members:** the stem is a vertical cantilever with main steel on the **earth face**; the heel slab bends with tension at the **top** (soil weight pushes down); the toe slab bends with tension at the **bottom** (soil pressure pushes up).

## Drainage
Weep holes (about 100 mm diameter at 1.5–3 m spacing), a graded filter or a geotextile behind the wall, and granular backfill prevent water pressure building up.
`,
    examples: String.raw`
**Example: stability of a cantilever wall.** H = 4 m, dry sand backfill $\gamma$ = 18 kN/m³, $\phi$ = 30°, no surcharge.

$$K_a = \frac13,\qquad P_a = \frac12 \times \frac13 \times 18 \times 4^2 = 48\ \text{kN/m}\ \text{at}\ \frac43\ \text{m}$$

Overturning moment $= 48 \times 1.333 = 64$ kN·m/m. If the restoring moment of all weights about the toe is 160 kN·m/m, the factor of safety is $160/64 = 2.5$ ✓.

**Sliding:** total vertical load 120 kN/m, $\mu$ = 0.5 → resisting force $= 60$ kN/m, $FS = 60/48 = 1.25 < 1.4$ ✗. Provide a **shear key** (or a wider base).

**Proportions (first trial):** B ≈ 0.5 × 4 = 2.0–2.4 m; toe ≈ 0.7 m; stem base ≈ 4000/12 ≈ 330 mm.
`,
    applications: String.raw`
- Highway and railway cuttings, hill roads, basement walls, bridge abutments and wing walls.
- Counterfort walls for tall retaining structures and high embankments.
`,
    mistakes: String.raw`
- Putting stem steel on the **front** face. Main tension is on the **earth** face.
- Putting heel steel at the bottom. The heel's tension is at the **top**.
- Ignoring water pressure behind a wall without drainage, which can roughly double the load.
- Using FS 1.4 for overturning without the IS 456 1.2/1.4 split.
`,
    tips: String.raw`
- Remember tension faces: **stem: earth face; heel: top; toe: bottom**.
- Height rule: gravity ≤ 3 m < cantilever ≤ 6–7 m < counterfort.
`,
    recap: String.raw`Choose gravity (≤ 3 m), cantilever (3–7 m) or counterfort (> 7 m). Load = Rankine active pressure (+ surcharge, + water if undrained). Check overturning (IS 456: 1.2 DL / 1.4 imposed), sliding (FS 1.4, shear key if short) and base pressure (resultant in the middle third, $p_{max} \le$ SBC).`,
    checklist: ["I can choose a wall type by height", "I can compute thrust and overturning moment", "I can do the sliding check and know when a shear key is needed", "I can check base pressure with the middle third rule", "I know the tension faces of stem, heel and toe"],
    hi: {
      title: "प्रतिधारक दीवारें: प्रकार, स्थायित्व एवं आयाम",
      summary: "गुरुत्व, कैंटिलीवर व काउंटरफोर्ट दीवारें, अभिकल्पन भार के रूप में मृदा दाब, उलटने, फिसलने व धारण के विरुद्ध स्थायित्व जाँच (IS 456 खंड 20), कैंटिलीवर दीवार के आयाम, अपरूपण कुंजी व जल निकास।",
      intro: String.raw`प्रतिधारक दीवार भिन्न स्तर पर मृदा को रोकती है: सड़क कटाव, तहखाने, पुल के पहुँच मार्ग। पेपर II का आधिकारिक पाठ्यक्रम कंक्रीट संरचनाओं के अंतर्गत "नींव एवं प्रतिधारक दीवारें" सूचीबद्ध करता है। प्रश्न दीवार के **प्रकारों**, तीन **स्थायित्व जाँचों** और सरल **आयाम नियमों** पर केंद्रित होते हैं।`,
      objectives: ["ऊँचाई अनुसार दीवार का प्रकार चुनना", "सक्रिय प्रणोद व उसका उलटने वाला आघूर्ण निकालना", "उलटना, फिसलना व आधार दाब जाँचना", "कैंटिलीवर दीवार के आयाम तय करना व जल निकास का विवरण"],
      prerequisites: ["रैंकिन मृदा दाब (Ka, Pa)", "संयुक्त प्रत्यक्ष व बंकन प्रतिबल (मध्य तिहाई)"],
      shortNotes: String.raw`
- **गुरुत्व दीवार:** लगभग 3 m तक; स्थायित्व स्व-भार से (चिनाई या सादा कंक्रीट)।
- **कैंटिलीवर दीवार:** लगभग 3–6/7 m; स्टेम, टो स्लैब व हील स्लैब कैंटिलीवर की तरह कार्य करते हैं।
- **काउंटरफोर्ट दीवार:** लगभग 6–7 m से अधिक; काउंटरफोर्ट अंतराल पर स्टेम व हील को जोड़ते हैं (तब स्टेम व हील उनके बीच सतत स्लैब की तरह फैलते हैं)।
- IS 456 खंड 20: उलटना: प्रत्यानयन आघूर्ण ≥ **1.2 × (DL उलटन) + 1.4 × (अधिरोपित उलटन)**; फिसलना: **FS ≥ 1.4**।
- आधार दाब: परिणामी **मध्य तिहाई** में (तनाव नहीं); $p_{max} \le$ SBC।
- आयाम: आधार चौड़ाई ≈ **0.5–0.6 H**; टो ≈ **B/3**; आधार पर स्टेम ≈ **H/12** (शीर्ष पर ≥ 200 mm)।
- आधार के नीचे अपरूपण कुंजी फिसलन प्रतिरोध बढ़ाती है; **वीप होल** व फ़िल्टर जल दाब घटाते हैं।
`,
      body: String.raw`
## प्रतिधारक दीवारों के प्रकार
| प्रकार | सामान्य ऊँचाई | कार्य-विधि |
|---|---|---|
| गुरुत्व | ≤ 3 m | द्रव्यमान उलटने व फिसलने का प्रतिरोध करता है |
| कैंटिलीवर (T या L आकार) | 3 – 6/7 m | RCC स्टेम, टो व हील कैंटिलीवर; हील पर भराव स्थायित्व बढ़ाता है |
| काउंटरफोर्ट | > 6–7 m | मृदा की ओर त्रिभुजाकार काउंटरफोर्ट स्टेम को हील से जोड़ते हैं |
| बट्रेस्ड | > 6–7 m | सामने (खुली) ओर बट्रेस; कम प्रचलित |

## भार
- भराव से **सक्रिय मृदा दाब** (रैंकिन): $P_a = \tfrac12K_a\gamma H^2$, $H/3$ पर; साथ में अधिभार $K_aqH$, $H/2$ पर।
- जल निकास विफल होने पर **जल दाब** — इसीलिए वीप होल अनिवार्य हैं।
- **भार:** स्टेम, आधार स्लैब, और हील पर मृदा (जो स्थायित्व में सहायक है)।
- टो के सामने **निष्क्रिय प्रतिरोध** प्रायः उपेक्षित या आंशिक लिया जाता है।

## स्थायित्व जाँच
1. टो के परितः **उलटना**: IS 456 खंड 20.1 अनुसार प्रत्यानयन आघूर्ण ≥ 1.2 × अभिलाक्षणिक स्व-भार का उलटन आघूर्ण + 1.4 × अधिरोपित भार का। पाठ्यपुस्तक व्यवहार में प्रायः FS ≥ 1.5–2.0।
2. **फिसलना:** $FS = \dfrac{\mu \sum W}{P_h} \ge 1.4$ (IS 456 खंड 20.2)। विफल हो तो आधार के नीचे **अपरूपण कुंजी** जोड़ें।
3. **धारण दाब:** परिणामी आधार के **मध्य तिहाई** में हो ताकि तनाव न हो। तब

$$p_{max,min} = \frac{\sum W}{B}\left(1 \pm \frac{6e}{B}\right) \le \text{SBC}$$

## कैंटिलीवर दीवार के आयाम (प्रथम प्रयास)
| भाग | अनुमान नियम |
|---|---|
| आधार चौड़ाई B | 0.5 H से 0.6 H |
| टो प्रक्षेप | लगभग B/3 |
| आधार पर स्टेम मोटाई | लगभग H/12 (शीर्ष पर ≥ 200 mm) |
| आधार स्लैब मोटाई | लगभग H/12 |

**अवयवों का अभिकल्पन:** स्टेम ऊर्ध्वाधर कैंटिलीवर है जिसका मुख्य इस्पात **मृदा फलक** पर; हील स्लैब में तनाव **ऊपर** (मृदा भार नीचे दबाता है); टो स्लैब में तनाव **नीचे** (मृदा दाब ऊपर धकेलता है)।

## जल निकास
वीप होल (लगभग 100 mm व्यास, 1.5–3 m अंतराल), दीवार के पीछे श्रेणीकृत फ़िल्टर या जियोटेक्सटाइल, और दानेदार भराव जल दाब बनने से रोकते हैं।
`,
      examples: String.raw`
**उदाहरण: कैंटिलीवर दीवार का स्थायित्व।** H = 4 m, शुष्क बालू भराव $\gamma$ = 18 kN/m³, $\phi$ = 30°, अधिभार नहीं।

$$K_a = \frac13,\qquad P_a = \frac12 \times \frac13 \times 18 \times 4^2 = 48\ \text{kN/m}\ \ \frac43\ \text{m पर}$$

उलटन आघूर्ण $= 48 \times 1.333 = 64$ kN·m/m। यदि टो के परितः सभी भारों का प्रत्यानयन आघूर्ण 160 kN·m/m हो, तो सुरक्षा गुणांक $160/64 = 2.5$ ✓।

**फिसलना:** कुल ऊर्ध्वाधर भार 120 kN/m, $\mu$ = 0.5 → प्रतिरोधी बल $= 60$ kN/m, $FS = 60/48 = 1.25 < 1.4$ ✗। **अपरूपण कुंजी** (या चौड़ा आधार) दें।

**आयाम (प्रथम प्रयास):** B ≈ 0.5 × 4 = 2.0–2.4 m; टो ≈ 0.7 m; स्टेम आधार ≈ 4000/12 ≈ 330 mm।
`,
      applications: String.raw`
- राजमार्ग व रेलवे कटाव, पहाड़ी सड़कें, तहखाने की दीवारें, पुल के अंत्याधार व विंग दीवारें।
- ऊँची प्रतिधारक संरचनाओं व ऊँचे तटबंधों हेतु काउंटरफोर्ट दीवारें।
`,
      mistakes: String.raw`
- स्टेम इस्पात **सामने** के फलक पर रखना; मुख्य तनाव **मृदा** फलक पर है।
- हील इस्पात नीचे रखना; हील का तनाव **ऊपर** है।
- बिना जल निकास वाली दीवार के पीछे जल दाब उपेक्षित करना, जो भार लगभग दुगुना कर सकता है।
- IS 456 के 1.2/1.4 विभाजन के बिना उलटने हेतु FS 1.4 लेना।
`,
      tips: String.raw`
- तनाव फलक याद रखें: **स्टेम: मृदा फलक; हील: ऊपर; टो: नीचे**।
- ऊँचाई नियम: गुरुत्व ≤ 3 m < कैंटिलीवर ≤ 6–7 m < काउंटरफोर्ट।
`,
      recap: String.raw`गुरुत्व (≤ 3 m), कैंटिलीवर (3–7 m) या काउंटरफोर्ट (> 7 m) चुनें। भार = रैंकिन सक्रिय दाब (+ अधिभार, + जल निकास न हो तो जल)। उलटना (IS 456: 1.2 DL / 1.4 अधिरोपित), फिसलना (FS 1.4, कम हो तो अपरूपण कुंजी) और आधार दाब (परिणामी मध्य तिहाई में, $p_{max} \le$ SBC) जाँचें।`,
      checklist: ["मैं ऊँचाई अनुसार दीवार का प्रकार चुन सकता हूँ", "मैं प्रणोद व उलटन आघूर्ण निकाल सकता हूँ", "मैं फिसलन जाँच कर सकता हूँ और जानता हूँ कि अपरूपण कुंजी कब चाहिए", "मैं मध्य तिहाई नियम से आधार दाब जाँच सकता हूँ", "मुझे स्टेम, हील व टो के तनाव फलक पता हैं"],
    },
  },
];
