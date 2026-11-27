import type { ReactNode } from "react";
import type { Lang } from "@/lib/types";

// Original, bilingual engineering diagrams as inline SVG (sharp at any size, print-friendly, no images to host).
// Embed in lesson Markdown with a fenced block:   ```diagram
//                                                 sfd-bmd-ss-udl
//                                                 ```

type L = { en: string; hi: string };
const tx = (l: L, lang: Lang) => (lang === "hi" ? l.hi : l.en);

const ink = "#0f172a";
const teal = "#0f766e";
const rose = "#be123c";
const amber = "#b45309";
const muted = "#64748b";

function Frame({ title, caption, lang, children, h = 260 }: { title: L; caption?: L; lang: Lang; children: ReactNode; h?: number }) {
  return (
    <figure className="my-4 rounded-xl border border-slate-200 bg-white p-3">
      <svg viewBox={`0 0 560 ${h}`} role="img" aria-label={tx(title, lang)} className="h-auto w-full" fontFamily="var(--font-sans)" fontSize="13">
        {children}
      </svg>
      <figcaption className="mt-1 text-center text-xs text-slate-500">
        <strong className="text-slate-700">{tx(title, lang)}</strong>
        {caption && <> — {tx(caption, lang)}</>}
      </figcaption>
    </figure>
  );
}

const Arrow = ({ x1, y1, x2, y2, c = ink }: { x1: number; y1: number; x2: number; y2: number; c?: string }) => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const s = 7;
  return (
    <g stroke={c} fill={c}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth="1.6" />
      <path d={`M${x2},${y2} L${x2 - s * Math.cos(a - 0.4)},${y2 - s * Math.sin(a - 0.4)} L${x2 - s * Math.cos(a + 0.4)},${y2 - s * Math.sin(a + 0.4)} Z`} stroke="none" />
    </g>
  );
};

const Pin = ({ x, y }: { x: number; y: number }) => <path d={`M${x},${y} l-10,16 h20 Z`} fill="none" stroke={ink} strokeWidth="1.5" />;
const Roller = ({ x, y }: { x: number; y: number }) => (
  <g fill="none" stroke={ink} strokeWidth="1.5"><path d={`M${x},${y} l-10,13 h20 Z`} /><circle cx={x - 6} cy={y + 17} r="3" /><circle cx={x + 6} cy={y + 17} r="3" /></g>
);

// ─────────────────────────── Diagrams ───────────────────────────

function SfdBmdSsUdl({ lang }: { lang: Lang }) {
  const x0 = 80, x1 = 480, mid = 280;
  return (
    <Frame lang={lang} h={330} title={{ en: "Simply supported beam with UDL: SFD and BMD", hi: "समवितरित भार (UDL) वाली शुद्धालंबित धरन: SFD एवं BMD" }} caption={{ en: "SF is linear and zero at mid-span; BM is parabolic, maximum wL²/8 at mid-span", hi: "अपरूपण बल रैखिक व मध्य में शून्य; बंकन आघूर्ण परवलयिक, मध्य में अधिकतम wL²/8" }}>
      {/* loading */}
      {Array.from({ length: 11 }, (_, i) => <Arrow key={i} x1={x0 + i * 40} y1={22} x2={x0 + i * 40} y2={46} c={teal} />)}
      <line x1={x0} y1={22} x2={x1} y2={22} stroke={teal} strokeWidth="1.6" />
      <text x={mid} y={15} textAnchor="middle" fill={teal}>w / m</text>
      <rect x={x0} y={48} width={x1 - x0} height={10} fill="#e2e8f0" stroke={ink} />
      <Pin x={x0} y={58} />
      <Roller x={x1} y={58} />
      <text x={x0} y={98} textAnchor="middle">R = wL/2</text>
      <text x={x1} y={98} textAnchor="middle">R = wL/2</text>
      {/* SFD */}
      <text x={18} y={160} fill={muted}>SFD</text>
      <line x1={x0} y1={160} x2={x1} y2={160} stroke={muted} />
      <path d={`M${x0},160 L${x0},120 L${x1},200 L${x1},160`} fill="rgba(15,118,110,0.12)" stroke={teal} strokeWidth="1.8" />
      <text x={x0 + 6} y={116} fill={teal}>+wL/2</text>
      <text x={x1 - 6} y={214} textAnchor="end" fill={teal}>−wL/2</text>
      {/* BMD */}
      <text x={18} y={240} fill={muted}>BMD</text>
      <line x1={x0} y1={240} x2={x1} y2={240} stroke={muted} />
      <path d={`M${x0},240 Q${mid},360 ${x1},240`} fill="rgba(190,18,60,0.10)" stroke={rose} strokeWidth="1.8" />
      <line x1={mid} y1={240} x2={mid} y2={300} stroke={rose} strokeDasharray="4 3" />
      <text x={mid + 8} y={316} fill={rose}>M max = wL²/8</text>
    </Frame>
  );
}

