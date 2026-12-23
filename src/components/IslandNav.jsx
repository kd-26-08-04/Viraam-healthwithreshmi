import { useState } from 'react';
import { CIRCLE_OPTIONS, EDITION_OPTIONS, NAV_LINKS } from '../data/viraamData';

export default function IslandNav({ onNavigate }) {
  const [openPanel, setOpenPanel] = useState(null); // 'circle' | 'edition' | 'menu' | null
  const [selectedCircle, setSelectedCircle] = useState(CIRCLE_OPTIONS[0]);
  const [selectedEdition, setSelectedEdition] = useState(EDITION_OPTIONS[0]);

  const togglePanel = (panel) => {
    setOpenPanel((prev) => (prev === panel ? null : panel));
  };

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setOpenPanel(null);
    onNavigate(href);
  };

  return (
    <>
      <header className="island" data-island="">
        <a
          className="island__mark"
          href="#top"
          aria-label="VIRAAM, home"
          onClick={(e) => handleLinkClick(e, '#top')}
        >
          <span className="island__pause-orb" aria-hidden="true">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <line x1="4" y1="2" x2="4" y2="10" stroke="#171015" strokeWidth="1.6" strokeLinecap="round" />
              <line x1="8" y1="2" x2="8" y2="10" stroke="#FF1486" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </span>
          <span className="island__wordmark">
            VIRAAM<sup className="tm">™</sup>
          </span>
          <span className="island__hindi">विराम</span>
        </a>

        <button
          className="city-btn"
          type="button"
          aria-haspopup="menu"
          aria-expanded={openPanel === 'circle'}
          onClick={() => togglePanel('circle')}
        >
          <span>{selectedCircle.label}</span>
          <span className="city-btn__chev" aria-hidden="true" />
        </button>

        <button
          className="city-btn city-btn--edition"
          type="button"
          aria-haspopup="listbox"
          aria-expanded={openPanel === 'edition'}
          onClick={() => togglePanel('edition')}
        >
          <span>{selectedEdition.label}</span>
          <span className="city-btn__chev" aria-hidden="true" />
        </button>

        <button
          className="island__menu"
          type="button"
          aria-expanded={openPanel === 'menu'}
          aria-controls="menu"
          aria-label="Toggle navigation menu"
          onClick={() => togglePanel('menu')}
        >
          <span className="burger" aria-hidden="true">
            <i />
            <i />
          </span>
        </button>
      </header>

      {openPanel && (
        <div className="city-scrim" onClick={() => setOpenPanel(null)} aria-hidden="true" />
      )}

      {openPanel === 'circle' && (
        <div className="city-panel" role="menu" aria-label="Circle Experience">
          <p className="city-panel__title mono">The Experience</p>
          <ul className="city-panel__list">
            {CIRCLE_OPTIONS.map((opt) => (
              <li key={opt.id}>
                <button
                  type="button"
                  className="city-panel__item"
                  aria-selected={selectedCircle.id === opt.id}
                  onClick={() => {
                    setSelectedCircle(opt);
                    setOpenPanel(null);
                  }}
                >
                  <strong>{opt.label}</strong>
                  <small className="mono">{opt.meta}</small>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {openPanel === 'edition' && (
        <div className="city-panel" role="listbox" aria-label="Nagpur Session Details">
          <p className="city-panel__title mono">Nagpur Inaugural Circle</p>
          <ul className="city-panel__list">
            {EDITION_OPTIONS.map((opt) => (
              <li key={opt.id}>
                <button
                  type="button"
                  className="city-panel__item"
                  aria-selected={selectedEdition.id === opt.id}
                  onClick={() => {
                    setSelectedEdition(opt);
                    setOpenPanel(null);
                  }}
                >
                  <strong>{opt.label}</strong>
                  <small className="mono">{opt.meta}</small>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {openPanel === 'menu' && (
        <nav className="menu" id="menu" aria-label="Main navigation">
          <ul className="menu__list">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={(e) => handleLinkClick(e, item.href)}>
                  <span>{item.label}</span>
                  <span aria-hidden="true">→</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="menu__foot mono">
            <span>Nagpur · Sun, 3rd Jan · 5:30 to 8 PM</span>
            <span>Facilitated by Reshmi Verma</span>
          </div>
        </nav>
      )}

      <aside className="qbar" aria-label="Take the quiz or book seat" data-qbar="">
        <div className="qbar__dock">
          <a
            className="qbar__quiz"
            href="#quiz"
            onClick={(e) => handleLinkClick(e, '#quiz')}
          >
            <span>Take the quiz</span>
          </a>
          <a
            className="qbar__cta"
            href="#reserve"
            onClick={(e) => handleLinkClick(e, '#reserve')}
          >
            <span>Book seat · ₹2,999</span>
            <span className="qbar__orb" aria-hidden="true">
              →
            </span>
          </a>
        </div>
      </aside>
    </>
  );
}
