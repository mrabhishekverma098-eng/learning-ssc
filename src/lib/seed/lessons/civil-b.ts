import type { SeedLesson } from "../types.ts";

// Original study notes: surveying, geotech, fluids, water resources, environment, transportation.

export const civilLessonsB: SeedLesson[] = [
  {
    topic: "sur-levelling",
    slug: "levelling-reduction-of-levels",
    title: "Levelling: HI & Rise-Fall Methods, Curvature and Refraction",
    summary: "How to book and reduce a level field book, apply the arithmetic checks, and correct for curvature and refraction.",
    difficulty: "beginner",
    minutes: 35,
    shortNotes: String.raw`
- **BS** is the first reading after setting up (on a point of known RL). **FS** is the last reading before shifting. **IS** is anything in between.
- HI method: $HI = RL_{BM} + BS$ and $RL = HI - (IS\ \text{or}\ FS)$.
- Check (HI method): $\sum BS - \sum FS = \text{Last RL} - \text{First RL}$.
- Check (rise and fall): $\sum BS - \sum FS = \sum \text{Rise} - \sum \text{Fall} = \text{Last RL} - \text{First RL}$.
- The rise-and-fall method also checks the intermediate sights. The HI method does not, but it is faster.
- Curvature correction $C_c = 0.0785d^2$, refraction $C_r = 0.0112d^2$, combined $0.0673d^2$ (m, with d in km). The combined correction is subtractive.
- Reciprocal levelling eliminates collimation, curvature and refraction errors.
`,
    body: String.raw`
## Basic terms
- **Benchmark (BM)**: a point of known reduced level. Types include GTS, permanent, arbitrary and temporary.
- **Change point (CP)**: a point where both an FS and a BS are taken.
- **Height of instrument (HI)**: the RL of the line of collimation.

~~~diagram
levelling-hi
~~~

## Height of instrument method
1. $HI = RL$ of the known point $+ BS$.
2. $RL$ of every other point $= HI - $ staff reading.
3. At a change point, take the FS, compute the RL, move the instrument, take a BS on the same point and compute the new HI.

**Arithmetic check:** $\sum BS - \sum FS = \text{Last RL} - \text{First RL}$

## Rise and fall method
Compare consecutive readings: if the second reading is smaller, the ground has **risen**.

**Arithmetic check:** $\sum BS - \sum FS = \sum R - \sum F = \text{Last RL} - \text{First RL}$

## Curvature and refraction
- Curvature makes objects appear **lower**: $C_c = \dfrac{d^2}{2R} = 0.0785 d^2$ (subtractive).
- Refraction bends the sight line down towards the earth, making objects appear **higher**: $C_r = \dfrac{1}{7}C_c = 0.0112d^2$ (additive).
- Combined: $C = 0.0673 d^2$ (subtractive).
- Distance to the visible horizon: $d = 3.855\sqrt{h}$ km, with $h$ in m.

## Reciprocal levelling
Used across rivers or valleys where you can't set up midway. Take readings from both banks:
$$\Delta h = \frac{(a_1 - b_1) + (a_2 - b_2)}{2}$$

## Characteristics of contours
- Contours never cross, except at an overhanging cliff.
- Closely spaced contours mean a steep slope; widely spaced contours mean a gentle slope.
- Contours cross ridge and valley lines at right angles.
- V-shapes point **uphill** across valleys and **downhill** across ridges.
`,
    examples: String.raw`
**Field book (HI method).** RL of BM = 100.000 m.

| Station | BS | IS | FS | HI | RL |
|---|---|---|---|---|---|
| BM | 1.250 | | | 101.250 | 100.000 |
| A | | 1.850 | | | 99.400 |
| CP | 0.950 | | 2.100 | 100.100 | 99.150 |
| B | | | 1.400 | | 98.700 |

**Check:** $\sum BS - \sum FS = 2.200 - 3.500 = -1.300$ and $\text{Last} - \text{First} = 98.700 - 100.000 = -1.300$ ✓

**Curvature.** For a sight of 2 km, the combined correction is $0.0673 \times 4 = 0.269$ m (subtractive).
`,
    mistakes: String.raw`
- Including intermediate sights in $\sum BS$ or $\sum FS$.
- Thinking a larger staff reading means higher ground. It means **lower** ground.
- Adding the combined curvature-refraction correction instead of subtracting it.
- Forgetting the new HI after a change point.
`,
    checklist: [
      "I can define BS, FS, IS, CP and HI",
      "I can reduce a field book by both methods",
      "I can apply the arithmetic checks",
      "I know the curvature, refraction and combined coefficients",
      "I can list five characteristics of contours",
    ],
  },
  {
    topic: "soil-phase-relations",
    slug: "soil-phase-relationships",
    title: "Soil Phase Relationships",
    summary: "The three-phase diagram and the handful of relations (Se = wG, γd, γsat, γ′) that solve almost every numerical in this chapter.",
    difficulty: "beginner",
    minutes: 30,
    shortNotes: String.raw`
- Void ratio $e = V_v/V_s$ (can exceed 1). Porosity $n = V_v/V$ (always < 1).
- $n = \dfrac{e}{1+e}$ and $e = \dfrac{n}{1-n}$.
- $Se = wG$, the most used relation in this chapter.
- $\gamma_d = \dfrac{G\gamma_w}{1+e} = \dfrac{\gamma}{1+w}$.
- $\gamma_{sat} = \dfrac{(G+e)\gamma_w}{1+e}$ and $\gamma' = \gamma_{sat} - \gamma_w = \dfrac{(G-1)\gamma_w}{1+e}$.
- Air content $a_c = V_a/V_v$; percentage air voids $n_a = n\,a_c$.
- $\gamma_d = \dfrac{(1-n_a)G\gamma_w}{1+wG}$ (used for the zero-air-voids line when $n_a = 0$).
`,
    body: String.raw`
## Three-phase diagram
A soil mass has **solids**, **water** and **air**. Volumes: $V = V_s + V_w + V_a$, with $V_v = V_w + V_a$. Weights: $W = W_s + W_w$ (air has no weight).

~~~diagram
soil-three-phase
~~~

## Basic definitions
| Quantity | Definition | Range |
|---|---|---|
| Water content $w$ | $W_w/W_s$ | 0 to >100% |
| Void ratio $e$ | $V_v/V_s$ | 0.3–1.5 typical, can be higher |
| Porosity $n$ | $V_v/V$ | 0–100% |
| Degree of saturation $S$ | $V_w/V_v$ | 0 (dry) to 1 (saturated) |
| Specific gravity $G$ | $\gamma_s/\gamma_w$ | 2.6–2.8 for most soils |

## Key relations
$$Se = wG$$

$$\gamma = \frac{(G + Se)\gamma_w}{1+e}$$

The bulk unit weight formula covers every other case:
- $S = 0$ gives $\gamma_d = \dfrac{G\gamma_w}{1+e}$
- $S = 1$ gives $\gamma_{sat} = \dfrac{(G+e)\gamma_w}{1+e}$
- Submerged: $\gamma' = \gamma_{sat} - \gamma_w = \dfrac{(G-1)\gamma_w}{1+e}$

Always: $\gamma_{sat} > \gamma > \gamma_d > \gamma'$.

## Relative density (for sands)
$$D_r = \frac{e_{max} - e}{e_{max} - e_{min}}$$

| $D_r$ | State |
|---|---|
| < 15% | Very loose |
| 15–35% | Loose |
| 35–65% | Medium dense |
| 65–85% | Dense |
| > 85% | Very dense |
`,
    examples: String.raw`
**Problem.** A saturated clay has $w = 20\%$ and $G = 2.7$. Find $e$, $n$, $\gamma_{sat}$ and $\gamma_d$ (take $\gamma_w = 9.81$ kN/m³).

$$e = wG = 0.20 \times 2.7 = 0.54, \qquad n = \frac{0.54}{1.54} = 0.351$$

$$\gamma_{sat} = \frac{(2.7 + 0.54)\times 9.81}{1.54} = 20.64\ \text{kN/m}^3$$

$$\gamma_d = \frac{2.7 \times 9.81}{1.54} = 17.20\ \text{kN/m}^3$$
`,
    mistakes: String.raw`
- Using total weight instead of the weight of solids in the water content definition.
- Thinking porosity can exceed 100%. It can't, but void ratio can exceed 1.
- Forgetting $S = 1$ for saturated soil in $Se = wG$.
- Using $\gamma_{sat}$ instead of $\gamma'$ below the water table in effective stress problems.
`,
    checklist: [
      "I can draw the three-phase diagram",
      "I can convert between e and n",
      "I can use Se = wG instantly",
      "I can compute γd, γsat and γ′",
      "I know the relative density classification",
    ],
  },
  {
    topic: "fm-dynamics",
    slug: "bernoulli-flow-measurement",
    title: "Bernoulli's Equation & Flow Measurement",
    summary: "Bernoulli's equation, its assumptions, and how venturimeters, orifice meters and Pitot tubes use it to measure flow.",
    difficulty: "intermediate",
    minutes: 35,
    shortNotes: String.raw`
- Bernoulli: $\dfrac{p}{\rho g} + \dfrac{V^2}{2g} + z = \text{constant}$ along a streamline.
- Assumptions: steady, ideal (inviscid), incompressible flow along a streamline.
- Venturimeter $C_d$ is **0.95–0.98**; orifice meter $C_d$ is about **0.6–0.65**.
- Differential manometer head: $h = x\left(\dfrac{S_m}{S} - 1\right)$, so mercury–water gives $h = 12.6x$.
- Pitot tube velocity: $V = C_v\sqrt{2gh}$.
- In a venturimeter, the throat has the **highest velocity and lowest pressure**.
`,
    body: String.raw`
## Bernoulli's equation
Integrating Euler's equation along a streamline for steady, incompressible, frictionless flow:

$$\frac{p}{\rho g} + \frac{V^2}{2g} + z = H\ (\text{constant})$$

- $p/\rho g$ is the pressure head, $V^2/2g$ the velocity (kinetic) head and $z$ the datum head.
- With losses between sections 1 and 2: $H_1 = H_2 + h_L$.

## Venturimeter
A converging cone, a throat and a long diverging cone (to reduce losses).

$$Q = \frac{C_d\, a_1 a_2 \sqrt{2gh}}{\sqrt{a_1^2 - a_2^2}}$$

- The divergent cone angle is kept at 5–7° to avoid flow separation. The convergent cone is about 20°.
- Throat diameter is usually 1/3 to 3/4 of the pipe diameter.

## Orifice meter
A thin plate with a sharp-edged hole. It's cheaper but causes larger losses, so $C_d \approx 0.62$.

## Pitot tube
Measures the **stagnation pressure** at a point to find the local velocity:
$$V = C_v\sqrt{2gh}$$

## Differential manometer
For a manometric liquid of specific gravity $S_m$ under a flowing liquid of $S$:
$$h = x\left(\frac{S_m}{S} - 1\right)$$
`,
    examples: String.raw`
**Problem.** A venturimeter in a 200 mm pipe has a 100 mm throat. A mercury–water differential manometer shows 200 mm. With $C_d = 0.98$, find Q.

$$h = 0.2\,(13.6 - 1) = 2.52\ \text{m of water}$$

$$a_1 = \frac{\pi}{4}(0.2)^2 = 0.031416\ \text{m}^2, \qquad a_2 = \frac{\pi}{4}(0.1)^2 = 0.007854\ \text{m}^2$$

$$Q = \frac{0.98 \times 0.031416 \times 0.007854\,\sqrt{2\times9.81\times2.52}}{\sqrt{0.031416^2 - 0.007854^2}} = 0.0559\ \text{m}^3/\text{s} \approx 55.9\ \text{L/s}$$
`,
    mistakes: String.raw`
- Using the manometer reading $x$ directly as $h$. Convert with $(S_m/S - 1)$.
- Writing $\sqrt{a_1^2 + a_2^2}$ in the denominator. It is a **difference**.
- Applying Bernoulli across a pump or turbine without adding or subtracting the machine head.
- Assuming Bernoulli holds across streamlines in rotational flow.
`,
    checklist: [
      "I can state Bernoulli's equation and its assumptions",
      "I can derive the venturimeter discharge formula",
      "I know typical Cd values for venturi and orifice meters",
      "I can convert a manometer reading into head of flowing liquid",
    ],
  },
  {
    topic: "hyd-open-channel",
    slug: "open-channel-economical-section-critical-flow",
    title: "Open Channels: Manning, Economical Sections & Critical Depth",
    summary: "Uniform-flow equations, the most economical rectangular, trapezoidal and triangular sections, specific energy and critical flow.",
    difficulty: "intermediate",
    minutes: 35,
    shortNotes: String.raw`
- Manning: $V = \dfrac{1}{n}R^{2/3}S^{1/2}$. Chezy: $V = C\sqrt{RS}$.
- Hydraulic radius $R = A/P$.
- Most economical **rectangular** section: $b = 2y$ and $R = y/2$.
- Most economical **trapezoidal** section: half a regular hexagon (sides at 60° to the horizontal), with $R = y/2$ and top width = 2 × sloping side.
- Most economical **triangular** section: vertex angle 90°, $R = \dfrac{y}{2\sqrt2}$.
- Critical depth (rectangular): $y_c = \left(\dfrac{q^2}{g}\right)^{1/3}$, with $E_{min} = 1.5\,y_c$.
- $F_r = V/\sqrt{gD}$: $F_r < 1$ is subcritical, $= 1$ critical, $> 1$ supercritical.
`,
    body: String.raw`
## Uniform flow
In uniform flow, the depth, velocity and area stay constant along the channel, and the bed slope equals the energy slope.

- **Chezy**: $V = C\sqrt{RS}$
- **Manning**: $V = \dfrac{1}{n}R^{2/3}S^{1/2}$, which relates to Chezy by $C = \dfrac{R^{1/6}}{n}$

## Most economical section
For a given area, the discharge is maximum when the wetted perimeter is minimum, which happens when $R$ is maximum.

| Section | Condition |
|---|---|
| Rectangular | $b = 2y$, $R = y/2$ |
| Trapezoidal | Half hexagon; $R = y/2$; $\dfrac{b + 2ny}{2} = y\sqrt{1+n^2}$ |
| Triangular | Side slopes 1H:1V (90° vertex) |
| Circular (max velocity) | $y = 0.81D$ |
| Circular (max discharge) | $y = 0.938D$ |

## Specific energy and critical flow

~~~diagram
specific-energy
~~~
$$E = y + \frac{V^2}{2g} = y + \frac{q^2}{2gy^2} \quad(\text{rectangular})$$

At critical depth the specific energy is minimum for a given discharge (and the discharge is maximum for a given $E$):

$$y_c = \left(\frac{q^2}{g}\right)^{1/3}, \qquad V_c = \sqrt{g\,y_c}, \qquad E_{min} = \frac{3}{2}y_c$$

## Froude number
$$F_r = \frac{V}{\sqrt{gD}}, \quad D = \frac{A}{T}\ (\text{hydraulic depth})$$
`,
    examples: String.raw`
**Example 1.** A rectangular channel carries $q = 2$ m³/s per metre width. Find the critical depth and the minimum specific energy.

$$y_c = \left(\frac{2^2}{9.81}\right)^{1/3} = (0.4077)^{1/3} = 0.742\ \text{m}, \qquad E_{min} = 1.5 \times 0.742 = 1.112\ \text{m}$$

**Example 2.** A most economical rectangular channel flows 1.5 m deep. Find the bed width and hydraulic radius.

$$b = 2y = 3.0\ \text{m}, \qquad R = \frac{y}{2} = 0.75\ \text{m}$$
`,
    mistakes: String.raw`
- Using $y$ instead of the hydraulic depth $D$ in the Froude number for non-rectangular sections.
- Writing $R^{1/2}$ in Manning's equation. It is $R^{2/3}S^{1/2}$.
- Mixing up the conditions for maximum velocity (0.81D) and maximum discharge (0.938D) in circular channels.
- Forgetting $E_{min} = 1.5y_c$ applies only to rectangular channels.
`,
    checklist: [
      "I can use the Manning and Chezy equations",
      "I know the economical-section conditions for four shapes",
      "I can compute critical depth and minimum specific energy",
      "I can classify flow by Froude number",
    ],
  },
  {
    topic: "hydro-runoff",
    slug: "rational-method-phi-index",
    title: "Runoff: Rational Method, φ-Index & Unit Hydrograph",
    summary: "Estimating peak runoff with the rational formula, losses with the φ-index, and the unit hydrograph idea.",
    difficulty: "beginner",
    minutes: 25,
    shortNotes: String.raw`
- Rational formula: $Q_p = \dfrac{CIA}{3.6}$, with $Q$ in m³/s, $I$ in mm/h and $A$ in km².
- Rainfall intensity is taken for a duration equal to the **time of concentration** $t_c$.
- φ-index is the constant loss rate such that rainfall above it equals the runoff.
- W-index = φ-index after removing initial losses, so W ≤ φ.
- A unit hydrograph (UH) is the direct-runoff hydrograph from **1 cm** of effective rainfall of a given duration, uniform over the catchment.
- Area under the UH = catchment area × 1 cm.
`,
    body: String.raw`
## Rational method
Used for small catchments (up to about 50 km² in Indian practice):
$$Q_p = \frac{C\,I\,A}{3.6}$$

- $C$ is the runoff coefficient (about 0.7–0.95 for paved areas and 0.1–0.3 for parks and lawns).
- $I$ is the rainfall intensity for a duration equal to $t_c$.
- The **time of concentration** is the time water takes to travel from the most remote point of the catchment to the outlet.

## Infiltration indices
- **φ-index**: the average rate of loss above which all rainfall becomes runoff.
$$\phi = \frac{P - R}{t_e}$$
  where $t_e$ is the duration of rainfall excess (only the periods when intensity > φ).
- **W-index**: $W = \dfrac{P - R - I_a}{t_e}$, which excludes initial abstraction $I_a$.

## Unit hydrograph
Based on two assumptions:
1. **Linearity (proportionality)**: 2 cm of effective rain gives ordinates 2 × UH.
2. **Time invariance**: the same storm gives the same response at any time.

The **S-curve** is the hydrograph from continuous effective rainfall of 1 cm per D hours. It is used to derive UHs of other durations.
`,
    examples: String.raw`
**Example 1.** A 2 km² urban catchment has $C = 0.5$ and a design intensity of 36 mm/h.

$$Q_p = \frac{0.5 \times 36 \times 2}{3.6} = 10\ \text{m}^3/\text{s}$$

**Example 2.** A 6-hour storm gives 9 cm of rainfall and 3 cm of runoff, with all intensities above φ.

$$\phi = \frac{9 - 3}{6} = 1\ \text{cm/h}$$
`,
    mistakes: String.raw`
- Forgetting the 3.6 factor when using mm/h and km².
- Using the storm duration instead of the time of concentration for intensity.
- Including periods with intensity below φ in $t_e$.
- Assuming a UH from a 1-hour storm applies directly to a 3-hour storm.
`,
    checklist: [
      "I can use the rational formula with correct units",
      "I can compute φ-index by trial",
      "I can state the UH assumptions",
      "I know what an S-curve is used for",
    ],
  },
  {
    topic: "irr-water-requirement",
    slug: "duty-delta-base-period",
    title: "Duty, Delta & Base Period",
    summary: "The duty–delta relation, crop seasons, irrigation intensity, and the factors that change duty along a canal.",
    difficulty: "beginner",
    minutes: 25,
    shortNotes: String.raw`
- Duty–delta relation: $\Delta = \dfrac{8.64\,B}{D}$, with Δ in m, B in days and D in ha/cumec.
- **Duty** is the area irrigated per cumec of continuous flow over the base period.
- **Delta** is the total depth of water a crop needs over its base period.
- **Base period (B)** is the time between the first and last watering. **Crop period** is the time from sowing to harvesting. Usually B < crop period.
- Kharif runs June–October (rice, maize, cotton, groundnut). Rabi runs October–March (wheat, gram, mustard, barley).
- Duty **increases** from the head of the canal towards the field, because losses are smaller downstream.
`,
    body: String.raw`
## Definitions
- **Duty (D)**: hectares irrigated by 1 cumec flowing continuously for the base period.
- **Delta (Δ)**: the total water depth applied to the crop.
- **Base period (B)**: the days over which water is supplied.

## Duty–delta relation
1 cumec flowing for B days supplies $86{,}400B$ m³, which spreads over D hectares ($10^4D$ m²):

$$\Delta = \frac{86{,}400\,B}{10^4\,D} = \frac{8.64\,B}{D}\ \text{m}$$

## Typical deltas
| Crop | Δ (cm) |
|---|---|
| Rice | about 120 |
| Sugarcane | about 90 |
| Wheat | about 40 |
| Cotton | about 50 |

## Area terms
- **GCA**: gross commanded area, the total area a canal can irrigate.
- **CCA**: culturable commanded area, which is GCA minus uncultivable land.
- **Intensity of irrigation**: the percentage of CCA irrigated in a season.

## Factors affecting duty
Method of irrigation, soil type, climate, canal condition (lining), crop type and the skill of cultivators. Better canal maintenance, lining and efficient methods (sprinkler, drip) increase duty.
`,
    examples: String.raw`
**Example.** A crop has a base period of 120 days and a duty of 1728 ha/cumec. Find delta.

$$\Delta = \frac{8.64 \times 120}{1728} = 0.6\ \text{m} = 60\ \text{cm}$$

**Example.** CCA = 10,000 ha; rabi intensity = 60%; duty for wheat = 1800 ha/cumec. Find the discharge required at the head of the field channel.

$$\text{Area} = 6000\ \text{ha}, \qquad Q = \frac{6000}{1800} = 3.33\ \text{cumec}$$
`,
    mistakes: String.raw`
- Using crop period instead of base period in the formula.
- Thinking duty is higher at the canal head. It is **lower** there because of transit losses.
- Mixing units: Δ in metres with B in days and D in ha/cumec.
- Placing cotton or rice in the rabi season.
`,
    checklist: [
      "I can derive Δ = 8.64B/D",
      "I can name kharif and rabi crops",
      "I can distinguish GCA, CCA and intensity of irrigation",
      "I know why duty varies along a canal",
    ],
  },
  {
    topic: "env-water-demand",
    slug: "water-demand-population-forecasting",
    title: "Water Demand & Population Forecasting",
    summary: "Per-capita demand norms, peak factors, fire demand, and the three forecasting methods SSC asks about most.",
    difficulty: "beginner",
    minutes: 30,
    shortNotes: String.raw`
- CPHEEO norms: **70 lpcd** for towns with piped supply but no sewerage, **135 lpcd** for cities with piped supply and sewerage, and **150 lpcd** for metropolitan and mega cities.
- Maximum daily demand ≈ 1.8 × average daily demand. Maximum hourly demand ≈ 1.5 × average hourly on the maximum day, i.e. 2.7 × average.
- Arithmetic increase: $P_n = P_0 + n\bar{x}$, suited to old, stable cities.
- Geometric increase: $P_n = P_0(1+r)^n$, suited to young, fast-growing cities. It tends to overestimate.
- Incremental increase: $P_n = P_0 + n\bar{x} + \dfrac{n(n+1)}{2}\bar{y}$, a middle path.
- Design period for water supply schemes is typically about **30 years**.
- Kuichling's fire demand formula: $Q = 3182\sqrt{P}$ L/min, with P in thousands.
`,
    body: String.raw`
## Types of demand
Domestic, industrial, institutional and commercial, public use, fire demand, and losses and wastage (unaccounted-for water).

## Variations in demand
- **Seasonal**: highest in summer.
- **Daily**: higher on holidays.
- **Hourly**: morning and evening peaks.

Distribution pipes are designed for the **maximum hourly demand** (or maximum daily demand plus fire demand, whichever is greater). Treatment units are designed for **maximum daily demand**.

## Population forecasting
**Arithmetic increase method:** a constant increase per decade.
$$P_n = P_0 + n\bar{x}$$

**Geometric increase method:** a constant percentage growth per decade.
$$P_n = P_0(1 + r)^n, \quad r = \sqrt[t]{\frac{P_2}{P_1}} - 1$$

**Incremental increase method:** the increase itself changes by a constant amount.
$$P_n = P_0 + n\bar{x} + \frac{n(n+1)}{2}\bar{y}$$

Other methods include the decreasing rate of growth, graphical extension, graphical comparison, master plan, and logistic curve methods.
`,
    examples: String.raw`
**Problem.** Census populations: 1990: 40,000; 2000: 46,000; 2010: 53,000; 2020: 58,000. Forecast for 2050.

Increments ($x$): 6000, 7000, 5000 gives $\bar x = 6000$.
Increments of increments ($y$): +1000, −2000 gives $\bar y = -500$.

**Arithmetic:** $P_{2050} = 58{,}000 + 3 \times 6000 = 76{,}000$

**Incremental:** $P_{2050} = 58{,}000 + 3(6000) + \dfrac{3 \times 4}{2}(-500) = 73{,}000$
`,
    mistakes: String.raw`
- Counting n in years instead of decades.
- Using the geometric method for an old, saturated city. It overestimates.
- Designing treatment plants for maximum hourly demand instead of maximum daily demand.
- Forgetting fire demand in small towns, where it is a large share.
`,
    checklist: [
      "I know the CPHEEO lpcd norms",
      "I know the peak factors and what each component is designed for",
      "I can forecast population by three methods",
      "I can compute fire demand by Kuichling's formula",
    ],
  },
  {
    topic: "ap-standards-meteorology",
    slug: "lapse-rate-plume-behaviour",
    title: "Lapse Rates, Atmospheric Stability & Plume Behaviour",
    summary: "How the environmental lapse rate decides plume shape (looping, coning, fanning, lofting, fumigation), plus the key NAAQS facts.",
    difficulty: "beginner",
    minutes: 20,
    shortNotes: String.raw`
- Dry adiabatic lapse rate (DALR) ≈ **9.8 °C/km** (about 1 °C per 100 m).
- If ELR > DALR (super-adiabatic), the atmosphere is unstable and the plume **loops**.
- If ELR ≈ DALR (neutral), the plume **cones**.
- In an inversion (temperature rises with height), the atmosphere is very stable and the plume **fans**.
- Inversion below and unstable above gives **lofting**, the best condition for dispersion.
- Unstable below and inversion above gives **fumigation**, the worst condition for ground level.
- India's NAAQS (2009) covers **12 pollutants**.
`,
    body: String.raw`
## Lapse rates
- **Environmental lapse rate (ELR)**: the actual rate at which temperature falls with height.
- **Dry adiabatic lapse rate (DALR)**: the rate at which a rising dry air parcel cools, about 9.8 °C/km.

## Stability
| Condition | Comparison | Effect |
|---|---|---|
| Super-adiabatic | ELR > DALR | Strong vertical mixing (unstable) |
| Neutral | ELR = DALR | Moderate mixing |
| Sub-adiabatic | ELR < DALR | Stable |
| Inversion | Temperature increases with height | Very stable; pollutants trapped |

## Plume types
| Plume | Atmosphere | Note |
|---|---|---|
| Looping | Super-adiabatic | High ground-level concentration near the stack on sunny days |
| Coning | Neutral / slightly stable | Cone-shaped; cloudy and windy conditions |
| Fanning | Inversion | Spreads horizontally, little vertical mixing |
| Lofting | Inversion below, unstable above | Best case; plume carried upward |
| Fumigation | Unstable below, inversion above | Worst case; plume brought down to the ground |
| Trapping | Inversions above and below | Plume confined between layers |

## Air quality standards
India's **NAAQS 2009** lists 12 pollutants: PM₁₀, PM₂.₅, SO₂, NO₂, CO, O₃, Pb, NH₃, benzene, benzo(a)pyrene, arsenic and nickel. The 24-hour limits are 100 µg/m³ for PM₁₀ and 60 µg/m³ for PM₂.₅.
`,
    examples: String.raw`
**Q.** On a clear morning there is a ground-based inversion that is being broken by the sun's heating from below. Which plume is expected?

*Answer:* Fumigation. The unstable layer near the ground mixes the plume down while an inversion still caps it above.
`,
    mistakes: String.raw`
- Mixing up lofting (good) and fumigation (bad). Remember: lofting = **l**id below; fumigation = lid above.
- Thinking an inversion helps dispersion. It traps pollutants.
- Using 6.5 °C/km (the standard atmosphere average) as the DALR.
`,
    checklist: [
      "I can compare ELR with DALR to judge stability",
      "I can match all six plume types to their conditions",
      "I can list the NAAQS pollutants",
    ],
  },
  {
    topic: "msw-processing-disposal",
    slug: "msw-rules-processing-landfill",
    title: "MSW: SWM Rules 2016, Processing & Sanitary Landfills",
    summary: "Segregation streams under the Solid Waste Management Rules 2016, choosing a processing technology, and landfill basics.",
    difficulty: "beginner",
    minutes: 20,
    shortNotes: String.raw`
- SWM Rules 2016 require segregation at source into **three streams**: biodegradable (wet), non-biodegradable (dry) and domestic hazardous waste.
- Indian MSW has a high organic content and high moisture, which suits **composting and biomethanation**.
- Incineration and waste-to-energy need a **high calorific value and low moisture**.
- Composting works best at a C/N ratio of about **25–30** and moisture of about **50–60%**.
- A sanitary landfill needs a liner, a leachate collection system, a gas venting system and daily cover.
- The waste hierarchy: reduce → reuse → recycle → recover energy → dispose.
`,
    body: String.raw`
## Solid Waste Management Rules, 2016 (key points)
- They apply beyond municipal areas: to census towns, notified areas, railways, airports, special economic zones and more.
- Waste generators must segregate waste into wet, dry and domestic hazardous streams.
- Bulk generators must process wet waste on site where possible.
- Local bodies may levy user fees and spot fines.
- **Landfills** are only for non-usable, non-recyclable, non-biodegradable, non-combustible and non-reactive inert waste, plus processing rejects.

## Processing options
| Technology | Suits | Output |
|---|---|---|
| Aerobic composting | Wet organic waste | Compost |
| Vermicomposting | Wet organic waste (small scale) | Vermicompost |
| Biomethanation | Wet waste, food waste | Biogas plus digestate |
| Incineration / waste-to-energy | High calorific value, low moisture waste | Heat and power |
| Refuse-derived fuel (RDF) | Dry combustible fraction | Fuel pellets |

## Sanitary landfill components
1. **Liner system**: compacted clay plus HDPE geomembrane, which stops leachate from reaching groundwater.
2. **Leachate collection and treatment**.
3. **Gas collection**: landfill gas is mostly CH₄ and CO₂.
4. **Daily cover**: soil spread over each day's waste.
5. **Final cover and post-closure monitoring**.
`,
    examples: String.raw`
**Q.** A city's waste has 55% moisture and a low calorific value. Which treatment is most suitable?

*Answer:* Composting or biomethanation. Incineration would need auxiliary fuel because of the high moisture and low calorific value.
`,
    mistakes: String.raw`
- Recommending incineration for typical wet Indian MSW.
- Saying the Rules require two segregation streams. There are **three**.
- Forgetting that leachate is the main groundwater threat from landfills.
`,
    checklist: [
      "I can list the three segregation streams",
      "I can pick a processing method from waste characteristics",
      "I can name the five components of a sanitary landfill",
    ],
  },
  {
    topic: "tr-geometric-design",
    slug: "sight-distance-superelevation",
    title: "Sight Distance, Superelevation & Extra Widening",
    summary: "Stopping sight distance, superelevation on horizontal curves, ruling radius and extra widening, all IRC-based formulas.",
    difficulty: "intermediate",
    minutes: 35,
    shortNotes: String.raw`
- SSD = lag distance + braking distance $= vt + \dfrac{v^2}{2gf}$, with $t = 2.5$ s (IRC).
- In km/h: $SSD = 0.278Vt + \dfrac{V^2}{254f}$.
- On a gradient $n\%$: braking distance $= \dfrac{V^2}{254(f \pm 0.01n)}$ (+ for ascending, − for descending).
- Equilibrium on a curve: $e + f = \dfrac{V^2}{127R}$, with $f = 0.15$ lateral.
- IRC superelevation design: $e = \dfrac{V^2}{225R}$ (75% of the design speed, ignoring friction).
- Maximum superelevation is 7% in plain and rolling terrain and 10% in hilly terrain (7% on snow-bound roads).
- Extra widening: $W_e = \dfrac{n l^2}{2R} + \dfrac{V}{9.5\sqrt{R}}$ (mechanical plus psychological).
`,
    body: String.raw`
## Stopping sight distance (SSD)
The minimum distance needed to stop safely:
$$SSD = 0.278\,V\,t + \frac{V^2}{254\,f}$$

- $t$ is the perception-reaction time (2.5 s per IRC).
- $f$ is the longitudinal coefficient of friction (0.35–0.40 depending on speed).
- On two-lane two-way roads, the **intermediate sight distance** is 2 × SSD. On single-lane two-way roads, the headlight sight distance is also 2 × SSD.

## Overtaking sight distance (OSD)
$$OSD = d_1 + d_2 + d_3$$

$d_1$ is the distance travelled while reacting, $d_2$ the overtaking manoeuvre, and $d_3$ the distance travelled by the opposing vehicle.

## Superelevation
Balancing centrifugal force on a curve:
$$e + f = \frac{V^2}{127R}$$

**IRC design steps:**
1. Compute $e = V^2/(225R)$.
2. If $e > e_{max}$, set $e = e_{max}$ and check $f = \dfrac{V^2}{127R} - e \le 0.15$.
3. If $f > 0.15$, restrict the speed.

**Ruling minimum radius:** $R = \dfrac{V^2}{127(e + f)}$

## Extra widening on curves
$$W_e = \underbrace{\frac{n l^2}{2R}}_{\text{mechanical}} + \underbrace{\frac{V}{9.5\sqrt{R}}}_{\text{psychological}}$$

where $n$ is the number of lanes and $l$ is the wheelbase (6.1 m for a standard truck).

## Camber (IRC)
| Surface | Camber |
|---|---|
| Cement concrete / high-type bituminous | 1.7–2.0% |
| Thin bituminous | 2.0–2.5% |
| WBM / gravel | 2.5–3.0% |
| Earth | 3.0–4.0% |
`,
    examples: String.raw`
**Example 1.** Find the SSD for V = 80 km/h, t = 2.5 s and f = 0.35.

$$SSD = 0.278 \times 80 \times 2.5 + \frac{80^2}{254 \times 0.35} = 55.6 + 72.0 = 127.6\ \text{m}$$

**Example 2.** Find the ruling minimum radius for V = 100 km/h, e = 0.07 and f = 0.15.

$$R = \frac{100^2}{127(0.07 + 0.15)} = \frac{10{,}000}{27.94} = 357.9\ \text{m}$$
`,
    mistakes: String.raw`
- Using 127 in the SSD formula. SSD uses **254**; superelevation uses **127**.
- Forgetting the ±0.01n gradient correction in braking distance.
- Using full design speed in $e = V^2/225R$. The 225 already accounts for 75% speed.
- Adding camber and superelevation instead of replacing the camber with superelevation.
`,
    checklist: [
      "I can compute SSD on level ground and on a gradient",
      "I can follow the IRC superelevation design steps",
      "I can compute ruling minimum radius",
      "I can compute extra widening",
      "I know the IRC camber values",
    ],
  },
  {
    topic: "pav-types",
    slug: "flexible-rigid-pavements-cbr",
    title: "Pavement Types, Traffic Loading & the CBR Test",
    summary: "How flexible and rigid pavements carry load, the fourth-power law and design traffic in msa, and how to read a CBR test.",
    difficulty: "beginner",
    minutes: 30,
    shortNotes: String.raw`
- A **flexible** pavement transfers load by grain-to-grain contact through layers, so stress decreases with depth.
- A **rigid** pavement carries load through **slab (flexural) action**, spreading it over a wide area.
- The standard axle is an **80 kN** single axle with dual wheels.
- Fourth-power law: damage ∝ (axle load / standard axle load)⁴.
- CBR = test load / standard load × 100. Standard loads are **1370 kg at 2.5 mm** and **2055 kg at 5.0 mm** penetration.
- If the 5.0 mm CBR exceeds the 2.5 mm CBR, repeat the test. If it is still higher, adopt the 5.0 mm value.
- Design traffic: $N = \dfrac{365\,[(1+r)^n - 1]}{r} \times A \times D \times F$ (in msa).
`,
    body: String.raw`
## Flexible vs rigid pavements

~~~diagram
pavement-flexible-rigid
~~~
| Feature | Flexible | Rigid |
|---|---|---|
| Load transfer | Grain to grain, layered | Slab (beam) action |
| Design basis | Subgrade strength (CBR) | Flexural strength of concrete |
| Layers | Subgrade, sub-base, base, binder and surface course | Subgrade, sub-base (DLC), PQC slab |
| Initial cost | Lower | Higher |
| Maintenance | Higher | Lower |
| Life | About 10–15 years | About 30 years |
| Temperature stress | Negligible | Significant (warping), needs joints |

## Traffic loading
- **Equivalent standard axle load (ESAL)** converts mixed traffic to repetitions of the standard 80 kN axle.
- **Vehicle damage factor (VDF)** is the number of standard axles per commercial vehicle.
- **Fourth-power law**: an axle twice the standard load causes about $2^4 = 16$ times the damage.

$$N = \frac{365\,\left[(1+r)^n - 1\right]}{r}\times A \times D \times F$$

$A$ is the initial traffic in commercial vehicles per day (CVPD), $D$ the lane distribution factor, $F$ the VDF, $n$ the design life and $r$ the growth rate.

## California Bearing Ratio (CBR) test
A 50 mm plunger penetrates the soil at 1.25 mm/min.

$$CBR = \frac{\text{Test load}}{\text{Standard load}} \times 100$$

| Penetration | Standard load |
|---|---|
| 2.5 mm | 1370 kg |
| 5.0 mm | 2055 kg |

The test is usually done on soaked specimens (4 days) to simulate the worst moisture condition.
`,
    examples: String.raw`
**Example.** In a CBR test, the loads at 2.5 mm and 5.0 mm penetration are 685 kg and 924.75 kg.

$$CBR_{2.5} = \frac{685}{1370}\times100 = 50\%, \qquad CBR_{5.0} = \frac{924.75}{2055}\times100 = 45\%$$

Adopt **CBR = 50%** (the 2.5 mm value is higher).

**Example.** A 160 kN single axle compared with the 80 kN standard causes $(160/80)^4 = 16$ standard-axle repetitions.
`,
    mistakes: String.raw`
- Swapping the 1370 kg and 2055 kg standard loads.
- Using the 5.0 mm value without repeating the test.
- Assuming rigid pavements depend mainly on subgrade CBR. They depend on the concrete's flexural strength.
- Applying the fourth power to the load *ratio difference* instead of the ratio itself.
`,
    checklist: [
      "I can compare flexible and rigid pavements",
      "I can apply the fourth-power law",
      "I can compute CBR and pick the correct value",
      "I know the inputs to the design traffic (msa) formula",
    ],
  },
  {
    topic: "te-control",
    slug: "webster-signal-design",
    title: "Traffic Flow Basics & Webster's Signal Design",
    summary: "The fundamental flow relation, the Greenshields model and the Webster method for optimum cycle length and green split.",
    difficulty: "intermediate",
    minutes: 30,
    shortNotes: String.raw`
- Fundamental relation: $q = k\,v$ (flow = density × speed).
- Greenshields model: $v = v_f\left(1 - \dfrac{k}{k_j}\right)$.
- Maximum flow $q_{max} = \dfrac{v_f\,k_j}{4}$, reached at $k = k_j/2$ and $v = v_f/2$.
- Webster's optimum cycle: $C_0 = \dfrac{1.5L + 5}{1 - Y}$, where $L$ is the total lost time per cycle and $Y = \sum y_i$.
- $y_i = q_i/s_i$ is the critical flow ratio of each phase (flow / saturation flow).
- Effective green split: $g_i = \dfrac{y_i}{Y}(C_0 - L)$.
- PCU of a passenger car = 1.
`,
    body: String.raw`
## Traffic stream parameters
- **Flow (q)**: vehicles per hour passing a point.
- **Density (k)**: vehicles per km of road.
- **Speed (v)**: the space-mean speed is used in $q = kv$.
- **Time headway** = 1/q. **Space headway** = 1/k.

## Greenshields model
A linear speed–density relation gives a parabolic flow–density curve:
$$q = v_f\left(k - \frac{k^2}{k_j}\right), \qquad q_{max} = \frac{v_f k_j}{4}$$

## Webster's method
1. Find the saturation flow $s$ and the design flow $q$ of the critical lane group for each phase.
2. Compute $y_i = q_i/s_i$ and $Y = \sum y_i$.
3. Total lost time $L = \sum (\text{start-up lost} + \text{clearance lost}) + \text{all-red}$.
4. Optimum cycle: $C_0 = \dfrac{1.5L + 5}{1 - Y}$.
5. Effective green time for each phase in proportion to $y_i$: $g_i = \dfrac{y_i}{Y}(C_0 - L)$.

If $Y \ge 1$, the junction is over capacity and needs redesign (more lanes, grade separation and so on).

## Other control devices
- **Traffic signs**: regulatory (mandatory), warning (cautionary) and informatory.
- **Road markings**: longitudinal, transverse, object markings and others.
- **Rotary (roundabout)**: efficient for moderate traffic (about 500–3000 vehicles per hour) and roughly equal flows from all legs.
`,
    examples: String.raw`
**Example 1.** Two-phase signal: $y_1 = 0.30$, $y_2 = 0.25$, total lost time $L = 10$ s.

$$Y = 0.55, \qquad C_0 = \frac{1.5\times10 + 5}{1 - 0.55} = \frac{20}{0.45} = 44.4\ \text{s} \approx 45\ \text{s}$$

$$g_1 = \frac{0.30}{0.55}(45 - 10) = 19.1\ \text{s}, \qquad g_2 = \frac{0.25}{0.55}(35) = 15.9\ \text{s}$$

**Example 2.** Free speed $v_f = 80$ km/h, jam density $k_j = 120$ veh/km.

$$q_{max} = \frac{80 \times 120}{4} = 2400\ \text{veh/h}$$
`,
    mistakes: String.raw`
- Using $1.5L - 5$ in Webster's formula. It is $1.5L + 5$.
- Summing all lane ratios instead of only the **critical** ratio of each phase.
- Using time-mean speed in $q = kv$. Use space-mean speed.
- Thinking maximum flow occurs at jam density. At jam density the flow is zero.
`,
    checklist: [
      "I can use q = kv and the Greenshields model",
      "I can find qmax, and the speed and density at capacity",
      "I can compute Webster's optimum cycle and green splits",
      "I know when a rotary is appropriate",
    ],
  },
];