function SfdBmdCantileverPoint({ lang }: { lang: Lang }) {
  const x0 = 100, x1 = 460;
  return (
    <Frame lang={lang} h={300} title={{ en: "Cantilever with point load W at the free end", hi: "मुक्त सिरे पर बिंदु भार W वाली कैंटिलीवर" }} caption={{ en: "SF is constant = W; BM varies linearly from 0 at the free end to WL at the fixed end (hogging)", hi: "अपरूपण बल स्थिर = W; बंकन आघूर्ण मुक्त सिरे पर 0 से आबद्ध सिरे पर WL तक रैखिक (हॉगिंग)" }}>
      <rect x={x0 - 14} y={30} width={14} height={60} fill="url(#hatch)" stroke={ink} />
      <defs><pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke={muted} /></pattern></defs>
      <rect x={x0} y={55} width={x1 - x0} height={10} fill="#e2e8f0" stroke={ink} />
      <Arrow x1={x1} y1={10} x2={x1} y2={52} c={teal} />
      <text x={x1 + 8} y={24} fill={teal}>W</text>
      <text x={(x0 + x1) / 2} y={90} textAnchor="middle" fill={muted}>L</text>
      <text x={18} y={150} fill={muted}>SFD</text>
      <line x1={x0} y1={150} x2={x1} y2={150} stroke={muted} />
      <rect x={x0} y={120} width={x1 - x0} height={30} fill="rgba(15,118,110,0.12)" stroke={teal} strokeWidth="1.8" />
      <text x={(x0 + x1) / 2} y={114} textAnchor="middle" fill={teal}>W</text>
      <text x={18} y={220} fill={muted}>BMD</text>
      <line x1={x0} y1={210} x2={x1} y2={210} stroke={muted} />
      <path d={`M${x0},210 L${x0},280 L${x1},210 Z`} fill="rgba(190,18,60,0.10)" stroke={rose} strokeWidth="1.8" />
      <text x={x0 + 8} y={274} fill={rose}>−WL</text>
    </Frame>
  );
}

function StressStrainMildSteel({ lang }: { lang: Lang }) {
  const pts: [number, number, L][] = [
    [140, 120, { en: "A: limit of proportionality", hi: "A: आनुपातिकता सीमा" }],
    [152, 108, { en: "B: elastic limit", hi: "B: प्रत्यास्थ सीमा" }],
    [165, 96, { en: "C: upper yield point", hi: "C: ऊपरी पराभव बिंदु" }],
    [185, 112, { en: "D: lower yield point", hi: "D: निचला पराभव बिंदु" }],
    [380, 40, { en: "E: ultimate stress", hi: "E: चरम प्रतिबल" }],
    [470, 80, { en: "F: breaking (rupture) point", hi: "F: भंजन बिंदु" }],
  ];
  return (
    <Frame lang={lang} h={250} title={{ en: "Stress–strain curve of mild steel", hi: "मृदु इस्पात का प्रतिबल–विकृति वक्र" }} caption={{ en: "Hooke's law holds up to A; slope of OA = E", hi: "A तक हुक का नियम लागू; OA की ढलान = E" }}>
      <Arrow x1={60} y1={220} x2={530} y2={220} />
      <Arrow x1={60} y1={220} x2={60} y2={15} />
      <text x={520} y={238} textAnchor="end">{lang === "hi" ? "विकृति ε" : "Strain ε"}</text>
      <text x={68} y={22}>{lang === "hi" ? "प्रतिबल σ" : "Stress σ"}</text>
      <path d="M60,220 L140,120 L152,108 L165,96 L185,112 L240,110 Q300,40 380,40 Q440,45 470,80" fill="none" stroke={teal} strokeWidth="2.2" />
      {pts.map(([x, y, l], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="3.5" fill={rose} />
          <text x={i < 4 ? 250 : x - 4} y={i < 4 ? 140 + i * 18 : y - 10} fontSize="11.5" fill={ink} textAnchor={i < 4 ? "start" : "middle"}>{tx(l, lang)}</text>
        </g>
      ))}
      <text x={92} y={185} fill={muted} fontSize="11.5">{lang === "hi" ? "ढलान = E" : "slope = E"}</text>
    </Frame>
  );
}

