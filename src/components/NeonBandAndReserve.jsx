import { useState } from 'react';
import { COUNTRY_CODES, PASS_PRICE, RAZORPAY_URL, SAFETY_PILLARS } from '../data/viraamData';

export default function NeonBandAndReserve({ quizResult }) {
  const [fullName, setFullName] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [seats, setSeats] = useState(1);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const totalAmount = PASS_PRICE * seats;
  const formattedTotal = totalAmount.toLocaleString('en-IN');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (whatsapp.replace(/\D/g, '').length < 7) {
      setError('Please enter a valid WhatsApp number so we can share the studio address.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    setSubmitted(true);
    window.open(RAZORPAY_URL, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <section className="safety" id="safety" aria-labelledby="safety-title">
        <h2 id="safety-title" data-rise="">
          Held with care, by design.
        </h2>
        <ul className="safety__list">
          {SAFETY_PILLARS.map((item) => (
            <li key={item.title} data-rise="">
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="price" id="price" aria-labelledby="price-title">
        <div>
          <p className="price__eyebrow mono" data-rise="">
            JOIN THE WOMEN-ONLY CIRCLE · FILLING FAST
          </p>
          <h2 className="price__amount" id="price-title">
            <span className="price__rupee">₹</span>
            <span data-split-chars="" aria-label="2,999">
              {'2,999'.split('').map((ch, idx) => (
                <span className="ch" key={idx}>
                  {ch}
                </span>
              ))}
            </span>
          </h2>
          <p className="price__per" data-rise="">
            Inaugural pass, per guest.
          </p>
          <p className="price__body" data-rise="">
            Nagpur (In Person) · Sun, 3rd Jan • 5:30 – 8 PM. Theme: Letting Go of 2026 &amp;
            Welcoming 2027.
          </p>
          <ul className="price__highlights" data-rise="">
            <li>Immersive breathwork through sound — a first in Central India</li>
            <li>Mats, cozy blankets, black silk eye masks &amp; headphones included</li>
            <li>Exclusively for women, limited seats, held personally by Reshmi</li>
            <li>Instant Razorpay checkout · Exact studio address shared on WhatsApp</li>
          </ul>
        </div>

        <div className="reserve-card" id="reserve" data-rise="">
          {quizResult && (
            <div className="reserve-quiz-pill mono">
              <span>✦ {quizResult.match}</span>
              <span>·</span>
              <span>{quizResult.badge}</span>
            </div>
          )}
          <p className="reserve-card__kicker mono">WOMEN ONLY · SEATS CONFIRMED ON PAYMENT</p>
          <h3 className="reserve-card__title">Reserve your seat</h3>
          <p className="reserve-card__sub">
            Enter your details below and complete payment via Razorpay. Unpaid submissions do not
            hold a seat.
          </p>

          {submitted ? (
            <div className="reserve-confirm">
              <h4>Opening Razorpay Checkout…</h4>
              <p>
                Pass reserved for <strong>{fullName}</strong> ({seats}{' '}
                {seats === 1 ? 'seat' : 'seats'} · ₹{formattedTotal}). Once payment finishes, we
                will send the exact Nagpur venue and preparation notes to{' '}
                <strong>
                  {countryCode} {whatsapp}
                </strong>
                .
              </p>
              <a
                className="btn btn--neon"
                href={RAZORPAY_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Proceed to Razorpay</span>
                <span className="btn__orb" aria-hidden="true">
                  →
                </span>
              </a>
              <button
                type="button"
                className="opt"
                onClick={() => setSubmitted(false)}
                style={{ justifySelf: 'start' }}
              >
                Edit or reserve additional seats
              </button>
            </div>
          ) : (
            <form className="reserve-form" onSubmit={handleSubmit} noValidate>
              <div className="field">
                <label htmlFor="viraam-name">FULL NAME</label>
                <input
                  id="viraam-name"
                  type="text"
                  placeholder="Your full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="viraam-phone">WHATSAPP NUMBER</label>
                <div className="phone-row">
                  <select
                    aria-label="Country code"
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                  >
                    {COUNTRY_CODES.map((c) => (
                      <option key={c.label} value={c.code}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                  <input
                    id="viraam-phone"
                    type="tel"
                    placeholder="98XXX XXXXX"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="field">
                <label htmlFor="viraam-email">EMAIL ADDRESS</label>
                <input
                  id="viraam-email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="viraam-seats">NUMBER OF SEATS</label>
                <select
                  id="viraam-seats"
                  value={seats}
                  onChange={(e) => setSeats(Number(e.target.value))}
                >
                  <option value={1}>1 seat — ₹2,999</option>
                  <option value={2}>2 seats — ₹5,998</option>
                  <option value={3}>3 seats — ₹8,997</option>
                  <option value={4}>4 seats — ₹11,996</option>
                </select>
              </div>

              <div className="reserve-total">
                <span>PASS TOTAL</span>
                <strong>₹{formattedTotal}</strong>
              </div>

              {error && <p className="reserve-error">{error}</p>}

              <button type="submit" className="btn btn--neon" style={{ width: '100%', justifyContent: 'space-between' }}>
                <span>Lock my seat &amp; pay ₹{formattedTotal}</span>
                <span className="btn__orb" aria-hidden="true">
                  →
                </span>
              </button>
              <p className="reserve-note">INSTANT REDIRECT TO RAZORPAY CHECKOUT</p>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
