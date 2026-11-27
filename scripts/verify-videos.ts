// npm run videos:verify               → check every video is public and embeddable (report only)
// npm run videos:verify -- --unpublish → also move failing videos to draft so they disappear from the site
//
// Uses YouTube's public oEmbed endpoint: 200 = public + embeddable, 401 = embedding disabled,
// 404/400 = removed or private. Successful checks update `last_verified`.
// The public site caches content, so run this before `npm run build` (or edit any item in the admin
// afterwards) to make changed statuses visible.
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

type Row = { id: number; title: string; youtube_id: string; kind: string; status: string };

const unpublish = process.argv.includes("--unpublish");
const dbPath = process.env.DATABASE_PATH ?? path.join(process.cwd(), "data", "portal.db");
const db = new DatabaseSync(dbPath);
const today = new Date().toLocaleDateString("en-CA"); // local YYYY-MM-DD

const rows = db.prepare("SELECT id, title, youtube_id, kind, status FROM videos ORDER BY id").all() as unknown as Row[];
const markOk = db.prepare("UPDATE videos SET last_verified = ? WHERE id = ?");
const toDraft = db.prepare("UPDATE videos SET status = 'draft' WHERE id = ?");

const get = (url: string) => fetch(url, { headers: { "user-agent": "video-link-checker/1.0" }, signal: AbortSignal.timeout(15_000) });

async function check(v: Row): Promise<{ ok: boolean; warn?: boolean; why: string }> {
  const page = v.kind === "playlist" ? `https://www.youtube.com/playlist?list=${v.youtube_id}` : `https://www.youtube.com/watch?v=${v.youtube_id}`;
  const url = `https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(page)}`;
  try {
    const res = await get(url);
    if (res.ok) return { ok: true, why: "public, embeddable" };
    if (v.kind === "playlist") {
      // oEmbed answers 401 for many embeddable playlists, so fall back to "does the playlist exist and list videos".
      const html = await (await get(page)).text();
      const videos = (html.match(/"videoId":"/g) ?? []).length;
      if (videos > 0) return { ok: true, warn: true, why: `playlist exists (${videos} video refs); oEmbed can't confirm playlist embedding, so check the admin preview` };
      return { ok: false, why: "playlist removed, private or empty" };
    }
    if (res.status === 401) return { ok: false, why: "embedding disabled by the owner" };
    if (res.status === 404 || res.status === 400) return { ok: false, why: "removed, private or invalid ID" };
    return { ok: false, why: `unexpected HTTP ${res.status}` };
  } catch (e) {
    return { ok: false, why: `network error (${(e as Error).message}); not changed` };
  }
}

let failed = 0;
for (const v of rows) {
  const r = await check(v);
  if (r.ok) {
    markOk.run(today, v.id);
  } else {
    failed++;
    if (unpublish && !r.why.startsWith("network") && v.status === "published") toDraft.run(v.id);
  }
  console.log(`${r.ok ? (r.warn ? "WARN" : "OK  ") : "FAIL"}  #${v.id} ${v.title.slice(0, 60)}: ${r.why}`);
}
console.log(`\n${rows.length - failed}/${rows.length} videos verified on ${today}.${failed && !unpublish ? " Re-run with --unpublish to hide failing videos." : ""}`);
db.close();
process.exitCode = failed ? 1 : 0;
