import { RESHMI_CREDENTIALS } from '../data/viraamData';

export default function FacilitatorSection() {
  return (
    <section className="members" id="facilitator" aria-labelledby="facilitator-title">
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
            YOUR FACILITATOR
          </p>
          <h2 className="facilitator__name" id="facilitator-title" data-rise="">
            Reshmi Verma
          </h2>
          <p className="facilitator__bio" data-rise="">
            A breathwork facilitator, Breath Resilience practitioner and Oxygen Advantage coach,
            Reshmi brings 18+ years in healthcare, and her work as a functional nutritionist and
            gut health coach, into every session. Through those years, she’s seen what living on
            autopilot does to the body: rushing, reacting, holding the breath without noticing. To
            her, a pause isn’t a luxury. It’s where the body resets, the mind clears and you come
            back to yourself. VIRAAM™ is the space she holds for exactly that.
          </p>
          <div className="facilitator__creds" data-rise="">
            {RESHMI_CREDENTIALS.map((cred, idx) => (
              <span
                key={cred}
                className={`cred-pill ${idx === 0 || idx === 4 ? 'cred-pill--accent' : ''}`}
              >
                {cred}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
