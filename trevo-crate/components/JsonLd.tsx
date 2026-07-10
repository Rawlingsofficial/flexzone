// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function JsonLd({ data }: { data: any }) {
  return (
    <script
      type="application/ld+json"
      // JSON-LD requires raw script injection; data is server-generated
      // from our own DB/static content, not user input.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
