import React from "react";

// /me/teacher-sitemap: the clarity teacher sitemap, rebuilt automatically on Oliver's Mac
// whenever the teacher screens change. Served owner-only by /api/verifier/sitemap-teacher
// (signed, short-lived image links) and shown full screen here.
export default function TeacherSitemap() {
  return (
    <iframe
      title="clarity teacher sitemap"
      src="/api/verifier/sitemap-teacher"
      style={{ position: "fixed", inset: 0, width: "100%", height: "100dvh", border: 0, background: "#fcf9f4" }}
    />
  );
}
