export default function JourneyStack() {
  return (
    <section className="week" id="week" aria-labelledby="week-title">
      <div className="week__aside">
        <p className="week__kicker mono">THE EXPERIENCE</p>
        <h2 className="week__title" id="week-title" data-rise="">
          Three phases. One quiet evening.
        </h2>
        <p className="week__desc" data-rise="">
          Some moments, we&apos;re keeping a surprise.
        </p>
      </div>

      <ol className="stack" data-stack="">
        <li className="card card--paper" data-card="" style={{ '--i': 0 }}>
          <div className="card__in">
            <p className="card__when mono">
              <span>Phase 01 · 5:30 PM</span>
              <span>Arrive</span>
            </p>
            <h3 className="card__day">Arrive.</h3>
            <p className="card__body">Phone away. Nobody needs you here.</p>
          </div>
        </li>

        <li className="card card--ink" data-card="" style={{ '--i': 1 }}>
          <div className="card__in">
            <p className="card__when mono">
              <span>Phase 02 · Immersive Sound</span>
              <span>Breathe</span>
            </p>
            <h3 className="card__day">Breathe.</h3>
            <p className="card__body">
              Headphones on, eyes covered, guided throughout.
            </p>
            <figure className="card__media">
              <img
                src="/images/experience-room.jpg"
                alt="Intimate women-only breathwork circle guided with sound"
                width="832"
                height="1248"
                loading="lazy"
              />
            </figure>
          </div>
        </li>

        <li className="card card--neon" data-card="" style={{ '--i': 2 }}>
          <div className="card__in">
            <p className="card__when mono">
              <span>Phase 03 · 8:00 PM</span>
              <span>Rest</span>
            </p>
            <h3 className="card__day">Rest.</h3>
            <p className="card__body">Nothing to do. Nowhere to be.</p>
            <figure className="card__media">
              <img
                src="/images/hero-breathwork.jpg"
                alt="Women resting deeply in quiet stillness"
                width="864"
                height="1152"
                loading="lazy"
              />
            </figure>
          </div>
        </li>
      </ol>
    </section>
  );
}
