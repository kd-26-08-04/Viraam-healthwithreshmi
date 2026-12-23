import { useState } from 'react';
import { PROMPT_OPTIONS } from '../data/viraamData';

export default function JourneyStack() {
  const [selectedPrompt, setSelectedPrompt] = useState(PROMPT_OPTIONS[0]);

  return (
    <section className="week" id="week" aria-labelledby="week-title">
      <div className="week__aside">
        <p className="week__kicker mono">INSIDE THE ROOM</p>
        <h2 className="week__title" id="week-title" data-rise="">
          Your 2.5 hour immersive journey
        </h2>
        <p className="week__desc" data-rise="">
          Five unhurried phases — conscious connected breathwork, immersive sound, facilitated
          journaling, and quiet integration. Some moments stay a surprise.
        </p>
      </div>

      <ol className="stack" data-stack="">
        <li className="card card--paper" data-card="" style={{ '--i': 0 }}>
          <div className="card__in">
            <p className="card__when mono">
              <span>Phase 01 · 5:30 PM</span>
              <span>Arrive as you are</span>
            </p>
            <h3 className="card__day">Leave the noise at the door.</h3>
            <p className="card__body">
              Step into a phone-free, softly lit women-only space in Nagpur. Settle onto your mat
              with warm tea before the world slows down.
            </p>
            <div className="try">
              <p className="try__q">Which pattern from 2026 are you ready to lay down?</p>
              <div className="try__opts" role="group" aria-label="Reflection prompt">
                {PROMPT_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className="opt"
                    aria-pressed={selectedPrompt.id === opt.id}
                    onClick={() => setSelectedPrompt(opt)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <p className="try__note" aria-live="polite">
                {selectedPrompt.response}
              </p>
            </div>
          </div>
        </li>

        <li className="card card--blush" data-card="" style={{ '--i': 1 }}>
          <div className="card__in">
            <p className="card__when mono">
              <span>Phase 02 · Sound &amp; Breath</span>
              <span>First in Central India</span>
            </p>
            <h3 className="card__day">The breath journey.</h3>
            <p className="card__body">
              Conscious connected breathwork, carried by curated sound through wireless headphones
              and black silk eye masks — safely cued by Reshmi.
            </p>
            <div className="card__drop">
              <div className="card__clock" aria-hidden="true">
                <svg viewBox="0 0 120 120" fill="none">
                  <circle cx="60" cy="60" r="52" fill="#FFFBFD" stroke="#171015" strokeWidth="4" />
                  <circle cx="60" cy="60" r="42" stroke="#FF1486" strokeWidth="1.5" strokeDasharray="3 5" />
                  <line
                    data-clock-hour=""
                    x1="60"
                    y1="60"
                    x2="60"
                    y2="34"
                    stroke="#171015"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <line
                    data-clock-min=""
                    x1="60"
                    y1="60"
                    x2="60"
                    y2="22"
                    stroke="#FF1486"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                  <circle cx="60" cy="60" r="5" fill="#171015" />
                  <circle cx="98" cy="24" r="14" fill="#FF1486" stroke="#FFFBFD" strokeWidth="3" />
                </svg>
              </div>
              <blockquote className="bubble">
                <p className="bubble__from mono">VIRAAM · NAGPUR CONFIRMATION</p>
                <p>
                  Your spot is confirmed for <strong>Sun, 3rd Jan · 5:30–8:00 PM</strong>. Mat,
                  blanket, eye mask &amp; headphones are ready for you — just bring water and warm
                  socks.
                </p>
                <span className="bubble__time mono">Sent on WhatsApp after checkout</span>
              </blockquote>
            </div>
          </div>
        </li>

        <li className="card card--ink" data-card="" style={{ '--i': 2 }}>
          <div className="card__in">
            <p className="card__when mono">
              <span>Phase 03 &amp; 04 · Reflection</span>
              <span>Release 2026 · Choose 2027</span>
            </p>
            <h3 className="card__day">Put down what you’ve been carrying.</h3>
            <p className="card__body">
              Guided nervous system regulation and facilitated journaling: honour what 2026 asked
              of you, and leave knowing what truly matters in 2027.
            </p>
            <figure className="card__media">
              <img
                src="/images/experience-room.jpg"
                alt="Intimate circle of women resting on mats with hands on their belly, black eye masks, and glowing headphone rings"
                width="832"
                height="1248"
                loading="lazy"
              />
            </figure>
          </div>
        </li>

        <li className="card card--neon" data-card="" style={{ '--i': 3 }}>
          <div className="card__in">
            <p className="card__when mono">
              <span>Phase 05 · Integration</span>
              <span>The Pause · 8:00 PM</span>
            </p>
            <h3 className="card__day">The stillness you came for.</h3>
            <p className="card__body">
              Rest under warm blankets in unhurried silence. Walk back into your evening feeling
              clear, softened, and deeply grounded.
            </p>
            <figure className="card__media">
              <img
                src="/images/hero-breathwork.jpg"
                alt="Two women resting peacefully side by side on mats under cozy blankets with black silk eye masks and glowing headphones"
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
