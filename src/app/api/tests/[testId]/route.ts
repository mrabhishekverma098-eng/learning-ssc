import { connection } from "next/server";
import { getRawContent, sampleTest } from "@/lib/content";

// GET /api/tests/<testId> → a freshly sampled, bilingual question set for one attempt.
// Sampling happens on the server so pages don't ship the whole question bank, and each attempt is re-drawn.
export async function GET(_req: Request, { params }: RouteContext<"/api/tests/[testId]">) {
  await connection(); // always dynamic: every attempt gets a new random draw
  const { testId } = await params;
  const questions = sampleTest(await getRawContent(), testId);
  if (!questions) return Response.json({ error: "Unknown test" }, { status: 404 });
  return Response.json({ testId, questions }, { headers: { "Cache-Control": "no-store" } });
}
