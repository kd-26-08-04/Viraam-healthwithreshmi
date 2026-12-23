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
          <span className="loader__label">VIRAAM · विराम</span>
        </div>
      </div>

      <section className="hero" id="top" aria-labelledby="hero-title" data-hero="">
        <div className="hero__top">
          <div className="hero__eyebrow-row" data-hero-in="">
            <span className="hero__badge">
              <span className="hero__badge-dot" aria-hidden="true" />
              WOMEN ONLY · LIMITED SEATS
            </span>
            <span className="hero__meta-pill">BREATHE WITH RESHMI · NAGPUR</span>
          </div>

          <h1 className="hero__title" id="hero-title">
            <span className="note" aria-hidden="true" data-note="">
              <span className="note__txt mono">pause · reset · reconnect</span>
              <svg className="note__arrow draw" viewBox="0 0 70 60">
                <path d="M64 8 C 44 6, 22 16, 14 46" />
                <path d="M5 36 L 14 48 L 25 39" />
              </svg>
            </span>

            <span className="ln ln--1">
              <span className="ln__in">
                <span>Quiet</span>
                <span className="pill-img" aria-hidden="true">
                  <img
                    src="/images/hero-breathwork.jpg"
                    alt=""
                    width="864"
                    height="1152"
                  />
                </span>
                <span>the rush.</span>
              </span>
            </span>

            <span className="ln ln--2">
              <span className="ln__in">
                <span>Let go of</span>
                <span className="circ">
                  <span>2026</span>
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

            <span className="ln ln--3">
              <span className="ln__in">
                <span className="mark">
                  <span>Welcome 2027.</span>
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
                An intimate, women-only breathwork evening in Nagpur. Put down what 2026 asked of
                you, and walk into 2027 grounded.
              </p>
              <div className="hero__meta-pills">
                <span className="hero__meta-pill">Nagpur · In Person</span>
                <span className="hero__meta-pill">Sun, 3rd Jan • 5:30 – 8 PM</span>
                <span className="hero__meta-pill">Inaugural Pass ₹2,999</span>
              </div>
            </div>

            <div className="hero__cta-col">
              <div className="hero__cta-actions">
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
                <a
                  className="btn btn--neon btn--lg btn--quiz-anim"
                  href="#reserve"
                  onClick={(e) => {
                    e.preventDefault();
                    onReserveClick();
                  }}
                >
                  <span>Book seat · ₹2,999</span>
                  <span className="btn__orb" aria-hidden="true">
                    →
                  </span>
                </a>
              </div>
              <p className="hero__cta-note">
                5 quick Yes/No questions · 1 seat per booking · Facilitated by Reshmi Verma
              </p>
            </div>
          </div>
        </div>

        <div className="hero__stage" data-hero-stage="">
          <figure className="hero__media" data-hero-media="">
            <img
              src="/images/story-rest.jpg"
              alt="Woman resting peacefully on a breathwork mat under a cozy blanket wearing a black silk eye mask and glowing headphones"
              width="1199"
              height="801"
            />
            <figcaption className="hero__media-tag">
              <div className="hero__media-price">₹2,999</div>
              <div className="hero__media-sub">NAGPUR · FILLING FAST · PHONE-FREE SANCTUARY</div>
            </figcaption>
          </figure>
        </div>
      </section>
    </>
  );
}
