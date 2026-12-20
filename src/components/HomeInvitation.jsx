export default function HomeInvitation() {
  return (
    <section
      className="home-invitation"
      aria-labelledby="home-invitation-heading"
    >
      <div className="container">
        <div className="home-invitation-grid">
          <div className="home-invitation-title reveal">
            <p className="home-invitation-kicker">The Perspective</p>
            <h2 id="home-invitation-heading" className="home-invitation-head">
              A different route into product.
              <em>A perspective worth exploring.</em>
            </h2>
          </div>

          <div className="home-invitation-copy reveal">
            <p className="home-invitation-lead">
              My background may not look like the conventional product management
              route. But the problems I&rsquo;ve worked on, the decisions
              I&rsquo;ve made, and the way I approach building products are
              worth a closer look.
            </p>
            <p className="home-invitation-close">
              If you&rsquo;re looking for a thoughtful product mind with room to
              grow and something meaningful to contribute, you&rsquo;re in the
              right place.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
