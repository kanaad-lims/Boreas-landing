/** The recorded harness session, kept exactly as supplied. */
export default function DemoVideo() {
  return (
    <section className="section demo" aria-label="Project demonstration">
      <figure className="demo__frame">
        <img
          src="/videos/gif_harness.gif"
          alt="BOREAS-AGENT project demonstration: a recorded harness session."
          width="1904"
          height="1080"
          loading="lazy"
          decoding="async"
        />
      </figure>
    </section>
  )
}
