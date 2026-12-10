/** Emits one JSON-LD block. Pass a plain object built by lib/seo.js. */
export default function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      // Content is author-controlled, built from content modules.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