function SoilThreePhase({ lang }: { lang: Lang }) {
  const rows: [number, number, string, L, L][] = [
    [30, 50, "#f1f5f9", { en: "Air", hi: "वायु" }, { en: "Va", hi: "Va" }],
    [80, 60, "#dbeafe", { en: "Water", hi: "जल" }, { en: "Vw, Ww", hi: "Vw, Ww" }],
    [140, 90, "#fde68a", { en: "Solids", hi: "ठोस" }, { en: "Vs, Ws", hi: "Vs, Ws" }],
  ];
  return (
    <Frame lang={lang} h={260} title={{ en: "Three-phase diagram of soil", hi: "मृदा का त्रि-प्रावस्था आरेख" }} caption={{ en: "Volumes on the left, weights on the right; Vv = Va + Vw", hi: "बाईं ओर आयतन, दाईं ओर भार; Vv = Va + Vw" }}>
      {rows.map(([y, h, fill, name, sym], i) => (
        <g key={i}>
          <rect x={200} y={y} width={160} height={h} fill={fill} stroke={ink} />
          <text x={280} y={y + h / 2 + 4} textAnchor="middle" fontWeight="600">{tx(name, lang)}</text>
          <text x={378} y={y + h / 2 + 4}>{tx(sym, lang)}</text>
        </g>
      ))}
      <line x1={170} y1={30} x2={170} y2={140} stroke={teal} /><text x={160} y={90} textAnchor="end" fill={teal}>Vv</text>
      <line x1={140} y1={30} x2={140} y2={230} stroke={amber} /><text x={130} y={135} textAnchor="end" fill={amber}>V</text>
      <text x={280} y={250} textAnchor="middle" fill={muted} fontSize="12">e = Vv/Vs · n = Vv/V · w = Ww/Ws · S = Vw/Vv · Se = wG</text>
    </Frame>
  );
}

