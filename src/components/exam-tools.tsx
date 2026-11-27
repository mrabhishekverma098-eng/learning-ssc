"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";

// Mirrors the CBE console described in the SSC JE 2026 notice (§13.11–13.12): an IS 456:2000 table
// and an on-screen scientific calculator. The values below are a practice summary, not the official table.

// ─────────────────────────── Safe expression evaluator ───────────────────────────
type Tok = { t: "num"; v: number } | { t: "op"; v: string } | { t: "fn"; v: string } | { t: "(" } | { t: ")" };
const FNS: Record<string, (x: number) => number> = {
  sin: (x) => Math.sin((x * Math.PI) / 180),
  cos: (x) => Math.cos((x * Math.PI) / 180),
  tan: (x) => Math.tan((x * Math.PI) / 180),
  sqrt: Math.sqrt,
  log: Math.log10,
  ln: Math.log,
};
const PREC: Record<string, number> = { "+": 1, "-": 1, "*": 2, "/": 2, "^": 3, "~": 4 };

function tokenize(src: string): Tok[] {
  const s = src.replace(/×/g, "*").replace(/÷/g, "/").replace(/π/g, `(${Math.PI})`).replace(/√/g, "sqrt");
  const out: Tok[] = [];
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (c === " ") { i++; continue; }
    if (/[0-9.]/.test(c)) {
      let j = i;
      while (j < s.length && /[0-9.eE]/.test(s[j])) j++;
      out.push({ t: "num", v: parseFloat(s.slice(i, j)) });
      i = j;
    } else if (/[a-z]/.test(c)) {
      let j = i;
      while (j < s.length && /[a-z]/.test(s[j])) j++;
      const name = s.slice(i, j);
      if (!FNS[name]) throw new Error("fn");
      out.push({ t: "fn", v: name });
      i = j;
    } else if ("+-*/^".includes(c)) {
      const prev = out[out.length - 1];
      const unary = c === "-" && (!prev || prev.t === "op" || prev.t === "(" || prev.t === "fn");
      out.push({ t: "op", v: unary ? "~" : c });
      i++;
    } else if (c === "(") { out.push({ t: "(" }); i++; }
    else if (c === ")") { out.push({ t: ")" }); i++; }
    else throw new Error("char");
  }
  return out;
}

export function evaluate(src: string): number {
  const output: number[] = [];
  const ops: Tok[] = [];
  const apply = () => {
    const op = ops.pop()!;
    if (op.t === "fn") output.push(FNS[op.v](output.pop()!));
    else if (op.t === "op" && op.v === "~") output.push(-output.pop()!);
    else if (op.t === "op") {
      const b = output.pop()!, a = output.pop()!;
      output.push(op.v === "+" ? a + b : op.v === "-" ? a - b : op.v === "*" ? a * b : op.v === "/" ? a / b : Math.pow(a, b));
    }
  };
  for (const tk of tokenize(src)) {
    if (tk.t === "num") output.push(tk.v);
    else if (tk.t === "fn" || tk.t === "(") ops.push(tk);
    else if (tk.t === ")") {
      while (ops.length && ops[ops.length - 1].t !== "(") apply();
      ops.pop();
      if (ops.length && ops[ops.length - 1].t === "fn") apply();
    } else {
      const p = PREC[tk.v];
      while (ops.length) {
        const top = ops[ops.length - 1];
        if (top.t !== "op") break;
        const tp = PREC[top.v];
        if (tp > p || (tp === p && tk.v !== "^" && tk.v !== "~")) apply();
        else break;
      }
      ops.push(tk);
    }
  }
  while (ops.length) apply();
  if (output.length !== 1 || !Number.isFinite(output[0])) throw new Error("bad");
  return output[0];
}

const KEYS = ["sin(", "cos(", "tan(", "√(", "log(", "ln(", "(", ")", "^", "π", "7", "8", "9", "÷", "⌫", "4", "5", "6", "×", "C", "1", "2", "3", "-", "=", "0", ".", "e", "+", ""];

