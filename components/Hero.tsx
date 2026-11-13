export function Hero() {
  return (
    <section className="hero page-shell" aria-labelledby="hero-title">
      <div className="hero-inner">
        <p className="eyebrow hero-eyebrow">Product Designer</p>
        <h1 id="hero-title">
          <span>I design clear</span> <span>experiences for</span>{" "}
          <span>learning, finance,</span> <span>and complex software.</span>
        </h1>
        <div className="hero-foot">
          <p>
            <span>
              Currently Product Designer II at <strong>Shikho</strong>.
            </span>
            <span>Based in Dhaka, Bangladesh.</span>
          </p>
          <a className="scroll-cue" href="#selected-work">
            Scroll to explore <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}