function LsmStressBlock({ lang }: { lang: Lang }) {
  return (
    <Frame lang={lang} h={270} title={{ en: "IS 456 limit-state stress block (singly reinforced beam)", hi: "IS 456 सीमा-अवस्था प्रतिबल ब्लॉक (एकल प्रबलित धरन)" }} caption={{ en: "C = 0.36 fck·b·xu acts 0.42xu below the top; T = 0.87 fy·Ast", hi: "C = 0.36 fck·b·xu, शीर्ष से 0.42xu नीचे; T = 0.87 fy·Ast" }}>
      <rect x={50} y={20} width={90} height={200} fill="#e2e8f0" stroke={ink} />
      {[0, 1, 2].map((i) => <circle key={i} cx={70 + i * 25} cy={200} r="6" fill={ink} />)}
      <text x={95} y={240} textAnchor="middle" fontSize="12">b</text>
      <line x1={155} y1={20} x2={155} y2={200} stroke={muted} /><text x={162} y={115} fontSize="12" fill={muted}>d</text>
      {/* strain */}
      <text x={230} y={14} textAnchor="middle" fontSize="12">{lang === "hi" ? "विकृति" : "Strain"}</text>
      <path d="M200,20 L260,20 L230,110 L180,200" fill="none" stroke={teal} strokeWidth="1.8" />
      <text x={262} y={32} fontSize="11.5" fill={teal}>0.0035</text>
      <line x1={190} y1={110} x2={540} y2={110} stroke={muted} strokeDasharray="4 3" />
      <text x={545} y={114} fontSize="11.5" fill={muted} textAnchor="end">NA</text>
      {/* stress */}
      <text x={370} y={14} textAnchor="middle" fontSize="12">{lang === "hi" ? "प्रतिबल" : "Stress"}</text>
      <path d="M330,20 L400,20 L400,60 Q390,100 330,110 Z" fill="rgba(15,118,110,0.15)" stroke={teal} strokeWidth="1.8" />
      <text x={405} y={34} fontSize="11.5" fill={teal}>0.446 fck</text>
      <line x1={320} y1={20} x2={320} y2={110} stroke={amber} /><text x={314} y={70} textAnchor="end" fontSize="11.5" fill={amber}>xu</text>
      <Arrow x1={470} y1={58} x2={420} y2={58} c={rose} /><text x={476} y={62} fontSize="11.5" fill={rose}>C = 0.36 fck b xu</text>
      <Arrow x1={420} y1={200} x2={470} y2={200} c={rose} /><text x={476} y={204} fontSize="11.5" fill={rose}>T = 0.87 fy Ast</text>
      <line x1={448} y1={60} x2={448} y2={198} stroke={rose} strokeDasharray="3 3" />
      <text x={452} y={135} fontSize="11.5" fill={rose}>z = d − 0.42xu</text>
    </Frame>
  );
}

function MohrCircle({ lang }: { lang: Lang }) {
  const cx = 300, cy = 140, r = 95;
  return (
    <Frame lang={lang} h={280} title={{ en: "Mohr's circle and the Mohr–Coulomb failure envelope", hi: "मोर वृत्त एवं मोर–कूलॉम्ब विफलता आवरण" }} caption={{ en: "Failure when the circle touches τ = c + σ tan φ", hi: "विफलता तब होती है जब वृत्त रेखा τ = c + σ tan φ को स्पर्श करे" }}>
      <Arrow x1={40} y1={cy} x2={540} y2={cy} />
      <Arrow x1={60} y1={260} x2={60} y2={15} />
      <text x={535} y={cy + 18} textAnchor="end">σ</text>
      <text x={68} y={22}>τ</text>
      <circle cx={cx} cy={cy} r={r} fill="rgba(15,118,110,0.08)" stroke={teal} strokeWidth="2" />
      <circle cx={cx - r} cy={cy} r="3.5" fill={ink} /><text x={cx - r} y={cy + 18} textAnchor="middle">σ₃</text>
      <circle cx={cx + r} cy={cy} r="3.5" fill={ink} /><text x={cx + r} y={cy + 18} textAnchor="middle">σ₁</text>
      <line x1={60} y1={115} x2={520} y2={-10} stroke={rose} strokeWidth="1.8" />
      <text x={470} y={20} fill={rose}>τ = c + σ tan φ</text>
      <text x={66} y={110} fill={rose} fontSize="12">c</text>
      <line x1={cx} y1={cy} x2={cx - 25} y2={cy - 92} stroke={amber} strokeDasharray="3 3" />
      <text x={cx - 40} y={cy - 100} fill={amber} fontSize="12">{lang === "hi" ? "स्पर्श बिंदु" : "tangent point"}</text>
      <text x={cx} y={cy + 40} textAnchor="middle" fill={muted} fontSize="12">{lang === "hi" ? "केंद्र (σ₁+σ₃)/2, त्रिज्या (σ₁−σ₃)/2" : "centre (σ₁+σ₃)/2, radius (σ₁−σ₃)/2"}</text>
    </Frame>
  );
}

