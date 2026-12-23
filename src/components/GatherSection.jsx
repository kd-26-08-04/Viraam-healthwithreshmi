const NODES = [
  { cx: 300, cy: 76, hollow: true }, // Empty spot at 12 o'clock
  { cx: 412, cy: 106, color: '#FF1486' },
  { cx: 494, cy: 188, color: '#171015' },
  { cx: 524, cy: 300, color: '#FF1486' },
  { cx: 494, cy: 412, color: '#171015' },
  { cx: 412, cy: 494, color: '#FF1486' },
  { cx: 300, cy: 524, color: '#171015' },
  { cx: 188, cy: 494, color: '#FF1486' },
  { cx: 106, cy: 412, color: '#171015' },
  { cx: 76, cy: 300, color: '#FF1486' },
  { cx: 106, cy: 188, color: '#171015' },
  { cx: 188, cy: 106, color: '#FF1486' },
];

export default function GatherSection() {
  return (
    <section className="gather" id="gather" aria-labelledby="gather-title" data-gather="">
      <div className="gather__pin">
        <h2 className="visually-hidden" id="gather-title">
          How twelve women in Nagpur gather into one quiet circle
        </h2>

        <div
          className="gather__stage"
          role="img"
          aria-label="Eleven dots drift in and gather around one glowing circle while one empty seat waits at the top."
        >
          <svg className="gather__svg" viewBox="0 0 600 600" fill="none">
            <g data-gather-ring="">
              <circle
                cx="300"
                cy="300"
                r="142"
                fill="#FFD6EA"
                stroke="#171015"
                strokeWidth="11"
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
                12 SEATS ONLY
              </text>
            </g>

            {/* Sparkle bursts matching Oddtables celebrate rays */}
            <g data-gather-burst="" stroke="#FFB8DC" strokeWidth="7" strokeLinecap="round">
              <path d="M474 232 L494 220 M480 245 L502 243 M476 258 L496 268" />
              <path d="M126 368 L106 380 M120 355 L98 357 M124 342 L104 332" />
              <path d="M300 476 L300 500 M286 474 L274 494 M314 474 L326 494" />
            </g>

            {NODES.map((n, idx) => (
              <g data-gather-node="" key={idx}>
                {n.hollow ? (
                  <circle
                    cx={n.cx}
                    cy={n.cy}
                    r="19"
                    fill="#FCF6F9"
                    stroke="#171015"
                    strokeWidth="7"
                  />
                ) : (
                  <circle cx={n.cx} cy={n.cy} r="19" fill={n.color} />
                )}
              </g>
            ))}
          </svg>
        </div>

        <div className="gather__right">
          <ol className="gather__captions">
            <li data-cap="">Eleven women across Nagpur.</li>
            <li data-cap="">One quiet circle. One empty spot.</li>
            <li data-cap="">Sun, 3 Jan. 5:30 PM. Nagpur.</li>
          </ol>
        </div>
      </div>
    </section>
  );
}
