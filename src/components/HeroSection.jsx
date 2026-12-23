export default function HeroSection({ onReserveClick, onQuizClick }) {
  return (
    <>
      <div className="loader" data-loader="" aria-hidden="true">
        <div className="loader__curtain" />
        <div className="loader__dot">
          <div className="loader__rings">
            <span className="loader__ring" />
            <span className="loader__ring loader__ring--inner" />
          </div>
          <span className="loader__label">VIRAAM™ · विराम</span>
        </div>
      </div>

      <section className="hero" id="top" aria-labelledby="hero-title" data-hero="">
        <div className="hero__top">
          <div className="hero__eyebrow-row" data-hero-in="">
            <span className="hero__badge">
              <span className="hero__badge-dot" aria-hidden="true" />
              CENTRAL INDIA'S FIRST IMMERSIVE BREATHWORK EXPERIENCE
            </span>
            <span className="hero__meta-pill">12 SEATS ONLY · NAGPUR</span>
          </div>

          <h1
            className="hero__title"
            id="hero-title"
            aria-label="Everyone gets the best of you. When do you?"
          >
            <span className="note" aria-hidden="true" data-note="">
              <span className="note__txt mono">women only · 12 seats only</span>
              <svg className="note__arrow draw" viewBox="0 0 70 60">
                <path d="M64 8 C 44 6, 22 16, 14 46" />
                <path d="M5 36 L 14 48 L 25 39" />
              </svg>
            </span>

            <span className="ln ln--1" aria-hidden="true">
              <span className="ln__in">
                <span>Everyone</span>
                <span className="pill-img" aria-hidden="true">
                  <img
                    src="/images/hero-breathwork.jpg"
                    alt=""
                    width="864"
                    height="1152"
                  />
                </span>
                <span>gets</span>
              </span>
            </span>

            <span className="ln ln--2" aria-hidden="true">
              <span className="ln__in">
                <span>the best</span>
                <span className="circ">
                  <span>of you.</span>
                  <svg
                    className="draw draw--circle"
                    viewBox="0 0 320 120"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path d="M44 20 C 112 2, 262 4, 302 40 C 332 74, 272 113, 160 115 C 58 117, 8 92, 13 58 C 18 28, 74 12, 134 9" />
                  </svg>
                </span>
              </span>
            </span>

            <span className="ln ln--3" aria-hidden="true">
              <span className="ln__in">
                <span className="mark">
                  <span>When do you?</span>
                  <svg
                    className="draw draw--under"
                    viewBox="0 0 400 40"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path d="M6 20 C 80 10, 160 28, 240 16 S 360 12, 394 18" />
                    <path d="M34 32 C 120 25, 232 35, 362 27" />
                  </svg>
                </span>
              </span>
            </span>
          </h1>

          <div className="hero__foot" data-hero-in="">
            <div className="hero__copy-col">
              <p className="hero__sub">
                One women-only evening to put it all down before 2027 begins.
              </p>
              <div className="hero__meta-pills">
                <span className="hero__meta-pill">Sun, 3 Jan · 5:30–8 PM · Nagpur · 12 seats</span>
              </div>
            </div>

            <div className="hero__cta-col">
              <div className="hero__cta-actions">
                <a
                  className="btn btn--neon btn--lg btn--quiz-anim"
                  href="#reserve"
                  onClick={(e) => {
                    e.preventDefault();
                    onReserveClick();
                  }}
                >
                  <span>Reserve my seat · ₹2,999</span>
                  <span className="btn__orb" aria-hidden="true">
                    →
                  </span>
                </a>
                <a
                  className="btn btn--ink btn--lg btn--quiz-anim"
                  href="#quiz"
                  onClick={(e) => {
                    e.preventDefault();
                    onQuizClick && onQuizClick();
                  }}
                >
                  <span>Take the quiz</span>
                  <span className="btn__orb" aria-hidden="true">
                    →
                  </span>
                </a>
              </div>
              <p className="hero__cta-note">
                12 seats only · Facilitated by Reshmi Verma
              </p>
            </div>
          </div>
        </div>

        <div className="hero__stage" data-hero-stage="">
          <figure className="hero__media" data-hero-media="">
            <img
              src="/images/story-rest.jpg"
              alt="Woman resting peacefully during a guided breathwork session"
              width="1199"
              height="801"
            />
            <figcaption className="hero__media-tag">
              <div className="hero__media-price">₹2,999</div>
              <div className="hero__media-sub">NAGPUR · 12 SEATS ONLY · WOMEN ONLY CIRCLE</div>
            </figcaption>
          </figure>
        </div>
      </section>
    </>
  );
}
