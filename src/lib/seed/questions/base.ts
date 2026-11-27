import type { SeedDifficulty, SeedQuestion } from "../types.ts";

// Original practice questions written for this portal. "pyq-style" means it follows the
// pattern of past SSC JE questions. It is NOT a reproduced previous-year question.

type Ans = 0 | 1 | 2 | 3;
const q = (
  topic: string,
  stem: string,
  options: [string, string, string, string],
  answer: Ans,
  explanation: string,
  difficulty: SeedDifficulty = "beginner",
  kind: SeedQuestion["kind"] = "concept",
): SeedQuestion => ({ topic, stem, options, answer, explanation, difficulty, kind });

export const questions: SeedQuestion[] = [
  // ── Reasoning ──
  q("gir-series", "Find the next term: 2, 6, 12, 20, 30, ?", ["40", "42", "44", "36"], 1, "Terms are n(n+1): 1·2, 2·3, 3·4, 4·5, 5·6, so the next is 6·7 = 42."),
  q("gir-analogy-classification", "Doctor : Hospital :: Teacher : ?", ["Student", "Book", "School", "Chalk"], 2, "A doctor works in a hospital, and a teacher works in a school."),
  q("gir-analogy-classification", "Find the odd one out: 27, 64, 125, 144", ["27", "64", "125", "144"], 3, "27, 64 and 125 are perfect cubes. 144 is a square, not a cube."),
  q("gir-coding-decoding", "If MANGO is coded as NBOHP, how is APPLE coded?", ["BQQMF", "BQPMF", "ZOOKD", "BPQMF"], 0, "Each letter shifts +1: A→B, P→Q, P→Q, L→M, E→F.", "beginner", "pyq-style"),
  q("gir-coding-decoding", "If GOLD is written as TLOW, how is IRON written?", ["RJLM", "RILM", "HQNM", "RILN"], 1, "Opposite-letter code (positions add to 27): I→R, R→I, O→L, N→M.", "intermediate", "pyq-style"),
  q("gir-relations-direction", "A man walks 3 km north, turns right and walks 4 km. How far is he from the start?", ["7 km", "5 km", "1 km", "4 km"], 1, "The two legs are at right angles, so distance = √(3² + 4²) = 5 km."),
  q("gir-relations-direction", "Pointing to a boy, Ria says, \"He is the son of my mother's only son.\" How is the boy related to Ria?", ["Brother", "Nephew", "Son", "Cousin"], 1, "Ria's mother's only son is Ria's brother. His son is Ria's nephew."),
  q("gir-math-reasoning", "What is the angle between the hands of a clock at 3:30?", ["75°", "90°", "60°", "82.5°"], 0, "θ = |30H − 5.5M| = |90 − 165| = 75°.", "intermediate", "numerical"),
  q("gir-math-reasoning", "If 1 January 2024 was a Monday, what day was 1 January 2025?", ["Tuesday", "Wednesday", "Thursday", "Monday"], 1, "2024 is a leap year: 366 days = 52 weeks + 2 odd days, so Monday + 2 = Wednesday.", "intermediate"),
  q("gir-logic", "Statements: All bricks are blocks. Some blocks are stones. Conclusions: I. Some bricks are stones. II. Some stones are blocks.", ["Only I follows", "Only II follows", "Both follow", "Neither follows"], 1, "II is the converse of 'some blocks are stones', so it follows. I is only a possibility, not certain."),
  q("gir-arrangement", "In a row of 40 students, Ravi is 15th from the left. What is his position from the right?", ["25th", "26th", "24th", "27th"], 1, "Position from right = 40 − 15 + 1 = 26."),

  // ── General Awareness ──
  q("ga-polity", "Fundamental Duties were added to the Constitution by which amendment?", ["44th Amendment, 1978", "42nd Amendment, 1976", "86th Amendment, 2002", "73rd Amendment, 1992"], 1, "The 42nd Amendment (1976) added Part IV-A (Art. 51A) on the Swaran Singh Committee's recommendation."),
  q("ga-polity", "Which writ is issued to quash an order already passed by a lower court?", ["Mandamus", "Prohibition", "Certiorari", "Quo warranto"], 2, "Certiorari quashes an order already passed. Prohibition stops proceedings that are still pending."),
  q("ga-polity", "Article 21A of the Constitution deals with:", ["Right to privacy", "Right to education", "Equality of opportunity", "Abolition of untouchability"], 1, "Art. 21A (86th Amendment, 2002) gives free and compulsory education to children aged 6–14."),
  q("ga-history-culture", "The Battle of Plassey was fought in:", ["1757", "1764", "1857", "1761"], 0, "Plassey was in 1757 and Buxar in 1764."),
  q("ga-economy", "The Reserve Bank of India was established in:", ["1947", "1935", "1949", "1969"], 1, "RBI was set up on 1 April 1935 and nationalised in 1949."),
  q("ga-geography", "The Tehri Dam is built on which river?", ["Alaknanda", "Bhagirathi", "Yamuna", "Sutlej"], 1, "Tehri Dam is on the Bhagirathi in Uttarakhand."),
  q("ga-science", "Deficiency of which vitamin causes scurvy?", ["Vitamin A", "Vitamin D", "Vitamin C", "Vitamin K"], 2, "Vitamin C (ascorbic acid) deficiency causes scurvy."),
  q("ga-science", "The ozone layer is found mainly in the:", ["Troposphere", "Stratosphere", "Mesosphere", "Thermosphere"], 1, "Most atmospheric ozone lies in the stratosphere, at about 15–35 km."),
  q("ga-science", "The SI unit of force is the:", ["Joule", "Pascal", "Newton", "Watt"], 2, "1 N = 1 kg·m/s²."),

  // ── Engineering Mechanics ──
  q("em-force-systems", "Lami's theorem is applicable to:", ["Any number of forces", "Two collinear forces", "Three concurrent coplanar forces in equilibrium", "Parallel forces only"], 2, "Lami's theorem applies only to three concurrent coplanar forces keeping a body in equilibrium."),
  q("em-force-systems", "Two forces of 3 N and 4 N act at right angles. The resultant is:", ["7 N", "1 N", "5 N", "12 N"], 2, "R = √(3² + 4²) = 5 N.", "beginner", "numerical"),
  q("em-friction", "The angle of repose is equal to the:", ["Angle of friction", "Twice the angle of friction", "Complement of angle of friction", "Cone angle"], 0, "At limiting equilibrium on an incline, tan α = μ = tan φ, so α = φ."),
  q("em-friction", "In belt friction, the ratio of tight-side to slack-side tension is:", ["μθ", "e^(μθ)", "1 + μθ", "θ/μ"], 1, "T₁/T₂ = e^(μθ), with θ the angle of lap in radians."),
  q("em-centroid-moi", "The moment of inertia of a rectangle (b × d) about its base is:", ["bd³/12", "bd³/3", "bd³/36", "bd³/6"], 1, "I_base = I_G + A(d/2)² = bd³/12 + bd·d²/4 = bd³/3.", "intermediate", "pyq-style"),
  q("em-simple-machines", "A lifting machine is self-locking (non-reversible) when its efficiency is:", ["More than 50%", "Exactly 100%", "Less than 50%", "Zero"], 2, "A machine is self-locking when η < 50%."),
  q("em-dynamics", "For a given velocity of projection, the horizontal range of a projectile is maximum at:", ["30°", "45°", "60°", "90°"], 1, "R = u² sin 2θ / g is maximum when sin 2θ = 1, i.e. θ = 45°."),

  // ── Solid Mechanics ──
  q("som-stress-strain", "The relation between E, G and Poisson's ratio μ is:", ["E = 2G(1 − μ)", "E = 2G(1 + μ)", "E = 3G(1 − 2μ)", "E = G(1 + 2μ)"], 1, "E = 2G(1 + μ), and E = 3K(1 − 2μ)."),
  q("som-stress-strain", "The theoretical maximum value of Poisson's ratio for an isotropic material is:", ["0.25", "0.33", "0.5", "1.0"], 2, "K = E/3(1 − 2μ) must be positive, so μ < 0.5."),
  q("som-stress-strain", "A steel rod (E = 200 GPa, α = 12 × 10⁻⁶ /°C) is fully restrained and heated by 50 °C. The stress induced is:", ["60 MPa", "120 MPa", "240 MPa", "12 MPa"], 1, "σ = EαΔT = 200,000 × 12×10⁻⁶ × 50 = 120 MPa (compressive).", "intermediate", "numerical"),
  q("som-sfd-bmd", "A simply supported beam of span 4 m carries a UDL of 20 kN/m. The maximum bending moment is:", ["80 kN·m", "40 kN·m", "20 kN·m", "160 kN·m"], 1, "M = wL²/8 = 20 × 16 / 8 = 40 kN·m.", "beginner", "numerical"),
  q("som-sfd-bmd", "For a cantilever carrying a UDL over its entire length, the BMD is:", ["Rectangular", "Triangular", "Parabolic", "Cubic"], 2, "Under a UDL the SF varies linearly and the BM varies parabolically."),
  q("som-bending-shear", "For a rectangular section, the maximum shear stress is how many times the average shear stress?", ["1.0", "1.33", "1.5", "2.0"], 2, "τmax = 1.5 τavg for a rectangle (4/3 for a circle).", "beginner", "pyq-style"),
  q("som-deflection", "The maximum deflection of a simply supported beam under a UDL w over span L is:", ["wL⁴/8EI", "5wL⁴/384EI", "wL³/48EI", "wL⁴/384EI"], 1, "δmax = 5wL⁴/384EI at midspan (wL⁴/384EI is for a fixed beam)."),
  q("som-torsion", "For the same material, length and weight, a hollow shaft compared to a solid shaft can transmit:", ["Less torque", "Same torque", "More torque", "Zero torque"], 2, "Material placed away from the centre increases J, so a hollow shaft carries more torque for the same weight."),
  q("som-columns", "The effective length of a column fixed at both ends is:", ["2L", "L", "L/√2", "L/2"], 3, "Fixed–fixed: Le = L/2. Fixed–free: 2L. Fixed–hinged: L/√2."),
  q("som-cylinders-springs", "The hoop stress in a thin cylinder of diameter d and thickness t under internal pressure p is:", ["pd/4t", "pd/2t", "pd/t", "2pd/t"], 1, "σh = pd/2t, which is twice the longitudinal stress pd/4t."),

  // ── Structural Analysis ──
  q("sa-determinacy", "The degree of static indeterminacy of a propped cantilever is:", ["0", "1", "2", "3"], 1, "Fixed (3) + roller (1) = 4 reactions, minus 3 equations = 1."),
  q("sa-determinacy", "A plane truss has 9 members, 6 joints and 3 reactions. It is:", ["Unstable", "Determinate", "Indeterminate to degree 1", "Indeterminate to degree 2"], 1, "Ds = m + r − 2j = 9 + 3 − 12 = 0.", "beginner", "numerical"),
  q("sa-trusses", "At an unloaded truss joint with only two non-collinear members, the forces in the members are:", ["Equal and opposite", "Both zero", "Equal tension", "Indeterminate"], 1, "Neither member can balance the other in the perpendicular direction, so both are zero-force members."),
  q("sa-indeterminate", "The fixed-end moment of a fixed beam under a UDL w over span L is:", ["wL²/8", "wL²/12", "wL²/24", "wL²/2"], 1, "FEM = wL²/12 at each end, and the midspan moment is wL²/24."),
  q("sa-indeterminate", "The carry-over factor for a prismatic member with the far end fixed is:", ["0", "1/4", "1/2", "1"], 2, "A moment M applied at the near end induces M/2 at the fixed far end."),
  q("sa-influence-lines", "The Müller-Breslau principle is used to obtain:", ["Deflections", "Influence lines", "Plastic moments", "Bending stresses"], 1, "It gives the shape of the influence line from the deflected shape when the restraint is removed."),
  q("sa-arches-cables", "The horizontal thrust in a three-hinged parabolic arch of span L and rise h carrying a UDL w over the whole span is:", ["wL²/8h", "wL²/4h", "wL/8h", "wL²/16h"], 0, "H = wL²/8h. Under a full-span UDL the bending moment is zero everywhere in the arch.", "intermediate"),

  // ── Construction Materials & Management ──
  q("cmm-cement", "Which compound of cement is responsible for flash set?", ["C₃S", "C₂S", "C₃A", "C₄AF"], 2, "C₃A reacts very quickly with water. Gypsum is added to control it.", "beginner", "pyq-style"),
  q("cmm-cement", "As per IS, the initial setting time of OPC should not be less than:", ["10 minutes", "30 minutes", "60 minutes", "600 minutes"], 1, "Initial setting time is at least 30 min; final setting time is at most 600 min."),
  q("cmm-cement", "The Le Chatelier apparatus is used to test the:", ["Fineness", "Soundness", "Setting time", "Consistency"], 1, "Le Chatelier measures expansion due to free lime (unsoundness). The limit is 10 mm."),
  q("cmm-bricks-stones", "The size of a standard modular brick without mortar is:", ["190 × 90 × 90 mm", "200 × 100 × 100 mm", "230 × 115 × 75 mm", "225 × 110 × 70 mm"], 0, "Actual size is 190 × 90 × 90 mm, nominal (with mortar) 200 × 100 × 100 mm."),
  q("cmm-bricks-stones", "Efflorescence in bricks is caused by:", ["Excess iron oxide", "Soluble salts (alkalis)", "Under-burning", "Excess silica"], 1, "Soluble salts migrate to the surface and leave white deposits when the water evaporates."),
  q("cmm-aggregates-mortar", "Bulking of sand is maximum at a moisture content of about:", ["1–2%", "4–6%", "10–12%", "15–20%"], 1, "Thin water films push the particles apart, with peak bulking near 4–6% moisture. Saturated sand shows no bulking."),
  q("cmm-concrete-technology", "The slump test is used to measure the:", ["Strength of concrete", "Workability of concrete", "Durability of concrete", "Density of concrete"], 1, "Slump measures the consistency/workability of fresh concrete."),
  q("cmm-concrete-technology", "According to Abrams' law, the strength of concrete depends primarily on the:", ["Aggregate size", "Water-cement ratio", "Cement type", "Curing period"], 1, "For fully compacted concrete, strength is inversely related to the w/c ratio."),
  q("cmm-construction-practice", "A bond in which headers and stretchers alternate in every course is:", ["English bond", "Flemish bond", "Stretcher bond", "Header bond"], 1, "Flemish bond alternates headers and stretchers within each course. English bond alternates whole courses."),
  q("cmm-construction-management", "An activity has to = 2, tm = 5 and tp = 14 days. Its PERT expected time is:", ["5 days", "6 days", "7 days", "8 days"], 1, "te = (2 + 4×5 + 14)/6 = 36/6 = 6 days.", "beginner", "numerical"),
  q("cmm-construction-management", "The critical path in a project network is the:", ["Shortest path", "Path with maximum float", "Longest path with zero total float", "Path with most activities"], 2, "The critical path is the longest path, and its activities have zero total float."),
  q("cmm-timber-misc", "The main purpose of seasoning timber is to:", ["Increase its weight", "Reduce its moisture content", "Change its colour", "Increase knots"], 1, "Seasoning removes sap and moisture, which improves strength, durability and dimensional stability."),

  // ── Estimating ──
  q("ecv-measurement", "The unit of measurement for plastering is:", ["m", "m²", "m³", "Quintal"], 1, "Plastering, pointing and painting are measured in m²."),
  q("ecv-measurement", "Earthwork in excavation is measured in:", ["m²", "m³", "Running metre", "Tonnes"], 1, "Earthwork is a volume item, measured in m³."),
  q("ecv-estimates", "The most accurate type of estimate is the:", ["Plinth area estimate", "Cube rate estimate", "Detailed estimate", "Service unit estimate"], 2, "A detailed estimate computes the quantity of every item from drawings and applies rates."),
  q("ecv-valuation", "The value of a property at the end of its useful life, without being dismantled, is the:", ["Scrap value", "Salvage value", "Book value", "Market value"], 1, "Salvage value is without dismantling. Scrap value is the value of dismantled materials."),
  q("ecv-valuation", "A building costs ₹5,00,000, has a scrap value of ₹50,000 and a life of 30 years. The annual straight-line depreciation is:", ["₹15,000", "₹16,667", "₹18,000", "₹13,500"], 0, "D = (5,00,000 − 50,000)/30 = ₹15,000.", "beginner", "numerical"),
  q("ecv-rate-analysis", "In rate analysis, the contractor's profit is usually taken as about:", ["2%", "5%", "10%", "25%"], 2, "Contractor's profit is typically taken as about 10% of the total cost of materials and labour."),

  // ── Concrete Structures ──
  q("rcc-flexure", "As per IS 456, xu,max/d for Fe 415 steel is:", ["0.53", "0.48", "0.46", "0.43"], 1, "The values are 0.53 (Fe 250), 0.48 (Fe 415) and 0.46 (Fe 500).", "beginner", "pyq-style"),
  q("rcc-flexure", "The maximum compressive strain in concrete in flexure, as per IS 456 LSM, is:", ["0.002", "0.0035", "0.0025", "0.005"], 1, "0.0035 in flexure, and 0.002 in axial compression."),
  q("rcc-design-philosophy", "The partial safety factor for steel in the limit state of collapse is:", ["1.0", "1.15", "1.5", "1.25"], 1, "γs = 1.15 and γc = 1.5."),
  q("rcc-design-philosophy", "As per IS 456, the short-term modulus of elasticity of concrete is:", ["5000√fck", "5700√fck", "0.7√fck", "1000 fck"], 0, "Ec = 5000√fck MPa. 0.7√fck is the flexural strength."),
  q("rcc-design-philosophy", "The nominal cover for 'moderate' exposure as per IS 456 is:", ["20 mm", "30 mm", "45 mm", "50 mm"], 1, "Mild 20, moderate 30, severe 45, very severe 50, extreme 75 mm."),
  q("rcc-slabs", "The basic span-to-effective-depth ratio for a simply supported beam/slab (span ≤ 10 m) is:", ["7", "20", "26", "35"], 1, "Cantilever 7, simply supported 20, continuous 26."),
  q("rcc-slabs", "The minimum reinforcement in a slab using HYSD bars is:", ["0.12% of gross area", "0.15% of gross area", "0.8% of gross area", "0.3% of gross area"], 0, "0.12% for HYSD bars and 0.15% for mild steel."),
  q("rcc-columns-footings", "The minimum longitudinal reinforcement in an RCC column is:", ["0.4%", "0.8%", "1.5%", "4%"], 1, "Minimum is 0.8% and maximum is 4% of gross area (6% including laps)."),
  q("rcc-prestressed", "Loss of prestress due to friction occurs in:", ["Pre-tensioned members only", "Post-tensioned members", "Both equally", "Neither"], 1, "Friction loss happens as tendons are stressed through ducts, which only applies to post-tensioning."),

  // ── Steel Structures ──
  q("steel-bolted", "As per IS 800:2007, the minimum pitch of bolts is:", ["2.0d", "2.5d", "3.0d", "1.5d"], 1, "The minimum pitch is 2.5 times the nominal bolt diameter."),
  q("steel-bolted", "HSFG bolts transfer load primarily by:", ["Bearing", "Shear of bolt shank", "Friction between plates", "Tension in plates"], 2, "Pre-tensioned HSFG bolts clamp the plates together, and friction transfers the load."),
  q("steel-basics", "The partial safety factor γm0 (resistance governed by yielding) in IS 800:2007 is:", ["1.00", "1.10", "1.25", "1.50"], 1, "γm0 = 1.10 and γm1 = 1.25."),
  q("steel-welded", "The effective throat thickness of a 90° fillet weld of size s is:", ["0.5s", "0.7s", "s", "1.4s"], 1, "tt = K·s with K = 0.7 for a 90° fillet."),
  q("steel-tension", "The maximum slenderness ratio for a tension member (other than pre-tensioned) as per IS 800 is:", ["180", "250", "350", "400"], 3, "IS 800 Table 3 gives 400 for tension members (other than pre-tensioned)."),
  q("steel-compression", "The maximum slenderness ratio for a member carrying compressive loads from dead and imposed loads is:", ["180", "250", "350", "400"], 0, "λ ≤ 180 for members carrying dead and imposed compressive loads."),
  q("steel-plastic-analysis", "The shape factor of a rectangular section is:", ["1.12", "1.5", "1.7", "2.0"], 1, "Zp/Ze = (bd²/4)/(bd²/6) = 1.5."),

  // ── Surveying ──
  q("sur-levelling", "The combined correction for curvature and refraction (d in km) is:", ["0.0785 d², additive", "0.0673 d², subtractive", "0.0112 d², subtractive", "0.0673 d², additive"], 1, "Curvature (0.0785 d²) minus refraction (0.0112 d²) gives 0.0673 d², which is subtractive.", "beginner", "pyq-style"),
  q("sur-levelling", "Which method of reducing levels also checks the intermediate sights?", ["Height of instrument", "Rise and fall", "Both", "Neither"], 1, "Rise-and-fall uses every reading in the rise/fall computation, so it checks intermediate sights."),
  q("sur-levelling", "BS on a BM of RL 100.000 m is 1.500 m and the next FS is 2.000 m. The RL of the FS point is:", ["99.500 m", "100.500 m", "103.500 m", "98.500 m"], 0, "HI = 100 + 1.5 = 101.5, so RL = 101.5 − 2.0 = 99.500 m.", "beginner", "numerical"),
  q("sur-compass", "A line has a whole-circle bearing of 210°. Its reduced bearing is:", ["N30°E", "S30°W", "S60°W", "N30°W"], 1, "210° lies in the third quadrant: 210 − 180 = 30, so S30°W."),
  q("sur-compass", "The fore bearing of a line is 60°. Its back bearing is:", ["120°", "240°", "300°", "60°"], 1, "BB = FB ± 180° = 240°."),
  q("sur-chain", "The correction for sag is always:", ["Positive", "Negative", "Zero", "Positive or negative"], 1, "A sagging tape reads too long, so the correction is always negative."),
  q("sur-plane-table", "The three-point problem arises in:", ["Chain surveying", "Plane table surveying (resection)", "Levelling", "Tacheometry"], 1, "It locates the station on the plane table from three known points (resection)."),
  q("sur-theodolite", "The Bowditch rule is used to balance a traverse when:", ["Angular measurements are more precise", "Linear and angular measurements are equally precise", "Linear measurements are more precise", "Only bearings are measured"], 1, "Bowditch (compass) rule: equal precision. Transit rule: angles more precise."),
  q("sur-tacheometry-curves", "The multiplying constant of a tacheometer is usually kept as:", ["10", "50", "100", "1000"], 2, "f/i = 100, which makes the stadia computation simple."),

  // ── Soil Mechanics ──
  q("soil-phase-relations", "A saturated soil has w = 25% and G = 2.68. Its void ratio is:", ["0.25", "0.67", "0.54", "1.07"], 1, "e = wG/S = 0.25 × 2.68 / 1 = 0.67.", "beginner", "numerical"),
  q("soil-phase-relations", "Porosity n in terms of void ratio e is:", ["e/(1 − e)", "e/(1 + e)", "(1 + e)/e", "1 − e"], 1, "n = e/(1 + e)."),
  q("soil-classification", "A soil has LL = 45% and PL = 25%. Its plasticity index is:", ["70%", "20%", "1.8", "45%"], 1, "PI = LL − PL = 20%."),
  q("soil-classification", "For a sand to be well graded, Cu should be greater than:", ["2", "4", "6", "10"], 2, "Well-graded sand needs Cu > 6 (gravel: Cu > 4) and 1 ≤ Cc ≤ 3."),
  q("soil-permeability", "The falling-head permeability test is suitable for:", ["Coarse gravel", "Clean sand", "Fine-grained soils of low permeability", "Boulders"], 2, "Constant head suits coarse soils; falling head suits fine soils."),
  q("soil-permeability", "For G = 2.65 and e = 0.65, the critical hydraulic gradient is:", ["0.65", "1.0", "1.65", "2.65"], 1, "ic = (G − 1)/(1 + e) = 1.65/1.65 = 1.0.", "intermediate", "numerical"),
  q("soil-compaction", "As compactive effort increases, the OMC:", ["Increases", "Decreases", "Remains the same", "First increases then decreases"], 1, "Higher compactive effort raises MDD and lowers OMC."),
  q("soil-shear-strength", "A saturated clay has an unconfined compressive strength of 100 kPa. Its undrained cohesion is:", ["100 kPa", "50 kPa", "200 kPa", "25 kPa"], 1, "cu = qu/2 = 50 kPa (φu = 0)."),
  q("soil-earth-pressure", "For φ = 30°, Rankine's coefficient of active earth pressure is:", ["1/3", "3", "1/2", "√3"], 0, "Ka = (1 − sin30°)/(1 + sin30°) = 0.5/1.5 = 1/3. Kp = 3."),
  q("soil-foundations", "The SPT N-value is the number of blows required for:", ["The first 150 mm", "The last 300 mm of a 450 mm drive", "The full 450 mm", "Any 300 mm"], 1, "The first 150 mm is the seating drive. N counts the blows for the next 300 mm."),

  // ── Fluid Mechanics ──
  q("fm-properties", "Capillary rise in a tube is:", ["Directly proportional to diameter", "Inversely proportional to diameter", "Independent of diameter", "Proportional to diameter squared"], 1, "h = 4σcosθ/(ρgd), so h ∝ 1/d."),
  q("fm-properties", "The SI unit of dynamic viscosity is:", ["m²/s", "N·s/m²", "N/m", "Stokes"], 1, "μ is in N·s/m² (Pa·s). Kinematic viscosity is in m²/s."),
  q("fm-statics", "For a vertical plane surface submerged in a liquid, the centre of pressure lies:", ["At the centroid", "Above the centroid", "Below the centroid", "At the free surface"], 2, "h_cp = h̄ + I_G/(Ah̄) > h̄, so it lies below the centroid."),
  q("fm-statics", "A floating body is in stable equilibrium when the metacentre is:", ["Below the centre of gravity", "Above the centre of gravity", "At the centre of buoyancy", "At the centre of gravity"], 1, "Stable when GM > 0, i.e. M is above G."),
  q("fm-dynamics", "The coefficient of discharge of a venturimeter is typically:", ["0.60–0.65", "0.70–0.80", "0.95–0.98", "1.0–1.2"], 2, "Gradual contraction and expansion keep losses low, so Cd is 0.95–0.98."),
  q("fm-dynamics", "A Pitot tube is used to measure:", ["Discharge in a pipe", "Velocity at a point", "Pressure difference across a pump", "Viscosity"], 1, "It measures stagnation pressure, from which V = √(2gh) at a point."),
  q("fm-pipe-flow", "For laminar flow in a pipe with Re = 1600, the Darcy friction factor is:", ["0.016", "0.04", "0.064", "0.4"], 1, "f = 64/Re = 64/1600 = 0.04.", "beginner", "numerical"),
  q("fm-pipe-flow", "Flow in a circular pipe is generally laminar when the Reynolds number is below:", ["500", "2000", "4000", "10,000"], 1, "Re < 2000: laminar. 2000–4000: transition. > 4000: turbulent."),
  q("fm-kinematics", "The continuity equation is based on the principle of conservation of:", ["Energy", "Momentum", "Mass", "Force"], 2, "Continuity states mass in = mass out (A₁V₁ = A₂V₂ for incompressible flow)."),
  q("fm-dimensional-analysis", "Model studies of spillways and open channels are based on:", ["Reynolds model law", "Froude model law", "Euler model law", "Mach model law"], 1, "Gravity dominates free-surface flow, so Froude similarity is used."),

  // ── Hydraulics ──
  q("hyd-open-channel", "The most economical rectangular channel section has:", ["b = y", "b = 2y", "b = 3y", "b = y/2"], 1, "Minimum wetted perimeter gives b = 2y and R = y/2."),
  q("hyd-open-channel", "The critical depth in a rectangular channel carrying q = 1 m³/s per m is about:", ["0.467 m", "0.319 m", "1.0 m", "0.70 m"], 0, "yc = (q²/g)^(1/3) = (1/9.81)^(1/3) = 0.467 m.", "intermediate", "numerical"),
  q("hyd-open-channel", "Flow with a Froude number greater than 1 is:", ["Subcritical", "Critical", "Supercritical", "Laminar"], 2, "Fr > 1 is supercritical (rapid) flow."),
  q("hyd-jump-gvf", "A hydraulic jump forms when flow changes from:", ["Subcritical to supercritical", "Supercritical to subcritical", "Laminar to turbulent", "Uniform to non-uniform"], 1, "A jump forms when supercritical flow meets subcritical flow, and energy is dissipated."),
  q("hyd-orifices-notches", "The discharge over a triangular (V) notch is proportional to:", ["H^(1/2)", "H^(3/2)", "H^(5/2)", "H²"], 2, "Q = (8/15) Cd √(2g) tan(θ/2) H^(5/2)."),
  q("hyd-machines", "A Pelton wheel is a:", ["Reaction turbine for low head", "Impulse turbine for high head", "Mixed-flow turbine", "Axial-flow pump"], 1, "Pelton is an impulse (tangential flow) turbine for high heads."),
  q("hyd-machines", "A Kaplan turbine is best suited for:", ["High head, low discharge", "Low head, high discharge", "Medium head, medium discharge", "Very high head"], 1, "Kaplan is an axial-flow reaction turbine for low heads and large discharges."),

  // ── Hydrology ──
  q("hydro-precipitation", "The Thiessen polygon method is used to:", ["Measure evaporation", "Compute mean areal rainfall", "Find infiltration", "Separate base flow"], 1, "It weights each gauge's rainfall by the area of its polygon."),
  q("hydro-precipitation", "The Symons rain gauge is a:", ["Recording gauge", "Non-recording gauge", "Tipping bucket gauge", "Radar gauge"], 1, "Symons (the IMD standard gauge) is non-recording."),
  q("hydro-runoff", "For C = 0.6, I = 30 mm/h and A = 1.8 km², the peak runoff by the rational method is:", ["9 m³/s", "32.4 m³/s", "3 m³/s", "90 m³/s"], 0, "Q = CIA/3.6 = 0.6 × 30 × 1.8 / 3.6 = 9 m³/s.", "beginner", "numerical"),
  q("hydro-runoff", "A unit hydrograph represents direct runoff from an effective rainfall of:", ["1 mm", "1 cm", "10 cm", "1 m"], 1, "A UH corresponds to 1 cm of effective rainfall of a specified duration."),
  q("hydro-abstractions", "A 4-hour storm gives 8 cm of rain and 3.2 cm of runoff (all intensities above φ). The φ-index is:", ["0.8 cm/h", "1.2 cm/h", "2.0 cm/h", "0.4 cm/h"], 1, "φ = (8 − 3.2)/4 = 1.2 cm/h.", "intermediate", "numerical"),
  q("hydro-floods-groundwater", "An aquifer confined between two impermeable layers is called:", ["Unconfined aquifer", "Perched aquifer", "Confined (artesian) aquifer", "Aquiclude"], 2, "A confined aquifer is under pressure between aquicludes."),

  // ── Irrigation ──
  q("irr-water-requirement", "With a base period of 120 days and a duty of 864 ha/cumec, the delta is:", ["0.6 m", "1.2 m", "1.0 m", "2.4 m"], 1, "Δ = 8.64B/D = 8.64 × 120 / 864 = 1.2 m.", "beginner", "numerical"),
  q("irr-water-requirement", "Wheat is a:", ["Kharif crop", "Rabi crop", "Zaid crop", "Perennial crop"], 1, "Wheat is sown in October–November and harvested in March–April, so it is a rabi crop."),
  q("irr-water-requirement", "Along a canal system, duty is highest:", ["At the head of the main canal", "At the head of the branch canal", "At the field (outlet)", "Equal everywhere"], 2, "Transit losses reduce duty upstream, so duty is highest at the field."),
  q("irr-canals", "According to Lacey, the wetted perimeter of a regime channel is:", ["4.75√Q", "2.5√Q", "0.55√Q", "4.75Q"], 0, "P = 4.75√Q (Q in cumec, P in m)."),
  q("irr-headworks-dams", "Khosla's theory is used in the design of:", ["Earth dams", "Weirs and barrages on permeable foundations", "Canal lining", "Cross-drainage works only"], 1, "Khosla's method of independent variables gives uplift pressures under weirs on permeable soil."),
  q("irr-cross-drainage", "When a canal is carried over a drain and the drain's HFL is well below the canal trough, the structure is a(n):", ["Super passage", "Aqueduct", "Level crossing", "Canal syphon"], 1, "An aqueduct carries the canal over the drain with free flow beneath."),

  // ── Water & Wastewater ──
  q("env-water-demand", "As per CPHEEO, the per capita water supply for cities with piped supply and existing/planned sewerage is:", ["70 lpcd", "100 lpcd", "135 lpcd", "200 lpcd"], 2, "The norms are 70 (no sewerage), 135 (with sewerage) and 150 (metro/mega cities)."),
  q("env-water-demand", "The geometric increase method of population forecasting is best suited to:", ["Old, saturated cities", "Young, rapidly growing cities", "Cities with declining population", "Any city"], 1, "Constant percentage growth suits young cities. It overestimates for mature ones."),
  q("env-water-quality", "The acceptable limit of total dissolved solids in drinking water as per IS 10500 is:", ["250 mg/L", "500 mg/L", "1000 mg/L", "2000 mg/L"], 1, "The acceptable limit is 500 mg/L; the permissible limit with no alternate source is 2000 mg/L."),
  q("env-water-quality", "The MPN test is used to estimate:", ["Hardness", "Coliform bacteria", "Turbidity", "Dissolved oxygen"], 1, "Most Probable Number estimates coliforms through multiple-tube fermentation."),
  q("env-water-treatment", "Alum is used in water treatment as a:", ["Disinfectant", "Coagulant", "Softener", "Oxidant"], 1, "Alum forms Al(OH)₃ floc, which destabilises colloids."),
  q("env-water-treatment", "A slow sand filter removes bacteria mainly through:", ["Straining only", "Biological action in the schmutzdecke", "Chemical precipitation", "Adsorption on gravel"], 1, "The biological layer (schmutzdecke) on top of the sand removes most bacteria."),
  q("env-wastewater-characteristics", "With a deoxygenation constant of 0.1/day (base 10), BOD₅ as a fraction of ultimate BOD is about:", ["0.50", "0.68", "0.80", "0.95"], 1, "BOD₅/L₀ = 1 − 10^(−0.5) = 1 − 0.316 = 0.684.", "intermediate", "numerical"),
  q("env-sewerage-treatment", "The activated sludge process is a:", ["Preliminary treatment", "Primary treatment", "Secondary (biological) treatment", "Tertiary treatment"], 2, "ASP is aerobic suspended-growth biological (secondary) treatment."),
  q("env-distribution", "The main advantage of a grid-iron distribution system is:", ["Lowest pipe cost", "No dead ends; water circulates freely", "Simplest design", "Fewer valves"], 1, "Interconnected pipes avoid stagnation, and supply continues during repairs."),

  // ── Air Pollution ──
  q("ap-standards-meteorology", "The plume type most favourable for dispersion (inversion below, unstable above) is:", ["Fanning", "Fumigation", "Lofting", "Looping"], 2, "Lofting: the inversion below stops downward mixing, so pollutants disperse upward."),
  q("ap-standards-meteorology", "A fanning plume occurs under:", ["Super-adiabatic conditions", "Neutral conditions", "Strong inversion", "Unstable below, inversion above"], 2, "In a strong inversion, vertical mixing is suppressed and the plume spreads horizontally."),
  q("ap-standards-meteorology", "The dry adiabatic lapse rate is approximately:", ["6.5 °C/km", "9.8 °C/km", "1 °C/km", "15 °C/km"], 1, "DALR ≈ 9.8 °C/km (about 1 °C per 100 m)."),
  q("ap-control", "Electrostatic precipitators are especially efficient for removing:", ["Large particles > 50 µm", "Fine particulates including sub-micron", "Gaseous SO₂", "Odours"], 1, "ESPs reach > 99% efficiency even for fine particles."),
  q("ap-sources-effects", "Which of these is a secondary air pollutant?", ["SO₂", "CO", "Ozone (O₃)", "Particulate lead"], 2, "Ground-level ozone forms through photochemical reactions of NOx and VOCs."),

  // ── Municipal Solid Waste ──
  q("msw-collection", "Under the SWM Rules 2016, waste must be segregated at source into how many streams?", ["Two", "Three", "Four", "Five"], 1, "The three streams are biodegradable, non-biodegradable and domestic hazardous."),
  q("msw-processing-disposal", "The optimum C/N ratio for composting is about:", ["5–10", "25–30", "50–60", "100"], 1, "A C/N ratio of about 25–30 gives the fastest decomposition."),
  q("msw-processing-disposal", "Landfill gas consists mainly of:", ["Nitrogen and oxygen", "Methane and carbon dioxide", "Hydrogen sulphide", "Carbon monoxide"], 1, "Anaerobic decomposition produces roughly 50–60% CH₄ and 40–50% CO₂."),
  q("msw-generation", "Indian municipal solid waste typically has a high proportion of:", ["Plastics", "Metals", "Organic/biodegradable matter", "Glass"], 2, "A large organic fraction with high moisture favours composting and biomethanation."),

  // ── Transportation ──
  q("tr-geometric-design", "The total reaction time assumed by IRC for computing SSD is:", ["1.5 s", "2.0 s", "2.5 s", "3.0 s"], 2, "IRC adopts 2.5 s for perception and brake reaction."),
  q("tr-geometric-design", "The maximum superelevation for plain and rolling terrain as per IRC is:", ["4%", "7%", "10%", "15%"], 1, "7% for plain/rolling and snow-bound roads; 10% for hilly roads not bound by snow."),
  q("tr-geometric-design", "The ruling minimum radius for V = 80 km/h, e = 0.07 and f = 0.15 is about:", ["229 m", "180 m", "320 m", "504 m"], 0, "R = V²/127(e + f) = 6400/(127 × 0.22) = 229 m.", "intermediate", "numerical"),
  q("tr-highway-planning", "The Jayakar Committee for road development in India was appointed in:", ["1927", "1943", "1961", "1981"], 0, "The Jayakar Committee (1927) led to the Central Road Fund (1929) and IRC (1934)."),
  q("tr-highway-planning", "The Nagpur Road Plan (1943) assumed which road pattern?", ["Rectangular", "Radial", "Star and grid", "Hexagonal"], 2, "The Nagpur Plan used the star-and-grid pattern."),
  q("tr-highway-materials", "The Los Angeles abrasion test on aggregates measures:", ["Toughness", "Hardness (resistance to wear)", "Shape", "Specific gravity"], 1, "LA abrasion measures resistance to wear (hardness). The impact test measures toughness."),
  q("tr-railways", "The width of broad gauge in India is:", ["1000 mm", "1435 mm", "1676 mm", "762 mm"], 2, "BG = 1676 mm, MG = 1000 mm, NG = 762/610 mm."),

  // ── Pavements ──
  q("pav-types", "The standard axle load used in Indian flexible pavement design is:", ["40 kN", "80 kN", "100 kN", "160 kN"], 1, "The standard axle is an 80 kN single axle with dual wheels."),
  q("pav-types", "The standard load in the CBR test at 2.5 mm penetration is:", ["1370 kg", "2055 kg", "1000 kg", "2500 kg"], 0, "1370 kg at 2.5 mm and 2055 kg at 5.0 mm."),
  q("pav-types", "By the fourth-power law, one 120 kN axle is equivalent to about how many 80 kN standard axles?", ["1.5", "2.25", "3.4", "5.06"], 3, "(120/80)⁴ = 1.5⁴ = 5.06.", "intermediate", "numerical"),
  q("pav-rigid-design", "The radius of relative stiffness of a concrete slab does NOT depend on the:", ["Slab thickness", "Modulus of subgrade reaction", "Wheel load", "Modulus of elasticity of concrete"], 2, "l = [Eh³/(12(1 − μ²)k)]^(1/4), which does not include the wheel load."),
  q("pav-construction-maintenance", "A tack coat is applied:", ["On a porous granular base", "Over an existing bituminous surface before overlaying", "On the subgrade", "After the final surface course"], 1, "A tack coat bonds two bituminous layers. A prime coat is used on porous granular bases."),
  q("pav-construction-maintenance", "Rutting is a type of failure associated mainly with:", ["Rigid pavements", "Flexible pavements", "Railway tracks", "Bridges"], 1, "Rutting is permanent deformation in the wheel paths of flexible pavements."),

  // ── Traffic ──
  q("te-flow-theory", "If density is 40 veh/km and space-mean speed is 50 km/h, the flow is:", ["90 veh/h", "1250 veh/h", "2000 veh/h", "800 veh/h"], 2, "q = kv = 40 × 50 = 2000 veh/h.", "beginner", "numerical"),
  q("te-flow-theory", "In the Greenshields model, with vf = 60 km/h and kj = 160 veh/km, the maximum flow is:", ["9600 veh/h", "2400 veh/h", "4800 veh/h", "1200 veh/h"], 1, "qmax = vf·kj/4 = 60 × 160 / 4 = 2400 veh/h.", "intermediate", "numerical"),
  q("te-control", "With total lost time L = 12 s and Y = 0.6, Webster's optimum cycle length is:", ["45 s", "57.5 s", "60 s", "30 s"], 1, "C₀ = (1.5 × 12 + 5)/(1 − 0.6) = 23/0.4 = 57.5 s.", "intermediate", "numerical"),
  q("te-control", "The shape of a STOP sign is:", ["Circular", "Triangular", "Octagonal", "Rectangular"], 2, "STOP is octagonal and GIVE WAY is an inverted triangle."),
  q("te-studies", "The 85th percentile speed from a spot speed study is used to set:", ["Minimum speed limit", "Upper (maximum) speed limit", "Design speed of rural roads", "Signal cycle"], 1, "The 85th percentile speed is used for the safe upper speed limit; the 15th percentile for the minimum."),
  q("te-studies", "The PCU value of a passenger car is:", ["0.5", "1.0", "2.0", "3.0"], 1, "The passenger car is the reference vehicle, so PCU = 1."),
];
