import type { SeedLesson } from "../types.ts";

// Original study notes: mechanics, structures, materials, estimating, RCC, steel.

export const civilLessonsA: SeedLesson[] = [
  {
    topic: "em-force-systems",
    slug: "lamis-theorem-equilibrium",
    title: "Equilibrium of Concurrent Forces & Lami's Theorem",
    summary: "Conditions of equilibrium, free-body diagrams and Lami's theorem for three concurrent forces, with a fully worked string-tension problem.",
    difficulty: "beginner",
    minutes: 25,
    shortNotes: String.raw`
- Equilibrium of a coplanar concurrent system: $\sum F_x = 0$ and $\sum F_y = 0$.
- For a general coplanar system, also $\sum M = 0$.
- **Lami's theorem**: if three concurrent forces keep a body in equilibrium, each force is proportional to the sine of the angle between the other two.
- Lami's theorem applies **only to three** concurrent, coplanar forces in equilibrium.
- Two forces in equilibrium must be equal, opposite and collinear.
- Resultant of two forces: $R = \sqrt{P^2 + Q^2 + 2PQ\cos\theta}$.
`,
    body: String.raw`
## Free-body diagram first
Isolate the body, then draw **every** force acting on it: weight, tensions, reactions and friction. Most errors in mechanics come from a missing force in the FBD.

## Conditions of equilibrium
For forces meeting at one point:

$$\sum F_x = 0, \qquad \sum F_y = 0$$

For a general plane system, add $\sum M_O = 0$ about any point O.

## Lami's theorem
If forces $P$, $Q$ and $R$ act at a point and keep it in equilibrium, and $\alpha$, $\beta$, $\gamma$ are the angles **opposite** to them (the angle between the *other two* forces), then

$$\frac{P}{\sin\alpha} = \frac{Q}{\sin\beta} = \frac{R}{\sin\gamma}$$

It follows from the sine rule applied to the closed triangle of forces.

## Resultant of two forces (parallelogram law)
$$R = \sqrt{P^2 + Q^2 + 2PQ\cos\theta}, \qquad \tan\alpha = \frac{Q\sin\theta}{P + Q\cos\theta}$$

where $\alpha$ is the angle the resultant makes with $P$. The resultant is largest ($P + Q$) at $\theta = 0°$ and smallest ($|P - Q|$) at $\theta = 180°$.

## Varignon's theorem
The moment of the resultant about any point equals the algebraic sum of the moments of the component forces about the same point.
`,
    examples: String.raw`
**Problem.** A 200 N lamp hangs from two strings. String 1 makes 60° with the horizontal and string 2 makes 30° with the horizontal, on opposite sides. Find the tensions.

*Solution.* Measure the directions from the positive x-axis: $T_1$ at 120°, $T_2$ at 30°, and $W$ at 270°.

- Angle between $T_2$ and $W$ (opposite $T_1$) = 120°
- Angle between $W$ and $T_1$ (opposite $T_2$) = 150°
- Angle between $T_1$ and $T_2$ (opposite $W$) = 90°

$$\frac{T_1}{\sin 120°} = \frac{T_2}{\sin 150°} = \frac{200}{\sin 90°}$$

$$T_1 = 200 \times 0.866 = 173.2\ \text{N}, \qquad T_2 = 200 \times 0.5 = 100\ \text{N}$$

*Check:* horizontal $173.2\cos60° = 86.6 = 100\cos30°$ ✓, vertical $173.2\sin60° + 100\sin30° = 150 + 50 = 200$ ✓.
`,
    mistakes: String.raw`
- Using the angle *adjacent* to a force in Lami's theorem instead of the angle between the other two forces.
- Applying Lami's theorem to four or more forces. It only works for three.
- Forgetting the weight or a support reaction in the FBD.
- Mixing degrees and radians on the calculator.
`,
    checklist: [
      "I draw an FBD before writing any equation",
      "I can state and apply Lami's theorem",
      "I can find the resultant of two forces and its direction",
      "I can state Varignon's theorem",
    ],
  },
  {
    topic: "som-stress-strain",
    slug: "elastic-constants-thermal-stress",
    title: "Elastic Constants, Compound Bars & Thermal Stress",
    summary: "Relations between E, G, K and Poisson's ratio, plus axial deformation, compound bars and temperature stresses, all frequently tested.",
    difficulty: "intermediate",
    minutes: 30,
    shortNotes: String.raw`
- $E = 2G(1+\mu) = 3K(1-2\mu)$ and $E = \dfrac{9KG}{3K+G}$.
- Poisson's ratio for most metals is 0.25–0.33, for concrete 0.1–0.2, and its theoretical range is 0 to 0.5.
- At $\mu = 0.5$ the material is incompressible ($K \to \infty$). Rubber is close to this.
- Elongation of a bar: $\delta = \dfrac{PL}{AE}$.
- Elongation due to self-weight of a prismatic bar: $\delta = \dfrac{\gamma L^2}{2E}$, half of that for the same total weight applied at the end.
- Thermal stress in a fully restrained bar: $\sigma = E\alpha\,\Delta T$, independent of length and area.
- Volumetric strain of a bar under axial load: $e_v = e(1 - 2\mu)$.
`,
    body: String.raw`
## The four elastic constants
| Constant | Definition |
|---|---|
| Young's modulus $E$ | normal stress / normal strain |
| Shear (rigidity) modulus $G$ | shear stress / shear strain |
| Bulk modulus $K$ | hydrostatic stress / volumetric strain |
| Poisson's ratio $\mu$ | − lateral strain / longitudinal strain |

For a homogeneous isotropic material only **two** of these are independent. The relations are:

$$E = 2G(1+\mu), \qquad E = 3K(1-2\mu), \qquad E = \frac{9KG}{3K+G}$$

Since $K$ must be positive, $1 - 2\mu > 0$, so $\mu < 0.5$.

## Axial deformation
For a prismatic bar, $\delta = \dfrac{PL}{AE}$. For stepped bars, add the segments: $\delta = \sum \dfrac{P_i L_i}{A_i E_i}$.

For a uniformly tapering circular bar with end diameters $d_1$ and $d_2$:

$$\delta = \frac{4PL}{\pi E d_1 d_2}$$

## Compound bars (two materials sharing load)
1. **Equilibrium**: $P = P_1 + P_2$.
2. **Compatibility**: both bars shorten equally, so $\dfrac{P_1 L}{A_1E_1} = \dfrac{P_2 L}{A_2E_2}$.

This gives $\dfrac{\sigma_1}{\sigma_2} = \dfrac{E_1}{E_2}$ (equal lengths), i.e. $\sigma_1 = m\,\sigma_2$ where $m$ is the modular ratio.

## Thermal stress
A free bar expands by $\alpha L \Delta T$ without stress. If fully prevented:

$$\sigma = E\alpha\,\Delta T$$

If the support yields by $\Delta$: $\sigma = \dfrac{E(\alpha L \Delta T - \Delta)}{L}$.
`,
    examples: String.raw`
**Example 1.** A material has $E = 200$ GPa and $\mu = 0.25$. Find $G$ and $K$.

$$G = \frac{E}{2(1+\mu)} = \frac{200}{2.5} = 80\ \text{GPa}, \qquad K = \frac{E}{3(1-2\mu)} = \frac{200}{1.5} = 133.3\ \text{GPa}$$

**Example 2.** A steel rail is fixed at both ends at 20 °C. Find the stress at 50 °C, with $E = 200$ GPa and $\alpha = 12\times10^{-6}$/°C.

$$\sigma = E\alpha\Delta T = 200{,}000 \times 12\times10^{-6} \times 30 = 72\ \text{MPa (compressive)}$$
`,
    mistakes: String.raw`
- Writing $E = 2G(1-\mu)$. The sign is **plus**.
- Thinking thermal stress depends on the bar's length or area. It doesn't for a fully restrained bar.
- Forgetting unit consistency: N with mm gives MPa (N/mm²).
- In compound bars, assuming equal stress instead of equal strain.
`,
    checklist: [
      "I can derive any elastic constant from two others",
      "I know why Poisson's ratio cannot exceed 0.5",
      "I can solve a compound bar using equilibrium plus compatibility",
      "I can compute thermal stress with and without support yielding",
    ],
  },
  {
    topic: "som-sfd-bmd",
    slug: "sfd-bmd-standard-beams",
    title: "SFD & BMD for Standard Beams",
    summary: "Sign conventions, load–shear–moment relations, and the five standard beam cases SSC repeats every year.",
    difficulty: "beginner",
    minutes: 35,
    shortNotes: String.raw`
- $\dfrac{dV}{dx} = -w$ and $\dfrac{dM}{dx} = V$, so the BM is **maximum where SF = 0** (or changes sign).
- Point load: SF jumps, BM changes slope (linear BMD).
- UDL: SF is linear, BM is parabolic (2nd degree).
- Uniformly varying load: SF is parabolic, BM is cubic.

~~~diagram
sfd-bmd-cantilever-point
~~~
- Point of contraflexure: where BM changes sign. It occurs only in overhanging or indeterminate beams, never in simply supported or cantilever beams under downward loads.
`,
    body: String.raw`
## Sign convention (commonly used)
- **Shear force** is positive when the left part tends to move up relative to the right part.
- **Bending moment** is positive (sagging) when the beam bends concave upward.

## Relations between load, shear and moment
$$\frac{dV}{dx} = -w(x), \qquad \frac{dM}{dx} = V(x)$$

- The change in SF between two sections equals the area of the load diagram.
- The change in BM between two sections equals the area of the SFD.
- BM is maximum where SF is zero.

~~~diagram
sfd-bmd-ss-udl
~~~

## Five standard cases (span $L$)
| Beam & loading | Reactions | Max SF | Max BM |
|---|---|---|---|
| Cantilever, point load $W$ at free end | $W$ at fixed end | $W$ | $WL$ (at support) |
| Cantilever, UDL $w$ over full span | $wL$ | $wL$ | $wL^2/2$ |
| SS beam, central point load $W$ | $W/2$ each | $W/2$ | $WL/4$ at centre |
| SS beam, UDL $w$ over full span | $wL/2$ each | $wL/2$ | $wL^2/8$ at centre |
| SS beam, point load $W$ at distance $a$ from A ($b$ from B) | $R_A = Wb/L$, $R_B = Wa/L$ | larger reaction | $Wab/L$ under the load |

For a cantilever with a uniformly varying load (zero at the free end, $w$ at the fixed end), $M_{max} = wL^2/6$. For an SS beam with a triangular load (zero to $w$), $M_{max} = wL^2/(9\sqrt{3})$, at $x = L/\sqrt{3}$ from the zero end.

## Degree of the curves
| Load type | SFD | BMD |
|---|---|---|
| No load | constant | linear |
| Point load | sudden jump | slope change |
| UDL | linear | parabolic |
| UVL | parabolic | cubic |
| Applied couple | no change | sudden jump |
`,
    examples: String.raw`
**Example 1.** A simply supported beam of span 6 m carries a UDL of 10 kN/m. Find the reactions and the maximum BM.

$$R_A = R_B = \frac{wL}{2} = 30\ \text{kN}, \qquad M_{max} = \frac{wL^2}{8} = \frac{10\times 36}{8} = 45\ \text{kN·m}$$

**Example 2.** The same 6 m beam carries a 30 kN point load 2 m from A.

$$R_A = \frac{30\times4}{6} = 20\ \text{kN},\quad R_B = 10\ \text{kN},\quad M_{max} = \frac{Wab}{L} = \frac{30\times2\times4}{6} = 40\ \text{kN·m}$$
`,
    mistakes: String.raw`
- Placing the maximum BM under the largest load instead of where SF = 0.
- Forgetting that an applied couple causes a jump in the BMD but no change in the SFD.
- Expecting a point of contraflexure in a simply supported beam with only downward loads.
- Mixing up $wL^2/8$ (SS beam) and $wL^2/2$ (cantilever).
`,
    checklist: [
      "I can state the dV/dx and dM/dx relations",
      "I memorised the five standard beam cases",
      "I can sketch the SFD/BMD shape from the load type alone",
      "I can locate the point of contraflexure in an overhanging beam",
    ],
  },
  {
    topic: "sa-determinacy",
    slug: "static-kinematic-indeterminacy",
    title: "Static & Kinematic Indeterminacy",
    summary: "Quick formulas to find the degree of static (Ds) and kinematic (Dk) indeterminacy of beams, trusses and rigid frames.",
    difficulty: "intermediate",
    minutes: 25,
    shortNotes: String.raw`
- **Ds** = number of unknown forces − number of equilibrium equations available.
- Plane truss: $D_s = m + r - 2j$.
- Plane rigid frame: $D_s = 3m + r - 3j - r_r$, where $r_r$ counts releases (an internal hinge joining two members releases 1).
- Beams (2D): $D_s = r - 3 - r_r$.
- **Dk** counts the unknown joint displacements. For a plane rigid frame, $D_k = 3j - r_e$, minus $m$ if axial deformation is ignored.
- Ds < 0 means unstable (mechanism), Ds = 0 means determinate, Ds > 0 means indeterminate. You must still check geometric stability.
`,
    body: String.raw`
## Static indeterminacy (Ds)
A plane structure has **3** equations of equilibrium ($\sum F_x, \sum F_y, \sum M$). Each extra unknown makes it more indeterminate.

### Support reactions (plane)
| Support | Reactions |
|---|---|
| Roller | 1 |
| Hinge (pin) | 2 |
| Fixed | 3 |

### Formulas
- **Beams**: $D_s = r - 3 - (\text{releases})$
- **Pin-jointed plane truss**: $D_s = m + r - 2j$
- **Rigid-jointed plane frame**: $D_s = 3m + r - 3j - (\text{releases})$

A quick alternative for frames is the closed-loop method: $D_s = 3C - R$, where $C$ is the number of closed loops (counting the ground as a member) and $R$ is the number of releases.

## Kinematic indeterminacy (Dk)
Dk is the number of independent joint displacements that are not restrained. A free joint in a plane frame has 3 DOF (u, v, θ); a fixed support has 0; a hinge has 1 (θ); a roller has 2.

$$D_k = 3j - r_e \quad(\text{plane frame}), \qquad D_k = 2j - r_e \quad(\text{plane truss})$$

If members are assumed axially rigid, subtract the number of members $m$ (for frames).

## Determinate vs indeterminate
| Determinate | Indeterminate |
|---|---|
| Statics alone gives all forces | Needs compatibility equations too |
| No stresses from settlement or temperature | Settlement and temperature cause stresses |
| Less economical | Smaller moments, more economical sections |
`,
    examples: String.raw`
**Example 1.** Fixed beam (both ends fixed): $r = 6 \Rightarrow D_s = 6 - 3 = 3$. If horizontal reactions are ignored for vertical loads, $D_s = 2$. $D_k = 0$, because both ends are fully restrained.

**Example 2.** Propped cantilever (fixed + roller): $r = 4 \Rightarrow D_s = 1$. $D_k = 1$ (the rotation at the roller) if axial deformation is ignored.

**Example 3.** A plane truss with $m = 9$, $j = 6$, $r = 3$: $D_s = 9 + 3 - 12 = 0$, so it is statically determinate.

**Example 4.** A portal frame with both bases fixed: $m = 3$, $j = 4$, $r = 6$, so $D_s = 9 + 6 - 12 = 3$.
`,
    mistakes: String.raw`
- Counting the joints at supports incorrectly. Support points **are** joints.
- Using the truss formula for a rigid frame or the reverse.
- Concluding "stable" just because Ds ≥ 0. Parallel or concurrent reactions make a structure geometrically unstable.
- Forgetting to subtract internal hinges (releases).
`,
    checklist: [
      "I know the reactions offered by roller, hinge and fixed supports",
      "I can find Ds of beams, trusses and frames",
      "I can find Dk with and without axial deformation",
      "I can spot geometric instability",
    ],
  },
  {
    topic: "cmm-cement",
    slug: "cement-composition-tests",
    title: "Cement: Bogue's Compounds, Types & Tests",
    summary: "What each clinker compound does, which cement to use where, and the limits of the standard laboratory tests on cement.",
    difficulty: "beginner",
    minutes: 30,
    shortNotes: String.raw`
- **C₃S** gives early strength (first 7 days) and high heat. **C₂S** gives later strength and low heat.
- **C₃A** reacts fastest and releases the most heat. It is responsible for flash set and is vulnerable to sulphate attack.
- **C₄AF** contributes little to strength.
- **Gypsum** (about 3–5%) is added during grinding to delay the flash set caused by C₃A.
- OPC initial setting time is **not less than 30 min**; final setting time is **not more than 600 min (10 h)**.
- Le Chatelier soundness expansion is **≤ 10 mm**; autoclave expansion is **≤ 0.8%**.
- Cement mortar cubes are **70.6 mm** (face area 50 cm²) in a 1:3 cement : standard sand mix.
- Water needed for complete hydration is about 38% (about 23% chemically bound plus about 15% gel water).
`,
    body: String.raw`
## Bogue's compounds
| Compound | Formula | Typical % in OPC | Role |
|---|---|---|---|
| Tricalcium silicate (alite) | C₃S | 40–50 | Early strength; high heat of hydration |
| Dicalcium silicate (belite) | C₂S | 20–30 | Strength after about 7 days; low heat |
| Tricalcium aluminate | C₃A | 5–11 | Flash set; highest heat; poor sulphate resistance |
| Tetracalcium aluminoferrite | C₄AF | 9–14 | Little strength; gives the grey colour |

## Types of cement and where to use them
| Cement | Key change | Use |
|---|---|---|
| OPC 33/43/53 | Number = 28-day strength in MPa | General construction |
| Rapid hardening (RHC) | More C₃S, finer grinding | Early removal of formwork, road repairs |
| Low heat | Less C₃S and C₃A | Mass concrete (dams) |
| Sulphate resisting (SRC) | Low C₃A | Sulphate-rich soils, marine and sewage works |
| Portland pozzolana (PPC) | Fly ash or calcined clay | Hydraulic structures, mass concrete, durability |
| Portland slag (PSC) | Granulated blast-furnace slag | Marine works, lower heat |
| White cement | Very low iron oxide | Architectural finishes |

## Laboratory tests
1. **Fineness**: by the Blaine air-permeability method (specific surface) or by the 90 µm sieve residue. Finer cement means faster hydration and early strength.
2. **Standard (normal) consistency**: Vicat apparatus with a 10 mm plunger. It is the water content at which the plunger stops 5–7 mm from the bottom of the mould. Typical values are 26–33%.
3. **Setting time**: Vicat apparatus. Use a 1 mm square needle for initial set and the annular collar attachment for final set. Test with 0.85P water, where P is the standard consistency.
4. **Soundness**: Le Chatelier apparatus detects expansion due to free lime. The autoclave test detects expansion due to MgO.
5. **Compressive strength**: 70.6 mm cubes of 1:3 mortar, tested at 3, 7 and 28 days.
`,
    examples: String.raw`
**Q.** Which compound should be reduced to make a cement suitable for sulphate-bearing soil?

*Answer:* C₃A, because sulphates react with the hydrated C₃A to form expansive ettringite.

**Q.** Standard consistency of a cement is 30%. How much water is used in the setting-time test for 400 g of cement?

$$0.85 \times 30\% = 25.5\% \Rightarrow 0.255 \times 400 = 102\ \text{g of water}$$
`,
    mistakes: String.raw`
- Saying C₂S gives early strength. It is **C₃S**.
- Confusing Le Chatelier (free lime) with the autoclave test (magnesia).
- Using P instead of 0.85P water for the setting-time test.
- Thinking "53 grade" refers to fineness. It is the 28-day compressive strength in MPa.
`,
    checklist: [
      "I can match each Bogue compound to its role",
      "I can pick the right cement type for a given site condition",
      "I know the limits for setting time and soundness",
      "I know the cube size and mix used for cement strength",
    ],
  },
  {
    topic: "cmm-construction-management",
    slug: "cpm-pert-floats",
    title: "CPM, PERT & Floats",
    summary: "Network basics, PERT time estimates, the critical path and how to calculate total, free and independent float.",
    difficulty: "intermediate",
    minutes: 30,
    shortNotes: String.raw`
- PERT expected time: $t_e = \dfrac{t_o + 4t_m + t_p}{6}$, with standard deviation $\sigma = \dfrac{t_p - t_o}{6}$.
- PERT is **event-oriented** and probabilistic (β-distribution). CPM is **activity-oriented** and deterministic.
- Total float: $TF = LS - ES = LF - EF$.
- Free float: $FF = ES_{\text{successor}} - EF$ (equivalently TF − head slack).
- Independent float: $IF = ES_{\text{successor}} - LF_{\text{predecessor}} - t$.
- The critical path has **zero total float** and is the **longest** path through the network.
- Cost slope for crashing $= \dfrac{C_c - C_n}{T_n - T_c}$. Crash the critical activity with the lowest cost slope first.
`,
    body: String.raw`
## Network terms
- **Activity**: a task that consumes time and resources (an arrow in AOA networks).
- **Event**: the start or finish of activities (a node).
- **Dummy**: a zero-duration activity used to show logic only.
- **Earliest start (ES)**: from the forward pass. **Latest finish (LF)**: from the backward pass.

## PERT three-time estimate
$$t_e = \frac{t_o + 4t_m + t_p}{6}, \qquad \sigma = \frac{t_p - t_o}{6}, \qquad \text{variance} = \sigma^2$$

For the project, add the **variances** (not the standard deviations) of the critical activities. Then

$$Z = \frac{T_s - T_e}{\sigma_{project}}$$

gives the probability of completing the project by the scheduled time $T_s$.

## Floats
| Float | Formula | Meaning |
|---|---|---|
| Total float | $LS - ES$ | Delay possible without delaying the project |
| Free float | $ES_{succ} - EF$ | Delay possible without delaying the next activity |
| Independent float | $ES_{succ} - LF_{pred} - t$ | Float available even in the worst case |
| Interfering float | $TF - FF$ | Equals the head-event slack |

$FF \le TF$ and $IF \le FF$ always hold.

## CPM vs PERT
| CPM | PERT |
|---|---|
| Activity-oriented | Event-oriented |
| One time estimate | Three time estimates |
| Deterministic | Probabilistic |
| Used for repetitive work (construction) | Used for new R&D-type projects |
| Time–cost trade-off (crashing) | Uncertainty analysis |
`,
    examples: String.raw`
**Example.** An activity has optimistic time 4 days, most likely 6 days and pessimistic time 14 days.

$$t_e = \frac{4 + 4(6) + 14}{6} = \frac{42}{6} = 7\ \text{days}, \qquad \sigma = \frac{14-4}{6} = 1.67\ \text{days}, \qquad \sigma^2 = 2.78$$

**Example.** An activity has ES = 5, duration 4, LF = 15. Its successor starts at the earliest on day 11.

$$TF = LF - (ES + t) = 15 - 9 = 6, \qquad FF = 11 - 9 = 2$$
`,
    mistakes: String.raw`
- Adding standard deviations of critical activities instead of variances.
- Calling the shortest path critical. The critical path is the **longest**.
- Crashing a non-critical activity, which does not shorten the project.
- Swapping the definitions of free and total float.
`,
    checklist: [
      "I can compute te, σ and variance for an activity",
      "I can do forward and backward passes",
      "I can compute TF, FF and IF",
      "I know the differences between CPM and PERT",
      "I know which activity to crash first",
    ],
  },
  {
    topic: "ecv-valuation",
    slug: "depreciation-valuation-methods",
    title: "Valuation: Depreciation, Sinking Fund & Year's Purchase",
    summary: "The valuation vocabulary and formulas behind most estimating questions: scrap vs salvage value, three depreciation methods, sinking fund and capitalised value.",
    difficulty: "intermediate",
    minutes: 30,
    shortNotes: String.raw`
- **Scrap value**: the value of dismantled material, with the structure no longer usable. **Salvage value**: the value at the end of useful life *without* dismantling.
- Straight-line depreciation: $D = \dfrac{C - S}{n}$ per year.
- Constant percentage (declining balance): book value after $n$ years $= C(1-p)^n$.
- Sinking fund annual instalment: $I = \dfrac{S\,i}{(1+i)^n - 1}$.
- Year's purchase (perpetual) $= \dfrac{1}{i}$; with a sinking fund, $YP = \dfrac{1}{i + i_s}$.
- Capitalised value = net annual income × YP.
- Obsolescence is a loss in value due to new technology or fashion, not physical wear.
`,
    body: String.raw`
## Value vs cost
- **Cost**: the money actually spent on construction.
- **Value**: what a property is worth at a given time, which depends on utility and demand.
- **Market value**: the price obtained in an open market sale.
- **Book value**: the original cost minus total depreciation to date.
- **Sentimental value**: value above market value because of personal attachment.

## Depreciation methods
**1. Straight-line method.** Equal depreciation every year.
$$D = \frac{C - S}{n}$$

**2. Constant-percentage (declining balance) method.** A fixed percentage $p$ of the *current* book value is written off every year.
$$B_n = C(1-p)^n, \qquad p = 1 - \left(\frac{S}{C}\right)^{1/n}$$

**3. Sinking fund method.** A fixed annual instalment is invested at interest $i$ so that it accumulates to the replacement amount $S$ after $n$ years.
$$I = \frac{S\,i}{(1+i)^n - 1}$$

## Year's purchase and capitalised value
Year's purchase is the capital sum needed to get an annual income of ₹1 at the given rate of interest.

$$YP = \frac{1}{i} \quad(\text{perpetual}), \qquad YP = \frac{1}{i + i_s} \quad(\text{with sinking fund})$$

$$\text{Capitalised value} = \text{Net income} \times YP$$

Net income = gross income − outgoings (taxes, repairs, management, insurance, sinking fund).

## Rent fixation
Standard rent = net return on capital + all outgoings. The net return is typically taken as 6–10% of the property's value.
`,
    examples: String.raw`
**Example 1.** A building costs ₹10,00,000, has a scrap value of ₹1,00,000 and a life of 30 years. Find the straight-line depreciation.

$$D = \frac{10{,}00{,}000 - 1{,}00{,}000}{30} = 30{,}000\ \text{rupees per year}$$

**Example 2.** A property gives a net annual income of ₹60,000. Interest is 6%. Find its capitalised value (perpetual).

$$YP = \frac{1}{0.06} = 16.67, \qquad \text{Value} = 60{,}000 \times 16.67 = 10{,}00{,}000\ \text{rupees}$$
`,
    mistakes: String.raw`
- Interchanging scrap value and salvage value.
- Applying the constant-percentage rate to the *original* cost every year instead of the declining book value.
- Using gross income instead of net income for capitalised value.
- Writing YP = i instead of 1/i.
`,
    checklist: [
      "I can define market, book, scrap and salvage value",
      "I can apply all three depreciation methods",
      "I can compute sinking-fund instalments",
      "I can find capitalised value using YP",
    ],
  },
  {
    topic: "rcc-flexure",
    slug: "lsm-flexure-singly-reinforced",
    title: "Limit State of Flexure: Singly Reinforced Beams (IS 456)",
    summary: "Stress-block parameters, limiting neutral axis depth and moment of resistance, with a fully worked Mu,lim problem.",
    difficulty: "intermediate",
    minutes: 40,
    shortNotes: String.raw`
- Maximum compressive strain in concrete in flexure is **0.0035**.
- Design strength of concrete is $0.67f_{ck}/1.5 = 0.446f_{ck}$; of steel it is $f_y/1.15 = 0.87f_y$.
- Compressive force $C = 0.36 f_{ck}\,b\,x_u$, acting at $0.42x_u$ from the top.
- $x_{u,max}/d$ = **0.53** (Fe 250), **0.48** (Fe 415), **0.46** (Fe 500).
- $M_{u,lim} = 0.36 f_{ck} b x_{u,max}(d - 0.42x_{u,max})$, which gives **0.148, 0.138, 0.133** × $f_{ck}bd^2$ for Fe 250, 415 and 500.
- Minimum tension steel: $\dfrac{A_s}{bd} = \dfrac{0.85}{f_y}$. Maximum: $0.04bD$.
- Partial safety factors are 1.5 for concrete and 1.15 for steel; for loads it is 1.5 (DL + LL).
`,
    body: String.raw`
## Assumptions (IS 456:2000, Cl. 38.1)
1. Plane sections remain plane after bending.
2. Maximum strain in concrete at the outermost compression fibre is 0.0035.
3. The tensile strength of concrete is ignored.
4. Design stress-strain curve for concrete: parabolic up to a strain of 0.002, then constant at $0.446f_{ck}$.
5. Strain in tension steel at failure is at least $\dfrac{0.87f_y}{E_s} + 0.002$, which ensures ductile failure.

## Stress block

~~~diagram
lsm-stress-block
~~~
Total compression: $C = 0.36 f_{ck}\, b\, x_u$, acting at $0.42 x_u$ from the compression face.
Tension: $T = 0.87 f_y A_{st}$.

From $C = T$:
$$x_u = \frac{0.87 f_y A_{st}}{0.36 f_{ck} b}$$

## Moment of resistance
$$M_u = 0.87 f_y A_{st}\left(d - 0.42x_u\right) = 0.87 f_y A_{st}\, d\left(1 - \frac{A_{st} f_y}{b d f_{ck}}\right)$$

## Balanced, under- and over-reinforced sections
| Section | Condition | Behaviour |
|---|---|---|
| Under-reinforced | $x_u < x_{u,max}$ | Steel yields first: ductile, gives warning (preferred) |
| Balanced | $x_u = x_{u,max}$ | Both reach limits together |
| Over-reinforced | $x_u > x_{u,max}$ | Concrete crushes first: brittle (not allowed; limit $M_u$ to $M_{u,lim}$) |

## Nominal cover (IS 456, Table 16)
| Exposure | Mild | Moderate | Severe | Very severe | Extreme |
|---|---|---|---|---|---|
| Cover (mm) | 20 | 30 | 45 | 50 | 75 |
`,
    examples: String.raw`
**Problem.** A beam has b = 230 mm and d = 450 mm, with M20 concrete and Fe 415 steel. Find $M_{u,lim}$.

$$M_{u,lim} = 0.138 f_{ck} b d^2 = 0.138 \times 20 \times 230 \times 450^2$$

$$= 0.138 \times 20 \times 230 \times 202{,}500 = 128.5 \times 10^6\ \text{N·mm} = 128.5\ \text{kN·m}$$

Also $x_{u,max} = 0.48 \times 450 = 216$ mm.
`,
    mistakes: String.raw`
- Using $0.67f_{ck}$ as the design stress. The design value is $0.446f_{ck}$, because $\gamma_c = 1.5$ is applied.
- Taking the lever arm as $d - 0.42x_u$ but measuring $x_u$ from the tension face.
- Using 0.48 for Fe 500 (the correct value is 0.46).
- Designing an over-reinforced section instead of switching to a doubly reinforced beam.
`,
    checklist: [
      "I can list the IS 456 flexure assumptions",
      "I know 0.36 fck b xu and 0.42 xu by heart",
      "I can recall xu,max/d for Fe 250, 415 and 500",
      "I can compute Mu,lim and xu for a given section",
      "I know the nominal covers for the five exposure conditions",
    ],
  },
  {
    topic: "steel-bolted",
    slug: "bolted-welded-connections-is800",
    title: "Bolted & Welded Connections (IS 800:2007)",
    summary: "Detailing rules (pitch, gauge, edge distance), bolt capacities in shear and bearing, and fillet weld sizing and strength.",
    difficulty: "intermediate",
    minutes: 35,
    shortNotes: String.raw`
- Minimum pitch is **2.5d** (nominal bolt diameter).
- Maximum pitch is 32t or 300 mm, whichever is less. For tension members: 16t or 200 mm; for compression members: 12t or 200 mm.
- Minimum edge or end distance is **1.7 d₀** for sheared or hand-flame-cut edges and **1.5 d₀** for rolled, machine-cut or planed edges.
- Partial safety factors: $\gamma_{m0} = 1.10$ (yielding), $\gamma_{m1} = 1.25$ (rupture), $\gamma_{mb} = 1.25$ (bolts), $\gamma_{mw}$ = 1.25 for shop welds and 1.5 for field welds.
- Fillet weld effective throat $t_t = K\,s$, with $K = 0.7$ for a 90° fillet.
- Fillet weld design strength $f_{wd} = \dfrac{f_u}{\sqrt{3}\,\gamma_{mw}}$.
- Effective length of a fillet weld is at least 4 × size.
`,
    body: String.raw`
## Bolt types
- **Black (unfinished) bolts**: bearing-type, lower capacity.
- **Turned and fitted bolts**: tight fit in the hole.
- **High-strength friction-grip (HSFG) bolts**: load is transferred by friction (slip-critical). Good for fatigue and reversal of stress.

## Hole size
The hole diameter $d_0$ is the bolt diameter plus a clearance: +1 mm for 12–14 mm bolts, +2 mm for 16–24 mm bolts, and +3 mm above 24 mm.

## Failure modes of a bolted joint
1. Shearing of the bolt
2. Bearing on the bolt or the plate
3. Tearing (rupture) of the plate across the net section
4. Shear-out of the plate at the end (insufficient end distance)

## Bolt design strength (bearing-type)
**Shear:**
$$V_{dsb} = \frac{f_{ub}}{\sqrt{3}\,\gamma_{mb}}\left(n_n A_{nb} + n_s A_{sb}\right)$$

where $n_n$ is the number of shear planes through the threads and $n_s$ is the number through the shank.

**Bearing:**
$$V_{dpb} = \frac{2.5\,k_b\,d\,t\,f_u}{\gamma_{mb}}$$

The bolt value is the lesser of the shear and bearing strengths.

## Fillet welds
- Minimum size depends on the **thicker** plate: 3 mm (up to 10 mm), 5 mm (10–20 mm), 6 mm (20–32 mm), 8 mm (32–50 mm).
- Maximum size along a square edge is $t - 1.5$ mm.
- Strength: $P = f_{wd} \times L_w \times t_t$.

## Bolted vs welded connections
| Welded | Bolted |
|---|---|
| Rigid, airtight and watertight | Easy to dismantle |
| No reduction in section | Holes reduce the net area |
| Needs skilled labour and inspection | Quick to erect in the field |
| Sensitive to fatigue at defects | Better for fatigue (with HSFG) |
`,
    examples: String.raw`
**Example 1.** For 20 mm bolts, find the minimum pitch and the minimum edge distance for a sheared edge.

$$p_{min} = 2.5 \times 20 = 50\ \text{mm}, \qquad d_0 = 22\ \text{mm}, \qquad e_{min} = 1.7 \times 22 = 37.4\ \text{mm}\ (\approx 38\ \text{mm})$$

**Example 2.** A 6 mm fillet weld, $f_u = 410$ MPa, shop weld. Find the strength per mm length.

$$t_t = 0.7\times6 = 4.2\ \text{mm}, \qquad f_{wd} = \frac{410}{\sqrt3 \times 1.25} = 189.4\ \text{MPa}$$

$$\text{Strength} = 189.4 \times 4.2 = 795\ \text{N/mm}$$
`,
    mistakes: String.raw`
- Using the bolt diameter instead of the **hole** diameter for edge distance.
- Taking $K = 0.707$ and also dividing by √2. Use $t_t = 0.7s$ once.
- Using $\gamma_{mw} = 1.25$ for a field weld (it is 1.5).
- Picking minimum weld size from the thinner plate.
`,
    checklist: [
      "I can state minimum and maximum pitch and edge distance",
      "I can compute the bolt value (shear vs bearing)",
      "I know the partial safety factors in IS 800",
      "I can size a fillet weld and find its strength",
    ],
  },
];
