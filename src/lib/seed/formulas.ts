import type { SeedFormula } from "./types.ts";

const f = (topic: string, name: string, latex: string, note?: string): SeedFormula => ({ topic, name, latex, note });

// Formula sheets per topic (KaTeX, display mode). Original compilation of standard textbook results.
export const formulas: SeedFormula[] = [
  // Engineering Mechanics
  f("em-force-systems", "Resultant of two forces", String.raw`R = \sqrt{P^2 + Q^2 + 2PQ\cos\theta}`),
  f("em-force-systems", "Direction of resultant", String.raw`\tan\alpha = \frac{Q\sin\theta}{P + Q\cos\theta}`, "α measured from P"),
  f("em-force-systems", "Lami's theorem", String.raw`\frac{P}{\sin\alpha} = \frac{Q}{\sin\beta} = \frac{R}{\sin\gamma}`, "Angles opposite each force"),
  f("em-friction", "Coefficient of friction", String.raw`\mu = \frac{F}{N} = \tan\phi`, "φ = angle of friction = angle of repose"),
  f("em-friction", "Belt friction", String.raw`\frac{T_1}{T_2} = e^{\mu\theta}`, "θ in radians"),
  f("em-centroid-moi", "Parallel axis theorem", String.raw`I = I_G + A h^2`),
  f("em-centroid-moi", "Perpendicular axis theorem", String.raw`I_z = I_x + I_y`),
  f("em-centroid-moi", "Rectangle about centroidal axis", String.raw`I_G = \frac{bd^3}{12}`),
  f("em-centroid-moi", "Circle about diameter", String.raw`I = \frac{\pi d^4}{64}`),
  f("em-centroid-moi", "Triangle about centroidal axis", String.raw`I_G = \frac{bh^3}{36}`, "about base: bh³/12"),
  f("em-dynamics", "Equations of motion", String.raw`v = u + at,\quad s = ut + \tfrac12 at^2,\quad v^2 = u^2 + 2as`),
  f("em-dynamics", "Projectile range", String.raw`R = \frac{u^2\sin 2\theta}{g}`, "Maximum at θ = 45°"),
  f("em-simple-machines", "Efficiency of machine", String.raw`\eta = \frac{MA}{VR}`, "Self-locking if η < 50%"),

  // Solid Mechanics
  f("som-stress-strain", "Elastic constants", String.raw`E = 2G(1+\mu) = 3K(1-2\mu)`),
  f("som-stress-strain", "E from K and G", String.raw`E = \frac{9KG}{3K + G}`),
  f("som-stress-strain", "Axial deformation", String.raw`\delta = \frac{PL}{AE}`),
  f("som-stress-strain", "Tapering circular bar", String.raw`\delta = \frac{4PL}{\pi E d_1 d_2}`),
  f("som-stress-strain", "Self-weight elongation", String.raw`\delta = \frac{\gamma L^2}{2E}`),
  f("som-stress-strain", "Thermal stress", String.raw`\sigma = E\alpha\,\Delta T`),
  f("som-sfd-bmd", "SS beam, UDL", String.raw`M_{max} = \frac{wL^2}{8}`),
  f("som-sfd-bmd", "SS beam, central point load", String.raw`M_{max} = \frac{WL}{4}`),
  f("som-sfd-bmd", "SS beam, eccentric point load", String.raw`M_{max} = \frac{Wab}{L}`),
  f("som-sfd-bmd", "Cantilever, UDL", String.raw`M_{max} = \frac{wL^2}{2}`),
  f("som-bending-shear", "Flexure formula", String.raw`\frac{M}{I} = \frac{\sigma}{y} = \frac{E}{R}`),
  f("som-bending-shear", "Section modulus (rectangle)", String.raw`Z = \frac{bd^2}{6}`),
  f("som-bending-shear", "Section modulus (circle)", String.raw`Z = \frac{\pi d^3}{32}`),
  f("som-bending-shear", "Shear stress distribution", String.raw`\tau = \frac{V A\bar{y}}{I b}`, "τmax = 1.5 τavg (rectangle), 4/3 τavg (circle)"),
  f("som-deflection", "SS beam, UDL", String.raw`\delta_{max} = \frac{5wL^4}{384EI}`),
  f("som-deflection", "SS beam, central point load", String.raw`\delta_{max} = \frac{WL^3}{48EI}`),
  f("som-deflection", "Cantilever, end point load", String.raw`\delta = \frac{WL^3}{3EI},\quad \theta = \frac{WL^2}{2EI}`),
  f("som-deflection", "Cantilever, UDL", String.raw`\delta = \frac{wL^4}{8EI},\quad \theta = \frac{wL^3}{6EI}`),
  f("som-torsion", "Torsion equation", String.raw`\frac{T}{J} = \frac{\tau}{r} = \frac{G\theta}{L}`),
  f("som-torsion", "Polar MOI of solid shaft", String.raw`J = \frac{\pi d^4}{32}`),
  f("som-torsion", "Power transmitted", String.raw`P = \frac{2\pi N T}{60}`, "N in rpm, P in W when T in N·m"),
  f("som-principal-stress", "Principal stresses", String.raw`\sigma_{1,2} = \frac{\sigma_x + \sigma_y}{2} \pm \sqrt{\left(\frac{\sigma_x - \sigma_y}{2}\right)^2 + \tau_{xy}^2}`),
  f("som-principal-stress", "Maximum shear stress", String.raw`\tau_{max} = \frac{\sigma_1 - \sigma_2}{2}`),
  f("som-columns", "Euler's buckling load", String.raw`P_e = \frac{\pi^2 E I}{L_e^2}`),
  f("som-columns", "Effective lengths", String.raw`L_e = L\ (\text{pin-pin}),\ 2L\ (\text{fixed-free}),\ \tfrac{L}{2}\ (\text{fixed-fixed}),\ \tfrac{L}{\sqrt2}\ (\text{fixed-pin})`),
  f("som-cylinders-springs", "Thin cylinder stresses", String.raw`\sigma_h = \frac{pd}{2t},\qquad \sigma_l = \frac{pd}{4t}`),
  f("som-cylinders-springs", "Spring stiffness", String.raw`k = \frac{G d^4}{8 D^3 n}`),

  // Structural Analysis
  f("sa-determinacy", "Truss indeterminacy", String.raw`D_s = m + r - 2j`),
  f("sa-determinacy", "Rigid frame indeterminacy", String.raw`D_s = 3m + r - 3j - r_r`),
  f("sa-indeterminate", "Fixed-end moment (UDL)", String.raw`M_F = \frac{wL^2}{12}`),
  f("sa-indeterminate", "Fixed-end moment (central load)", String.raw`M_F = \frac{WL}{8}`),
  f("sa-indeterminate", "Member stiffness", String.raw`k = \frac{4EI}{L}\ (\text{far end fixed}),\quad \frac{3EI}{L}\ (\text{far end hinged})`, "Carry-over factor = ½ to a fixed far end"),
  f("sa-arches-cables", "Three-hinged parabolic arch, UDL", String.raw`H = \frac{wL^2}{8h}`),

  // Materials & management
  f("cmm-concrete-technology", "Abrams' law", String.raw`S = \frac{A}{B^{x}}`, "x = water-cement ratio"),
  f("cmm-aggregates-mortar", "Fineness modulus", String.raw`FM = \frac{\sum \text{cumulative \% retained}}{100}`),
  f("cmm-construction-management", "PERT expected time", String.raw`t_e = \frac{t_o + 4t_m + t_p}{6}`),
  f("cmm-construction-management", "PERT standard deviation", String.raw`\sigma = \frac{t_p - t_o}{6}`),
  f("cmm-construction-management", "Cost slope", String.raw`\text{Cost slope} = \frac{C_c - C_n}{T_n - T_c}`),

  // Estimating
  f("ecv-earthwork", "Trapezoidal (average end area)", String.raw`V = d\left(\frac{A_1 + A_n}{2} + A_2 + \dots + A_{n-1}\right)`),
  f("ecv-earthwork", "Prismoidal formula", String.raw`V = \frac{d}{3}\left[A_1 + A_n + 4(\text{even}) + 2(\text{odd})\right]`, "Needs an odd number of sections"),
  f("ecv-valuation", "Straight-line depreciation", String.raw`D = \frac{C - S}{n}`),
  f("ecv-valuation", "Sinking fund instalment", String.raw`I = \frac{S\,i}{(1+i)^n - 1}`),
  f("ecv-valuation", "Year's purchase", String.raw`YP = \frac{1}{i}`),

  // RCC
  f("rcc-flexure", "Depth of neutral axis", String.raw`x_u = \frac{0.87 f_y A_{st}}{0.36 f_{ck} b}`),
  f("rcc-flexure", "Moment of resistance", String.raw`M_u = 0.87 f_y A_{st}\left(d - 0.42 x_u\right)`),
  f("rcc-flexure", "Limiting moment (Fe 415)", String.raw`M_{u,lim} = 0.138 f_{ck} b d^2`),
  f("rcc-shear-bond", "Nominal shear stress", String.raw`\tau_v = \frac{V_u}{bd}`),
  f("rcc-shear-bond", "Development length", String.raw`L_d = \frac{\phi\,\sigma_s}{4\,\tau_{bd}}`),
  f("rcc-columns-footings", "Short axially loaded column", String.raw`P_u = 0.4 f_{ck} A_c + 0.67 f_y A_{sc}`),
  f("rcc-columns-footings", "Minimum eccentricity", String.raw`e_{min} = \frac{L}{500} + \frac{D}{30} \ge 20\ \text{mm}`),
  f("rcc-design-philosophy", "Flexural strength of concrete", String.raw`f_{cr} = 0.7\sqrt{f_{ck}}`),
  f("rcc-design-philosophy", "Modulus of elasticity", String.raw`E_c = 5000\sqrt{f_{ck}}`),

  // Steel
  f("steel-welded", "Fillet weld throat", String.raw`t_t = 0.7\,s`),
  f("steel-welded", "Fillet weld design strength", String.raw`f_{wd} = \frac{f_u}{\sqrt3\,\gamma_{mw}}`),
  f("steel-tension", "Yielding of gross section", String.raw`T_{dg} = \frac{A_g f_y}{\gamma_{m0}}`),
  f("steel-tension", "Rupture of net section (plates)", String.raw`T_{dn} = \frac{0.9 A_n f_u}{\gamma_{m1}}`),
  f("steel-plastic-analysis", "Shape factor", String.raw`SF = \frac{Z_p}{Z_e}`, "1.5 rectangle, 1.7 circle, ≈1.12–1.14 I-section"),

  // Surveying
  f("sur-levelling", "Height of instrument", String.raw`HI = RL_{BM} + BS`),
  f("sur-levelling", "Curvature & refraction", String.raw`C = 0.0673\,d^2`, "m, d in km, subtractive"),
  f("sur-chain", "Temperature correction", String.raw`C_t = \alpha L (T_m - T_0)`),
  f("sur-chain", "Sag correction", String.raw`C_s = \frac{W^2 L}{24 P^2}`, "Always negative"),
  f("sur-chain", "Pull correction", String.raw`C_p = \frac{(P - P_0)L}{AE}`),
  f("sur-theodolite", "Bowditch rule", String.raw`C_L = \sum L \times \frac{l}{\sum l}`, "Correction proportional to side length"),
  f("sur-tacheometry-curves", "Stadia distance", String.raw`D = \frac{f}{i}s + (f + d)`, "f/i = 100, f + d ≈ 0 for anallactic lens"),
  f("sur-tacheometry-curves", "Degree of curve (30 m arc)", String.raw`R = \frac{1719}{D°}`),
  f("sur-tacheometry-curves", "Tangent length", String.raw`T = R\tan\frac{\Delta}{2}`),

  // Soil mechanics
  f("soil-phase-relations", "Saturation relation", String.raw`Se = wG`),
  f("soil-phase-relations", "Dry unit weight", String.raw`\gamma_d = \frac{G\gamma_w}{1+e} = \frac{\gamma}{1+w}`),
  f("soil-phase-relations", "Porosity–void ratio", String.raw`n = \frac{e}{1+e}`),
  f("soil-classification", "Plasticity index", String.raw`I_P = w_L - w_P`),
  f("soil-classification", "Uniformity & curvature coefficients", String.raw`C_u = \frac{D_{60}}{D_{10}},\quad C_c = \frac{D_{30}^2}{D_{60}D_{10}}`, "Well graded sand: Cu > 6, 1 ≤ Cc ≤ 3"),
  f("soil-permeability", "Darcy's law", String.raw`v = k\,i,\quad Q = kiA`),
  f("soil-permeability", "Falling head test", String.raw`k = 2.303\,\frac{aL}{At}\log_{10}\frac{h_1}{h_2}`),
  f("soil-permeability", "Critical hydraulic gradient", String.raw`i_c = \frac{G - 1}{1 + e}`),
  f("soil-effective-stress-consolidation", "Effective stress", String.raw`\sigma' = \sigma - u`),
  f("soil-effective-stress-consolidation", "Consolidation settlement", String.raw`S = \frac{C_c H}{1 + e_0}\log_{10}\frac{\sigma_0' + \Delta\sigma}{\sigma_0'}`),
  f("soil-effective-stress-consolidation", "Time factor", String.raw`T_v = \frac{c_v t}{d^2}`),
  f("soil-shear-strength", "Mohr–Coulomb", String.raw`\tau_f = c + \sigma\tan\phi`),
  f("soil-earth-pressure", "Rankine coefficients", String.raw`K_a = \frac{1 - \sin\phi}{1 + \sin\phi},\quad K_p = \frac{1}{K_a}`),
  f("soil-earth-pressure", "Active thrust (dry cohesionless)", String.raw`P_a = \tfrac12 K_a \gamma H^2`, "acts at H/3 from base"),
  f("soil-foundations", "Terzaghi (strip footing)", String.raw`q_u = cN_c + \gamma D_f N_q + 0.5\gamma B N_\gamma`),

  // Fluid mechanics
  f("fm-properties", "Newton's law of viscosity", String.raw`\tau = \mu\frac{du}{dy}`),
  f("fm-properties", "Capillary rise", String.raw`h = \frac{4\sigma\cos\theta}{\rho g d}`),
  f("fm-statics", "Hydrostatic pressure", String.raw`p = \rho g h`),
  f("fm-statics", "Centre of pressure", String.raw`h_{cp} = \bar{h} + \frac{I_G}{A\bar{h}}`, "Vertical surface"),
  f("fm-statics", "Metacentric height", String.raw`GM = \frac{I}{V} - BG`),
  f("fm-dynamics", "Bernoulli's equation", String.raw`\frac{p}{\rho g} + \frac{V^2}{2g} + z = \text{const}`),
  f("fm-dynamics", "Venturimeter discharge", String.raw`Q = \frac{C_d a_1 a_2\sqrt{2gh}}{\sqrt{a_1^2 - a_2^2}}`),
  f("fm-pipe-flow", "Darcy–Weisbach", String.raw`h_f = \frac{f L V^2}{2 g D}`),
  f("fm-pipe-flow", "Laminar friction factor", String.raw`f = \frac{64}{Re}`),
  f("fm-pipe-flow", "Sudden expansion loss", String.raw`h_L = \frac{(V_1 - V_2)^2}{2g}`),
  f("fm-dimensional-analysis", "Reynolds number", String.raw`Re = \frac{\rho V D}{\mu}`, "Pipe: laminar < 2000, turbulent > 4000"),

  // Hydraulics
  f("hyd-orifices-notches", "Rectangular notch", String.raw`Q = \tfrac23 C_d L\sqrt{2g}\,H^{3/2}`),
  f("hyd-orifices-notches", "V-notch", String.raw`Q = \tfrac{8}{15} C_d \sqrt{2g}\tan\frac{\theta}{2}\,H^{5/2}`),
  f("hyd-open-channel", "Manning's equation", String.raw`V = \frac{1}{n} R^{2/3} S^{1/2}`),
  f("hyd-open-channel", "Critical depth (rectangular)", String.raw`y_c = \left(\frac{q^2}{g}\right)^{1/3}`),
  f("hyd-open-channel", "Froude number", String.raw`F_r = \frac{V}{\sqrt{gD}}`),
  f("hyd-jump-gvf", "Sequent depth", String.raw`\frac{y_2}{y_1} = \frac12\left(\sqrt{1 + 8F_{r1}^2} - 1\right)`),
  f("hyd-jump-gvf", "Energy loss in jump", String.raw`\Delta E = \frac{(y_2 - y_1)^3}{4 y_1 y_2}`),
  f("hyd-machines", "Turbine specific speed", String.raw`N_s = \frac{N\sqrt{P}}{H^{5/4}}`),
  f("hyd-machines", "Pump specific speed", String.raw`N_s = \frac{N\sqrt{Q}}{H^{3/4}}`),

  // Hydrology
  f("hydro-precipitation", "Optimum number of rain gauges", String.raw`N = \left(\frac{C_v}{\varepsilon}\right)^2`),
  f("hydro-runoff", "Rational formula", String.raw`Q_p = \frac{CIA}{3.6}`, "Q m³/s, I mm/h, A km²"),
  f("hydro-abstractions", "Horton's infiltration", String.raw`f_t = f_c + (f_0 - f_c)e^{-kt}`),
  f("hydro-floods-groundwater", "Dupuit (unconfined well)", String.raw`Q = \frac{\pi k (H^2 - h^2)}{\ln(R/r)}`),

  // Irrigation
  f("irr-water-requirement", "Duty–delta relation", String.raw`\Delta = \frac{8.64\,B}{D}`, "Δ in m, B in days, D in ha/cumec"),
  f("irr-canals", "Kennedy's critical velocity", String.raw`V_0 = 0.55\,m\,y^{0.64}`),
  f("irr-canals", "Lacey's regime velocity", String.raw`V = \left(\frac{Q f^2}{140}\right)^{1/6}`),
  f("irr-canals", "Lacey's wetted perimeter", String.raw`P = 4.75\sqrt{Q}`),
  f("irr-headworks-dams", "Bligh's creep length", String.raw`L = C\,H_L`),

  // Environmental
  f("env-water-demand", "Geometric increase", String.raw`P_n = P_0(1 + r)^n`),
  f("env-water-demand", "Incremental increase", String.raw`P_n = P_0 + n\bar{x} + \frac{n(n+1)}{2}\bar{y}`),
  f("env-water-demand", "Kuichling fire demand", String.raw`Q = 3182\sqrt{P}`, "L/min, P in thousands"),
  f("env-water-treatment", "Stokes' law", String.raw`V_s = \frac{g(G - 1)d^2}{18\nu}`),
  f("env-water-treatment", "Surface overflow rate", String.raw`SOR = \frac{Q}{A_{plan}}`),
  f("env-wastewater-characteristics", "BOD exerted", String.raw`BOD_t = L_0\left(1 - 10^{-k_D t}\right)`),
  f("env-sewerage-treatment", "F/M ratio", String.raw`\frac{F}{M} = \frac{Q S_0}{V X}`),

  // Transportation
  f("tr-geometric-design", "Stopping sight distance", String.raw`SSD = 0.278\,V t + \frac{V^2}{254 f}`),
  f("tr-geometric-design", "Superelevation", String.raw`e + f = \frac{V^2}{127 R}`),
  f("tr-geometric-design", "Extra widening", String.raw`W_e = \frac{n l^2}{2R} + \frac{V}{9.5\sqrt{R}}`),
  f("pav-types", "Design traffic (msa)", String.raw`N = \frac{365\left[(1+r)^n - 1\right]}{r}\, A\, D\, F`),
  f("pav-rigid-design", "Radius of relative stiffness", String.raw`l = \left[\frac{E h^3}{12(1-\mu^2)k}\right]^{1/4}`),
  f("pav-rigid-design", "Corner stress (Goldbeck)", String.raw`\sigma_c = \frac{3P}{h^2}`),
  f("te-flow-theory", "Fundamental relation", String.raw`q = k\,v`),
  f("te-flow-theory", "Maximum flow (Greenshields)", String.raw`q_{max} = \frac{v_f\,k_j}{4}`),
  f("te-control", "Webster's optimum cycle", String.raw`C_0 = \frac{1.5L + 5}{1 - Y}`),
];