function Calculator() {
  const [expr, setExpr] = useState("");
  const [result, setResult] = useState<string>("");
  const press = (k: string) => {
    if (k === "C") { setExpr(""); setResult(""); }
    else if (k === "⌫") setExpr((e) => e.slice(0, -1));
    else if (k === "=") {
      try {
        const v = evaluate(expr.replace(/e(?![0-9-])/g, `(${Math.E})`));
        setResult(String(Math.round(v * 1e10) / 1e10));
      } catch {
        setResult("Error");
      }
    } else if (k) setExpr((e) => e + k);
  };
  return (
    <div>
      <label className="sr-only" htmlFor="calc-input">Expression</label>
      <input
        id="calc-input"
        value={expr}
        onChange={(e) => setExpr(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && press("=")}
        className="w-full rounded-md border border-slate-300 px-2 py-1.5 text-right font-mono"
        inputMode="decimal"
      />
      <output className="mt-1 block min-h-6 text-right font-mono text-lg font-semibold" aria-live="polite">{result}</output>
      <div className="mt-2 grid grid-cols-5 gap-1">
        {KEYS.map((k, i) =>
          k ? (
            <button key={i} type="button" onClick={() => press(k)} className={`rounded-md py-1.5 text-sm font-medium ${k === "=" ? "bg-brand-700 text-white" : "bg-slate-100 hover:bg-slate-200"}`}>
              {k.replace("(", "")}
            </button>
          ) : <span key={i} />,
        )}
      </div>
      <p className="mt-2 text-[11px] text-slate-500">Trig functions use degrees.</p>
    </div>
  );
}

const TAU_C = [
  [0.15, 0.28, 0.29, 0.29], [0.25, 0.36, 0.36, 0.37], [0.5, 0.48, 0.49, 0.5], [0.75, 0.56, 0.57, 0.59], [1.0, 0.62, 0.64, 0.66],
  [1.25, 0.67, 0.7, 0.71], [1.5, 0.72, 0.74, 0.76], [1.75, 0.75, 0.78, 0.8], [2.0, 0.79, 0.82, 0.84], [2.25, 0.81, 0.85, 0.88],
  [2.5, 0.82, 0.88, 0.91], [2.75, 0.82, 0.9, 0.94], [3.0, 0.82, 0.92, 0.96],
];

function IS456Table() {
  const th = "border border-slate-200 bg-slate-50 px-2 py-1 text-left font-medium";
  const td = "border border-slate-200 px-2 py-1 tabular-nums";
  return (
    <div className="space-y-4 text-xs">
      <p className="text-slate-500">Practice summary of frequently used IS 456:2000 values. The exam console shows the official table.</p>
      <div>
        <p className="mb-1 font-semibold">Table 19: design shear strength τc (N/mm²)</p>
        <table className="w-full border-collapse">
          <thead><tr><th className={th}>100As/bd</th><th className={th}>M20</th><th className={th}>M25</th><th className={th}>M30</th></tr></thead>
          <tbody>{TAU_C.map((r) => <tr key={r[0]}>{r.map((v, i) => <td key={i} className={td}>{i === 0 ? (r[0] === 0.15 ? "≤ 0.15" : r[0] === 3 ? "≥ 3.00" : v.toFixed(2)) : v.toFixed(2)}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <div>
        <p className="mb-1 font-semibold">Table 20: τc,max (N/mm²)</p>
        <table className="w-full border-collapse"><tbody>
          <tr>{["M15", "M20", "M25", "M30", "M35", "≥M40"].map((g) => <th key={g} className={th}>{g}</th>)}</tr>
          <tr>{[2.5, 2.8, 3.1, 3.5, 3.7, 4.0].map((v) => <td key={v} className={td}>{v.toFixed(1)}</td>)}</tr>
        </tbody></table>
      </div>
      <div>
        <p className="mb-1 font-semibold">Design bond stress τbd, plain bars in tension (N/mm²) — increase 60% for deformed bars, 25% more in compression</p>
        <table className="w-full border-collapse"><tbody>
          <tr>{["M20", "M25", "M30", "M35", "≥M40"].map((g) => <th key={g} className={th}>{g}</th>)}</tr>
          <tr>{[1.2, 1.4, 1.5, 1.7, 1.9].map((v) => <td key={v} className={td}>{v.toFixed(1)}</td>)}</tr>
        </tbody></table>
      </div>
      <div>
        <p className="mb-1 font-semibold">Table 16: nominal cover (mm)</p>
        <table className="w-full border-collapse"><tbody>
          <tr>{["Mild", "Moderate", "Severe", "Very severe", "Extreme"].map((g) => <th key={g} className={th}>{g}</th>)}</tr>
          <tr>{[20, 30, 45, 50, 75].map((v) => <td key={v} className={td}>{v}</td>)}</tr>
        </tbody></table>
      </div>
      <div>
        <p className="mb-1 font-semibold">Limit state of flexure</p>
        <table className="w-full border-collapse"><tbody>
          <tr><th className={th}>Steel</th><th className={th}>xu,max/d</th><th className={th}>Mu,lim / fck·b·d²</th></tr>
          <tr><td className={td}>Fe 250</td><td className={td}>0.53</td><td className={td}>0.148</td></tr>
          <tr><td className={td}>Fe 415</td><td className={td}>0.48</td><td className={td}>0.138</td></tr>
          <tr><td className={td}>Fe 500</td><td className={td}>0.46</td><td className={td}>0.133</td></tr>
        </tbody></table>
        <p className="mt-1 text-slate-600">Basic span/effective depth: cantilever 7, simply supported 20, continuous 26. γc = 1.5, γs = 1.15, εcu = 0.0035.</p>
      </div>
    </div>
  );
}

export function ExamTools() {
  const { t } = useI18n();
  const [open, setOpen] = useState<"data" | "calc" | null>(null);
  return (
    <>
      <div className="flex gap-1">
        <button type="button" onClick={() => setOpen(open === "data" ? null : "data")} aria-expanded={open === "data"} className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-medium hover:bg-slate-50">
          {t.test.usefulData}
        </button>
        <button type="button" onClick={() => setOpen(open === "calc" ? null : "calc")} aria-expanded={open === "calc"} className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-medium hover:bg-slate-50">
          🧮 {t.test.calculator}
        </button>
      </div>
      {open && (
        <div role="dialog" aria-label={open === "data" ? t.test.usefulData : t.test.calculator} className="fixed bottom-4 right-4 z-50 max-h-[80vh] w-[min(92vw,380px)] overflow-y-auto rounded-xl border border-slate-200 bg-white p-4 shadow-2xl">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-sm font-semibold">{open === "data" ? "IS 456:2000" : t.test.calculator}</p>
            <button type="button" onClick={() => setOpen(null)} className="rounded px-2 py-0.5 text-sm text-slate-500 hover:bg-slate-100">{t.test.close}</button>
          </div>
          {open === "data" ? <IS456Table /> : <Calculator />}
        </div>
      )}
    </>
  );
}
