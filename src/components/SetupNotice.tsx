/**
 * Developer-facing notice shown only when no Storyblok token is configured
 * (a fresh clone, or CI without secrets). Never shown on a configured site.
 */
export default function SetupNotice() {
  return (
    <section className="section">
      <div className="container prose">
        <p className="overline">Setup needed</p>
        <h1 className="title-2">Storyblok isn’t connected yet</h1>
        <p>
          Set <code>STORYBLOK_PREVIEW_TOKEN</code> and <code>STORYBLOK_PUBLIC_TOKEN</code> in{" "}
          <code>.env.local</code> (see <code>.env.example</code> and the README), then restart the
          dev server.
        </p>
      </div>
    </section>
  );
}