function LevellingHi({ lang }: { lang: Lang }) {
  return (
    <Frame lang={lang} h={250} title={{ en: "Levelling: height of instrument method", hi: "तलेक्षण: उपकरण ऊँचाई (HI) विधि" }} caption={{ en: "HI = RL of BM + BS; RL of point = HI − FS", hi: "HI = BM का RL + BS; बिंदु का RL = HI − FS" }}>
      <line x1={30} y1={60} x2={530} y2={60} stroke={teal} strokeDasharray="6 4" />
      <text x={36} y={52} fill={teal}>{lang === "hi" ? "संधान रेखा (HI)" : "Line of collimation (HI)"}</text>
      <path d="M30,200 L180,200 Q280,230 380,215 L530,225" fill="none" stroke={ink} strokeWidth="1.5" />
      <rect x={95} y={60} width={8} height={140} fill="#fde68a" stroke={ink} /><text x={110} y={135}>BS</text>
      <rect x={440} y={60} width={8} height={160} fill="#fde68a" stroke={ink} /><text x={454} y={145}>FS</text>
      <line x1={280} y1={60} x2={280} y2={190} stroke={ink} strokeWidth="2" /><path d="M260,195 L280,180 L300,195" fill="none" stroke={ink} />
      <rect x={262} y={54} width={36} height={12} rx="3" fill={ink} />
      <text x={99} y={218} textAnchor="middle" fontSize="12">BM (RL known)</text>
      <text x={444} y={240} textAnchor="middle" fontSize="12">{lang === "hi" ? "बिंदु B" : "Point B"}</text>
    </Frame>
  );
}

function FlexibleRigidPavement({ lang }: { lang: Lang }) {
  return (
    <Frame lang={lang} h={250} title={{ en: "Load transfer: flexible vs rigid pavement", hi: "भार स्थानांतरण: लचीला बनाम दृढ़ पेवमेंट" }} caption={{ en: "Flexible spreads load grain-to-grain over a widening cone; rigid spreads it by slab action over a wide area", hi: "लचीला पेवमेंट कण-से-कण बढ़ते शंकु में भार फैलाता है; दृढ़ पेवमेंट स्लैब क्रिया से बड़े क्षेत्र पर" }}>
      <text x={140} y={20} textAnchor="middle" fontWeight="600">{lang === "hi" ? "लचीला" : "Flexible"}</text>
      <Arrow x1={140} y1={28} x2={140} y2={55} c={rose} />
      {[["#334155", 58, 18], ["#64748b", 76, 30], ["#a8a29e", 106, 40], ["#d6d3d1", 146, 70]].map(([c, y, h], i) => <rect key={i} x={30} y={Number(y)} width={220} height={Number(h)} fill={String(c)} opacity={0.6} stroke="#fff" />)}
      <path d="M130,58 L60,216 M150,58 L220,216" stroke={rose} strokeDasharray="4 3" />
      <text x={420} y={20} textAnchor="middle" fontWeight="600">{lang === "hi" ? "दृढ़" : "Rigid"}</text>
      <Arrow x1={420} y1={28} x2={420} y2={55} c={rose} />
      <rect x={310} y={58} width={220} height={40} fill="#94a3b8" stroke="#fff" />
      <rect x={310} y={98} width={220} height={30} fill="#cbd5e1" />
      <rect x={310} y={128} width={220} height={88} fill="#e7e5e4" />
      <path d="M330,98 L320,216 M510,98 L520,216" stroke={rose} strokeDasharray="4 3" />
      <text x={420} y={82} textAnchor="middle" fontSize="12" fill="#fff">PQC</text>
      <text x={140} y={238} textAnchor="middle" fontSize="12" fill={muted}>{lang === "hi" ? "सतह · आधार · उप-आधार · अधःस्तर" : "surface · base · sub-base · subgrade"}</text>
      <text x={420} y={238} textAnchor="middle" fontSize="12" fill={muted}>{lang === "hi" ? "स्लैब · DLC · अधःस्तर" : "slab · DLC · subgrade"}</text>
    </Frame>
  );
}

