import { MARQUEE_ITEMS, RESHMI_CREDENTIALS, SLOT_ITEMS } from '../data/viraamData';

export default function SlotAndFacilitator() {
  const trackItems = [...SLOT_ITEMS, SLOT_ITEMS[0]];

  return (
    <>
      <section className="slot" aria-labelledby="slot-title">
        <h2 className="slot__line" id="slot-title" data-rise="">
          This evening, you can finally lay down{' '}
          <span className="slot__reel">
            <span className="slot__track" data-reel-track="">
              {trackItems.map((item, idx) => (
                <span className="slot__item" key={`${item}-${idx}`}>
                  {item}
                </span>
              ))}
            </span>
          </span>
        </h2>
        <p className="slot__src mono" data-rise="">
          2.5 HOURS · NO PRIOR EXPERIENCE NEEDED · HELD PERSONALLY BY RESHMI VERMA
        </p>
      </section>

      <section className="members" id="facilitator" aria-labelledby="facilitator-title">
        <div className="marquee" aria-hidden="true">
          <div className="marquee__track" data-marquee-track="">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((text, idx) => (
              <span key={idx} style={{ display: 'inline-flex', alignItems: 'center', gap: '28px' }}>
                <span>{text}</span>
                <span className="marquee__dot" />
              </span>
            ))}
          </div>
        </div>

        <div className="facilitator">
          <figure className="facilitator__frame" data-rise="">
            <img
              src="/images/reshmi.jpeg"
              alt="Reshmi Verma, Functional Nutritionist, Women's Health Practitioner, and Breathwork Facilitator"
              width="960"
              height="1200"
              loading="lazy"
            />
            <figcaption className="facilitator__tag">RESHMI VERMA · YOUR FACILITATOR</figcaption>
          </figure>

          <div>
            <p className="facilitator__kicker mono" data-rise="">
              YOUR FACILITATOR · 18+ YEARS IN HEALTHCARE
            </p>
            <h2 className="facilitator__name" id="facilitator-title" data-rise="">
              Reshmi Verma
            </h2>
            <p className="facilitator__bio" data-rise="">
              A breathwork facilitator, Breath Resilience practitioner and Oxygen Advantage coach,
              Reshmi brings 18+ years in healthcare — and her work as a functional nutritionist and
              gut health coach — into every session. Through those years, she’s seen what living
              on autopilot does to the body: rushing, reacting, holding the breath without
              noticing. To her, a pause isn’t a luxury. It’s where the body resets, the mind clears
              and you come back to yourself.
            </p>
            <div className="facilitator__creds" data-rise="">
              {RESHMI_CREDENTIALS.map((cred, idx) => (
                <span
                  key={cred}
                  className={`cred-pill ${idx === 0 || idx === 6 ? 'cred-pill--accent' : ''}`}
                >
                  {cred}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="rooms" id="photos" aria-label="Inside the Viraam sanctuary">
        <div className="fan" data-fan="">
          <figure className="polaroid" data-polaroid="">
            <img
              src="/images/hero-breathwork.jpg"
              alt="Women resting side by side in the breathwork circle"
              width="864"
              height="1152"
              loading="lazy"
            />
            <figcaption>HEADPHONES ON · WORLD OFF</figcaption>
          </figure>
          <figure className="polaroid" data-polaroid="">
            <img
              src="/images/experience-room.jpg"
              alt="Women-only sanctuary with hands on belly breathing deeply"
              width="832"
              height="1248"
              loading="lazy"
            />
            <figcaption>NAGPUR WOMEN-ONLY CIRCLE</figcaption>
          </figure>
          <figure className="polaroid" data-polaroid="">
            <img
              src="/images/story-rest.jpg"
              alt="Peaceful rest under warm blankets after breathwork"
              width="1199"
              height="801"
              loading="lazy"
            />
            <figcaption>SOFTEN · RELEASE · REST</figcaption>
          </figure>
        </div>
      </section>
    </>
  );
}
