const FEEL_LINE_1 = 'When did your nervous system last exhale? You wake up already running, putting everyone else’s needs before your own.';
const FEEL_LINE_2 = 'Viraam brings that pause back to you.';

export default function FeelAndGather() {
  return (
    <>
      <section className="feel" id="story" aria-label="The Invitation" data-feel="">
        <p className="feel__kicker mono">THE INVITATION · विराम</p>
        <p className="feel__text" data-scrub-words="">
          {FEEL_LINE_1.split(' ').map((word, idx) => (
            <span key={`l1-${idx}`}>
              <span className="w">{word}</span>{' '}
            </span>
          ))}
          <span className="w-line">
            {FEEL_LINE_2.split(' ').map((word, idx) => (
              <span key={`l2-${idx}`}>
                <span className="w w--hot">{word}</span>{' '}
              </span>
            ))}
          </span>
        </p>
        <p className="feel__sub" data-rise="">
          Your breath turns shallow, your shoulders forget how to soften, and quiet rest slips out
          of your routine. Conscious connected breathwork, nervous system regulation, and
          facilitated journaling are shared gently, accessible to every woman with no prior
          experience needed.
        </p>
      </section>

      <section className="gather" id="gather" aria-labelledby="gather-title" data-gather="">
        <div className="gather__pin">
          <h2 className="visually-hidden" id="gather-title">
            How women across Nagpur gather into one quiet breath circle
          </h2>

          <div className="gather__stage" role="img" aria-label="Animated breath sanctuary circle">
            <svg className="gather__svg" viewBox="0 0 600 600" fill="none">
              <g data-gather-ring="">
                <circle
                  cx="300"
                  cy="300"
                  r="138"
                  fill="rgba(255, 20, 134, 0.14)"
                  stroke="#171015"
                  strokeWidth="8"
                />
                <circle
                  cx="300"
                  cy="300"
                  r="94"
                  stroke="#FF1486"
                  strokeWidth="2"
                  strokeDasharray="6 8"
                />
                <text
                  x="300"
                  y="296"
                  textAnchor="middle"
                  fill="#171015"
                  style={{ fontFamily: 'var(--devanagari)', fontSize: '34px', fontWeight: 500 }}
                >
                  विराम
                </text>
                <text
                  x="300"
                  y="324"
                  textAnchor="middle"
                  fill="#DB0A6F"
                  style={{
                    fontFamily: 'var(--mono)',
                    fontSize: '11px',
                    letterSpacing: '0.18em',
                  }}
                >
                  PAUSE · RESET
                </text>
              </g>

              {/* 7 Circle Nodes (Oddtables signature orbital circle adapted in Neon Pink & Ink) */}
              <g data-gather-node="">
                <circle cx="300" cy="96" r="22" fill="#FFFBFD" stroke="#171015" strokeWidth="7" />
              </g>
              <g data-gather-node="">
                <circle cx="460" cy="172" r="22" fill="#FF1486" />
              </g>
              <g data-gather-node="">
                <circle cx="498" cy="346" r="22" fill="#171015" />
              </g>
              <g data-gather-node="">
                <circle cx="388" cy="485" r="22" fill="#FF1486" />
              </g>
              <g data-gather-node="">
                <circle cx="212" cy="485" r="22" fill="#171015" />
              </g>
              <g data-gather-node="">
                <circle cx="102" cy="346" r="22" fill="#FF1486" />
              </g>
              <g data-gather-node="">
                <circle cx="140" cy="172" r="22" fill="#171015" />
              </g>
            </svg>
          </div>

          <div className="gather__right">
            <ol className="gather__captions">
              <li data-cap="">You, carrying everything 2026 asked of you.</li>
              <li data-cap="">Women across Nagpur, stepping out of autopilot.</li>
              <li data-cap="">One quiet room. One shared exhale. Sun, 3rd Jan.</li>
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}
