import { useState } from 'react';
import { FAQS, RAZORPAY_URL } from '../data/viraamData';

export default function FaqAndFooter({ onNavigate }) {
  const [openId, setOpenId] = useState(FAQS[0].id);

  return (
    <>
      <section className="faq" id="faq" aria-labelledby="faq-title">
        <h2 id="faq-title" data-rise="">
          Questions people ask.
        </h2>

        <div className="faq__list">
          {FAQS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div className="qa" key={item.id}>
                <h3>
                  <button
                    type="button"
                    className="qa__q"
                    aria-expanded={isOpen}
                    aria-controls={item.id}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                  >
                    <span>{item.q}</span>
                    <span className="qa__icon" aria-hidden="true" />
                  </button>
                </h3>
                <div className={`qa__a ${isOpen ? 'is-open' : ''}`} id={item.id} role="region">
                  <div>
                    <p>{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <footer className="foot" id="footer">
        <div className="foot__hero">
          <div className="foot__art" aria-hidden="true">
            <svg viewBox="0 0 240 240" fill="none" data-foot-orbit="">
              <circle
                data-foot-ring=""
                cx="120"
                cy="120"
                r="64"
                fill="#FFD6EA"
                stroke="#171015"
                strokeWidth="6"
              />
              <circle
                data-foot-dot=""
                cx="120"
                cy="30"
                r="10"
                fill="#FFFBFD"
                stroke="#171015"
                strokeWidth="4"
              />
              <circle data-foot-dot="" cx="198" cy="75" r="10" fill="#FF1486" />
              <circle data-foot-dot="" cx="198" cy="165" r="10" fill="#171015" />
              <circle data-foot-dot="" cx="120" cy="210" r="10" fill="#FF1486" />
              <circle data-foot-dot="" cx="42" cy="165" r="10" fill="#171015" />
              <circle data-foot-dot="" cx="42" cy="75" r="10" fill="#FF1486" />
            </svg>
          </div>

          <div className="foot__headline-wrap">
            <p
              className="foot__close foot__close--lg"
              data-split-chars=""
              aria-label="Women of Nagpur, don't carry 2026 into 2027."
            >
              {'Women of Nagpur,'.split(' ').map((word, wIdx) => (
                <span
                  className="wd"
                  key={`f1w-${wIdx}`}
                  style={{ display: 'inline-block', marginRight: '0.24em' }}
                >
                  {word.split('').map((ch, cIdx) => (
                    <span className="ch" key={`f1-${wIdx}-${cIdx}`}>
                      {ch}
                    </span>
                  ))}
                </span>
              ))}
              <span className="foot__close-accent">
                {"don't carry 2026 into 2027.".split(' ').map((word, wIdx) => (
                  <span
                    className="wd"
                    key={`f2w-${wIdx}`}
                    style={{ display: 'inline-block', marginRight: '0.24em' }}
                  >
                    {word.split('').map((ch, cIdx) => (
                      <span className="ch" key={`f2-${wIdx}-${cIdx}`}>
                        {ch}
                      </span>
                    ))}
                  </span>
                ))}
                <svg
                  className="draw draw--foot"
                  viewBox="0 0 400 32"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path d="M6 16 C 95 6, 210 24, 394 12" />
                  <path d="M36 26 C 145 19, 260 28, 368 21" />
                </svg>
              </span>
            </p>
            <p className="foot__subline" data-rise="">
              2027 will ask a lot of you. Begin it with something for yourself.
            </p>
          </div>
        </div>

        <p className="foot__sign mono">
          VIRAAM<sup className="tm">™</sup> (विराम) · BREATHE WITH RESHMI · NAGPUR · 12 SEATS ONLY
        </p>
        <p className="foot__ps">
          Sun, 3 Jan · 5:30–8 PM · Nagpur · ₹2,999.
        </p>
        <p className="foot__ps foot__ps--contact">
          P.S. Questions? Write to{' '}
          <a href="mailto:support.reshmiverma@gmail.com">support.reshmiverma@gmail.com</a>.
        </p>

        <a
          className="btn btn--neon btn--lg"
          href="#reserve"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('#reserve');
          }}
        >
          <span>Yes, this evening is mine · ₹2,999</span>
          <span className="btn__orb" aria-hidden="true">
            →
          </span>
        </a>

        <nav className="foot__links mono" aria-label="Footer navigation">
          <a
            href="#pain"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('#pain');
            }}
          >
            Why You Need This
          </a>
          <a
            href="#quiz"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('#quiz');
            }}
          >
            Take the Quiz
          </a>
          <a
            href="#week"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('#week');
            }}
          >
            The Experience
          </a>
          <a
            href="#facilitator"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('#facilitator');
            }}
          >
            Reshmi Verma
          </a>
          <a
            href="#faq"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('#faq');
            }}
          >
            Questions
          </a>
          <a href={RAZORPAY_URL} target="_blank" rel="noopener noreferrer">
            Razorpay Checkout
          </a>
          <span>© 2026 VIRAAM™ · Facilitated by Reshmi Verma · Nagpur.</span>
        </nav>
      </footer>
    </>
  );
}
