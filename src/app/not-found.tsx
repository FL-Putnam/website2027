import Link from "next/link";

export default function NotFound() {
  // Phase 3 makes this copy editable in Site settings.
  return (
    <section className="section">
      <div className="container prose">
        <h1 className="title-2">Page not found</h1>
        <p>
          The page you’re looking for doesn’t exist or has moved. <Link href="/">Go to the homepage</Link>.
        </p>
      </div>
    </section>
  );
}
