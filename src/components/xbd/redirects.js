// Pages retired by the redesign, and where each now lives. Used by the redirect pages in
// app/(legacy) for the static export, and mirrored in public/.htaccess as server-side 301s.
export const INSIGHT_SLUGS = [
  "exponential-operating-system",
  "compounding-intelligence",
  "end-of-traditional-digital-transformation",
];

export const insightFor = (slug) => (INSIGHT_SLUGS.includes(slug) ? `/insights/${slug}` : "/insights");

// A static-export redirect: an instant meta refresh (works without JavaScript), a canonical link
// so search engines credit the new URL, and a visible link as a last resort.
export function RedirectTo({ href }) {
  return (
    <>
      <meta httpEquiv="refresh" content={`0;url=${href}`} />
      <meta name="robots" content="noindex,follow" />
      <link rel="canonical" href={`https://www.xbd.co.in${href}`} />
      <p style={{ padding: 24, fontFamily: "system-ui, sans-serif" }}>
        This page has moved to <a href={href}>{`www.xbd.co.in${href}`}</a>.
      </p>
    </>
  );
}
