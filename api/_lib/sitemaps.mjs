import { createClient } from "@supabase/supabase-js";

// Auto-updated product sitemaps (clarity teacher sitemap). The builder on Oliver's Mac
// (because/scripts/teacher-sitemap/build.mjs) uploads template.html, manifest.json and
// screenshots to the private Supabase bucket "sitemaps". Owner views get the page with
// short-lived signed image URLs; nothing in the bucket is public.
const SIGN_SECONDS = 60 * 60;

function bucket() {
  const url = process.env.REACT_APP_SUPABASE_URL || process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("Sitemap storage is not configured (SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY)");
  return createClient(url, key).storage.from("sitemaps");
}

export async function renderSitemap(name) {
  if (name !== "teacher") throw Object.assign(new Error("Unknown sitemap"), { status: 404 });
  const b = bucket();
  const [tpl, man] = await Promise.all([b.download(`${name}/template.html`), b.download(`${name}/manifest.json`)]);
  if (tpl.error || man.error) throw new Error(`Sitemap not built yet: ${(tpl.error || man.error).message}`);
  const manifest = JSON.parse(await man.data.text());
  const files = Object.keys(manifest.names);
  const { data, error } = await b.createSignedUrls(files.map((f) => `${name}/${manifest.names[f]}`), SIGN_SECONDS);
  if (error) throw new Error(`Signing failed: ${error.message}`);
  const urls = Object.fromEntries(files.map((f, i) => [f, data[i]?.signedUrl]).filter(([, u]) => u));
  return (await tpl.data.text()).replace("/*URLS*/{}", () => JSON.stringify(urls));
}
