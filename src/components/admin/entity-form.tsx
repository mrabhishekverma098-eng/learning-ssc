"use client";

import Link from "next/link";
import { useActionState, useState, type ReactNode } from "react";
import type { FormState } from "@/app/admin/actions";
import { Markdown } from "@/components/markdown";
import type { Field, RefKind, Values } from "@/lib/admin/entities";

type Option = { value: string; label: string };

const input = "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-brand-500 focus:outline-none";

function MarkdownField({ name, defaultValue, rows, required, id }: { name: string; defaultValue: string; rows: number; required?: boolean; id: string }) {
  const [value, setValue] = useState(defaultValue);
  const [preview, setPreview] = useState(false);
  return (
    <div>
      <div className="mb-1 flex gap-1" role="tablist" aria-label="Editor mode">
        <button type="button" role="tab" aria-selected={!preview} onClick={() => setPreview(false)} className={`rounded px-2 py-0.5 text-xs ${!preview ? "bg-slate-900 text-white" : "bg-slate-100"}`}>Write</button>
        <button type="button" role="tab" aria-selected={preview} onClick={() => setPreview(true)} className={`rounded px-2 py-0.5 text-xs ${preview ? "bg-slate-900 text-white" : "bg-slate-100"}`}>Preview</button>
      </div>
      <textarea id={id} name={name} rows={rows} required={required} value={value} onChange={(e) => setValue(e.target.value)} className={`${input} font-mono ${preview ? "hidden" : ""}`} />
      {preview && <div className="min-h-24 rounded-lg border border-slate-200 bg-slate-50 p-4"><Markdown>{value || "_Nothing to preview_"}</Markdown></div>}
    </div>
  );
}

export function EntityForm({
  entityKey,
  singular,
  fields,
  values,
  id,
  refOptions,
  action,
}: {
  entityKey: string;
  singular: string;
  fields: Field[];
  values: Values;
  id: number | null;
  refOptions: Record<RefKind, Option[]>;
  action: (state: FormState, fd: FormData) => Promise<FormState>;
}) {
  const [state, formAction, pending] = useActionState(action, undefined);

  return (
    <form action={formAction} className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">{id ? `Edit ${singular} #${id}` : `New ${singular}`}</h2>
        <Link href={`/admin/${entityKey}`} className="text-sm text-slate-500 hover:text-slate-800">Cancel</Link>
      </div>
      {id && <input type="hidden" name="id" value={id} />}
      {(() => {
        const renderField = (f: Field) => {
          const fid = `f-${f.name}`;
          const v = values[f.name] ?? "";
          const required = f.required ?? false;
          const hiField = f.group === "hi";
          return (
            <div key={f.name} lang={hiField ? "hi" : undefined}>
              <label htmlFor={fid} className="mb-1 block text-sm font-medium text-slate-700">
                {f.label} {required && <span className="text-rose-600" aria-hidden>*</span>}
              </label>
              {f.type === "text" || f.type === "url" ? (
                <input id={fid} name={f.name} type={f.type === "url" ? "url" : "text"} defaultValue={v} required={required} className={input} />
              ) : f.type === "number" ? (
                <input id={fid} name={f.name} type="number" step={f.step ?? "1"} defaultValue={v} required={required} className={input} />
              ) : f.type === "select" ? (
                <select id={fid} name={f.name} defaultValue={v} required={required} className={input}>
                  {!required && <option value="">—</option>}
                  {f.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
              ) : f.type === "ref" ? (
                <select id={fid} name={f.name} defaultValue={v} required={required} className={input}>
                  <option value="">{required ? "Select…" : "— none —"}</option>
                  {refOptions[f.ref].map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
              ) : f.type === "markdown" ? (
                <MarkdownField id={fid} name={f.name} defaultValue={v} rows={f.rows ?? 8} required={required} />
              ) : (
                <textarea id={fid} name={f.name} rows={"rows" in f ? f.rows ?? 4 : 4} defaultValue={v} required={required} className={`${input} ${f.type === "json" ? "font-mono" : ""}`} />
              )}
              {f.help && <p className="mt-1 text-xs text-slate-500">{f.help}</p>}
            </div>
          );
        };
        const meta = fields.filter((f) => !f.group || f.group === "meta");
        // English fields followed immediately by their Hindi twin are laid out side by side.
        const rows: [Field, Field | null][] = [];
        fields.forEach((f, i) => {
          if (f.group === "en") rows.push([f, fields[i + 1]?.group === "hi" ? fields[i + 1] : null]);
        });
        return (
          <>
            {meta.length > 0 && <div className="grid gap-4 rounded-lg bg-slate-50 p-4 md:grid-cols-2">{meta.map(renderField)}</div>}
            {rows.length > 0 && (
              <div className="space-y-4">
                <div className="hidden grid-cols-2 gap-4 text-xs font-semibold uppercase tracking-wide text-slate-500 md:grid">
                  <span>English</span>
                  <span>हिन्दी · use glossary terms; keep formulas & symbols in Latin</span>
                </div>
                {rows.map(([en, hi]) => (
                  <div key={en.name} className="grid gap-4 border-t border-slate-100 pt-4 md:grid-cols-2">
                    {renderField(en)}
                    {hi ? renderField(hi) : <div />}
                  </div>
                ))}
              </div>
            )}
          </>
        );
      })()}
      {state?.error && (
        <p role="alert" className="rounded-lg bg-rose-50 p-3 text-sm text-rose-800">{state.error}</p>
      )}
      <div className="flex gap-2">
        <button type="submit" disabled={pending} className="rounded-lg bg-brand-700 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-800 disabled:opacity-60">
          {pending ? "Saving…" : id ? "Save changes" : `Create ${singular}`}
        </button>
      </div>
    </form>
  );
}

export function LoginForm({ action, devHint }: { action: (state: FormState, fd: FormData) => Promise<FormState>; devHint: boolean }) {
  const [state, formAction, pending] = useActionState(action, undefined);
  return (
    <form action={formAction} className="mx-auto max-w-sm space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h1 className="text-xl font-bold">Content admin</h1>
      <div>
        <label htmlFor="pw" className="mb-1 block text-sm font-medium">Password</label>
        <input id="pw" name="password" type="password" required autoComplete="current-password" className={input} />
      </div>
      {devHint && <p className="rounded-lg bg-amber-50 p-3 text-xs text-amber-900">Development mode: ADMIN_PASSWORD isn&apos;t set, so the password is <code>admin</code>. Set ADMIN_PASSWORD in <code>.env.local</code> before deploying.</p>}
      {state?.error && <p role="alert" className="text-sm text-rose-700">{state.error}</p>}
      <button type="submit" disabled={pending} className="w-full rounded-lg bg-brand-700 px-4 py-2 text-sm font-semibold text-white disabled:opacity-60">
        {pending ? "Checking…" : "Log in"}
      </button>
    </form>
  );
}

export function ConfirmSubmit({ children, message, className }: { children: ReactNode; message: string; className?: string }) {
  return (
    <button
      type="submit"
      className={className}
      onClick={(e) => {
        if (!window.confirm(message)) e.preventDefault();
      }}
    >
      {children}
    </button>
  );
}
