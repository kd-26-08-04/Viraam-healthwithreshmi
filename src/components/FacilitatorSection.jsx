import { RESHMI_CREDENTIALS } from '../data/viraamData';

export default function FacilitatorSection() {
  return (
    <section className="members" id="facilitator" aria-labelledby="facilitator-title">
      <div className="facilitator">
        <figure className="facilitator__frame" data-rise="">
          <img
            src="/images/reshmi.jpeg"
            alt="Reshmi Verma, Breathwork Facilitator and Oxygen Advantage Coach"
            width="960"
            height="1200"
            loading="lazy"
          />
          <figcaption className="facilitator__tag">RESHMI VERMA · YOUR FACILITATOR</figcaption>
        </figure>

        <div>
          <p className="facilitator__kicker mono" data-rise="">
            HELD PERSONALLY BY
          </p>
          <h2 className="facilitator__name" id="facilitator-title" data-rise="">
            Reshmi Verma
          </h2>
          <p className="facilitator__bio" data-rise="">
            With 18+ years in healthcare, Reshmi has seen what living on autopilot does to a
            woman&apos;s body. She holds VIRAAM as a calm, unhurried evening where you can finally
            exhale and return to yourself.
          </p>
          <div className="facilitator__creds" data-rise="">
            {RESHMI_CREDENTIALS.map((cred, idx) => (
              <span
                key={cred}
                className={`cred-pill ${idx === 0 || idx === 1 ? 'cred-pill--accent' : ''}`}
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