function ColumnEffectiveLength({ lang }: { lang: Lang }) {
  const cases: [string, L, string][] = [
    ["Le = L", { en: "Both hinged", hi: "दोनों सिरे कब्जेदार" }, "M0,0 Q30,100 0,200"],
    ["Le = 2L", { en: "Fixed–free", hi: "आबद्ध–मुक्त" }, "M0,0 Q5,120 0,200"],
    ["Le = L/√2", { en: "Fixed–hinged", hi: "आबद्ध–कब्जेदार" }, "M0,0 Q35,60 0,200"],
    ["Le = L/2", { en: "Both fixed", hi: "दोनों सिरे आबद्ध" }, "M0,0 Q-15,50 0,100 Q15,150 0,200"],
  ];
  return (
    <Frame lang={lang} h={290} title={{ en: "Effective length of columns (Euler)", hi: "स्तंभों की प्रभावी लंबाई (ऑयलर)" }} caption={{ en: "Pe = π²EI / Le²", hi: "Pe = π²EI / Le²" }}>
      {cases.map(([le, name, path], i) => (
        <g key={i} transform={`translate(${80 + i * 130},30)`}>
          <line x1={0} y1={0} x2={0} y2={200} stroke="#cbd5e1" strokeWidth="6" />
          <path d={path} fill="none" stroke={teal} strokeWidth="2.2" />
          <Arrow x1={0} y1={-22} x2={0} y2={-4} c={rose} />
          <text x={0} y={228} textAnchor="middle" fontWeight="600" fontSize="12.5">{le}</text>
          <text x={0} y={246} textAnchor="middle" fontSize="11.5" fill={muted}>{tx(name, lang)}</text>
        </g>
      ))}
    </Frame>
  );
}

function SpecificEnergyCurve({ lang }: { lang: Lang }) {
  return (
    <Frame lang={lang} h={270} title={{ en: "Specific energy diagram (rectangular channel)", hi: "विशिष्ट ऊर्जा आरेख (आयताकार चैनल)" }} caption={{ en: "Minimum E occurs at critical depth yc; Emin = 1.5 yc", hi: "न्यूनतम E क्रांतिक गहराई yc पर; Emin = 1.5 yc" }}>
      <Arrow x1={60} y1={240} x2={530} y2={240} />
      <Arrow x1={60} y1={240} x2={60} y2={15} />
      <text x={525} y={258} textAnchor="end">E = y + q²/2gy²</text>
      <text x={68} y={22}>y</text>
      <line x1={60} y1={240} x2={290} y2={10} stroke={muted} strokeDasharray="4 3" /><text x={250} y={30} fill={muted} fontSize="12">E = y</text>
      <path d="M500,232 Q230,215 210,150 Q215,80 330,40" fill="none" stroke={teal} strokeWidth="2.2" />
      <circle cx={210} cy={150} r="4" fill={rose} />
      <line x1={60} y1={150} x2={210} y2={150} stroke={rose} strokeDasharray="3 3" /><text x={66} y={144} fill={rose} fontSize="12">yc</text>
      <text x={218} y={162} fill={rose} fontSize="12">Emin</text>
      <text x={345} y={50} fontSize="12">{lang === "hi" ? "उपक्रांतिक (Fr < 1)" : "Subcritical (Fr < 1)"}</text>
      <text x={330} y={215} fontSize="12">{lang === "hi" ? "अतिक्रांतिक (Fr > 1)" : "Supercritical (Fr > 1)"}</text>
    </Frame>
  );
}

const REGISTRY: Record<string, (p: { lang: Lang }) => ReactNode> = {
  "sfd-bmd-ss-udl": SfdBmdSsUdl,
  "sfd-bmd-cantilever-point": SfdBmdCantileverPoint,
  "stress-strain-mild-steel": StressStrainMildSteel,
  "soil-three-phase": SoilThreePhase,
  "lsm-stress-block": LsmStressBlock,
  "mohr-circle": MohrCircle,
  "levelling-hi": LevellingHi,
  "pavement-flexible-rigid": FlexibleRigidPavement,
  "column-effective-length": ColumnEffectiveLength,
  "specific-energy": SpecificEnergyCurve,
};

export const DIAGRAM_IDS = Object.keys(REGISTRY);

export function Diagram({ id, lang }: { id: string; lang: Lang }) {
  const C = REGISTRY[id];
  if (!C) return <p className="rounded bg-amber-50 p-2 text-xs text-amber-800">Unknown diagram: {id}</p>;
  return <C lang={lang} />;
}
