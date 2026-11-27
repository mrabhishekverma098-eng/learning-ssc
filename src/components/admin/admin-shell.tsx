import Link from "next/link";
import type { ReactNode } from "react";
import { logout } from "@/app/admin/actions";
import { usingDevPassword } from "@/lib/admin/auth";
import { ENTITIES } from "@/lib/admin/entities";

export function AdminShell({ active, children }: { active: string; children: ReactNode }) {
  return (
    <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
      <aside>
        <nav aria-label="Admin" className="rounded-xl border border-slate-200 bg-white p-3 lg:sticky lg:top-20">
          <p className="px-2 pb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">Admin</p>
          <ul className="space-y-0.5 text-sm">
            <li>
              <Link href="/admin" aria-current={active === "dashboard" ? "page" : undefined} className={`block rounded-md px-2 py-1.5 ${active === "dashboard" ? "bg-brand-50 font-medium text-brand-800" : "text-slate-700 hover:bg-slate-50"}`}>
                Dashboard
              </Link>
            </li>
            <li>
              <Link href="/admin/translations" aria-current={active === "translations" ? "page" : undefined} className={`block rounded-md px-2 py-1.5 ${active === "translations" ? "bg-brand-50 font-medium text-brand-800" : "text-slate-700 hover:bg-slate-50"}`}>
                Translations (हिन्दी)
              </Link>
            </li>
            {ENTITIES.map((e) => (
              <li key={e.key}>
                <Link href={`/admin/${e.key}`} aria-current={active === e.key ? "page" : undefined} className={`block rounded-md px-2 py-1.5 ${active === e.key ? "bg-brand-50 font-medium text-brand-800" : "text-slate-700 hover:bg-slate-50"}`}>
                  {e.label}
                </Link>
              </li>
            ))}
          </ul>
          <form action={logout} className="mt-3 border-t border-slate-100 pt-3">
            <button type="submit" className="w-full rounded-md px-2 py-1.5 text-left text-sm text-slate-500 hover:bg-slate-50 hover:text-slate-800">Log out</button>
          </form>
        </nav>
      </aside>
      <div className="min-w-0">
        {usingDevPassword() && (
          <p className="mb-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-900">
            Using the development password. Set <code>ADMIN_PASSWORD</code> before deploying; in production, login is disabled without it.
          </p>
        )}
        {children}
      </div>
    </div>
  );
}
