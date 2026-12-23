import { useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import {
  buildRazorpayUrl,
  COUNTRY_CODES,
  PASS_PRICE,
  RAZORPAY_URL,
  SAFETY_PILLARS,
} from '../data/viraamData';
import { db } from '../lib/firebase';

export default function NeonBandAndReserve({ quizResult }) {
  const [fullName, setFullName] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [checkoutUrl, setCheckoutUrl] = useState(RAZORPAY_URL);

  const formattedTotal = PASS_PRICE.toLocaleString('en-IN');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (saving) return;

    const cleanName = fullName.trim();
    const cleanPhone = whatsapp.trim();
    const digitsOnly = cleanPhone.replace(/\D/g, '');
    const formattedWhatsapp = `${countryCode} ${cleanPhone}`.slice(0, 30);
    const cleanEmail = email.trim();

    if (cleanName.length < 2 || cleanName.length > 120) {
      setError('Please enter your full name (at least 2 characters).');
      return;
    }
    if (digitsOnly.length < 7 || formattedWhatsapp.length < 10) {
      setError('Please enter a valid WhatsApp number so we can share the studio address.');
      return;
    }
    if (cleanEmail.length < 5 || cleanEmail.length > 160 || !cleanEmail.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    setSaving(true);

    const razorpayPhone = countryCode === '+91' ? digitsOnly : `${countryCode}${digitsOnly}`;
    const targetUrl = buildRazorpayUrl({
      fullName: cleanName,
      email: cleanEmail,
      phone: razorpayPhone,
    });
    setCheckoutUrl(targetUrl);

    // Pre-open payment window synchronously so browsers never block it after async Firestore write
    const payWin = window.open('about:blank', '_blank');

    try {
      const savePromise = addDoc(collection(db, 'registrations'), {
        fullName: cleanName,
        whatsapp: formattedWhatsapp,
        email: cleanEmail,
        spots: 1,
        pricePerSeat: PASS_PRICE,
        totalAmount: PASS_PRICE,
        status: 'pending',
        quizBadge: quizResult ? `${quizResult.match} · ${quizResult.badge}` : '',
        createdAt: serverTimestamp(),
      });

      await Promise.race([
        savePromise,
        new Promise((resolve) => setTimeout(resolve, 4500)),
      ]);
    } catch (err) {
      console.error('Firestore registration error:', err);
    } finally {
      setSaving(false);
      setSubmitted(true);
      if (payWin) {
        payWin.location.href = targetUrl;
      } else {
        window.open(targetUrl, '_blank', 'noopener,noreferrer');
      }
    }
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
            Inaugural pass, per guest (1 seat per booking).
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
          <p className="reserve-card__kicker mono">WOMEN ONLY · 1 SEAT PER REGISTRATION</p>
          <h3 className="reserve-card__title">Reserve your seat</h3>
          <p className="reserve-card__sub">
            Enter your details below — they auto-fill on Razorpay. Unpaid submissions do not hold
            a seat.
          </p>

          {submitted ? (
            <div className="reserve-confirm">
              <h4>Opening Razorpay Checkout…</h4>
              <p>
                Pass prepared for <strong>{fullName}</strong> (1 seat · ₹{formattedTotal}). Once
                payment finishes, we will send the exact Nagpur venue and preparation notes to{' '}
                <strong>
                  {countryCode} {whatsapp}
                </strong>
                .
              </p>
              <a
                className="btn btn--neon"
                href={checkoutUrl}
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
                Edit my details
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

              <div className="reserve-total">
                <span>1 SEAT · INAUGURAL PASS</span>
                <strong>₹{formattedTotal}</strong>
              </div>

              {error && <p className="reserve-error">{error}</p>}

              <button
                type="submit"
                disabled={saving}
                className="btn btn--neon"
                style={{ width: '100%', justifyContent: 'space-between', opacity: saving ? 0.78 : 1 }}
              >
                <span>
                  {saving ? 'Saving seat & opening Razorpay…' : `Lock my seat & pay ₹${formattedTotal}`}
                </span>
                <span className="btn__orb" aria-hidden="true">
                  →
                </span>
              </button>
              <p className="reserve-note">AUTO-FILLED RAZORPAY CHECKOUT · RAZORPAY.COM/VIRAAM</p>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
