import { requireOwnerSession } from "../_lib/auth.mjs";
import { queueAction, readSnapshot, validateAction } from "../_lib/verifier.mjs";
import { renderSitemap } from "../_lib/sitemaps.mjs";

// One function for /api/verifier/snapshot, /api/verifier/action and
// /api/verifier/sitemap-teacher: the Vercel plan caps serverless functions at 12
// (same pattern as api/transfer/[action].mjs). All owner-only.
export default async function handler(req, res) {
  const action = req.query?.action;
  if (action === "snapshot") {
    if (req.method !== "GET") return res.status(405).json({ error: "Method not allowed" });
    if (!(await requireOwnerSession(req, res))) return;
    try {
      res.setHeader("Cache-Control", "no-store");
      return res.status(200).json(await readSnapshot());
    } catch (err) {
      return res.status(503).json({ error: err.message || "Snapshot unavailable" });
    }
  }
  if (action === "action") {
    if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
    if (!(await requireOwnerSession(req, res))) return;
    const bad = validateAction(req.body);
    if (bad) return res.status(400).json({ error: bad });
    try {
      return res.status(202).json({ queued: await queueAction(req.body, req.userId) });
    } catch (err) {
      return res.status(500).json({ error: err.message || "Queue failed" });
    }
  }
  if (typeof action === "string" && action.startsWith("sitemap-")) {
    if (req.method !== "GET") return res.status(405).json({ error: "Method not allowed" });
    if (!(await requireOwnerSession(req, res))) return;
    try {
      const html = await renderSitemap(action.slice("sitemap-".length));
      res.setHeader("Cache-Control", "no-store");
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.setHeader("X-Frame-Options", "SAMEORIGIN");
      res.setHeader("Content-Security-Policy", "frame-ancestors 'self'");
      return res.status(200).send(html);
    } catch (err) {
      return res.status(err.status || 503).json({ error: err.message || "Sitemap unavailable" });
    }
  }
  return res.status(404).json({ error: "Not found" });
}
