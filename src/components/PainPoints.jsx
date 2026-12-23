import { PAIN_POINTS } from '../data/viraamData';

const FEEL_LINE_1 = 'You look like you have it together.';
const FEEL_LINE_2 = 'Your body knows otherwise.';

export default function PainPoints() {
  return (
    <>
      <section className="feel" id="pain" aria-label="Why you need a pause" data-feel="">
        <p className="feel__kicker mono">VIRAAM™ · विराम</p>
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

        <ol className="pain-list">
          {PAIN_POINTS.map((item) => (
            <li className="pain-item" key={item.num} data-rise="">
              <span className="pain-item__num mono">{item.num}</span>
              <p className="pain-item__text">{item.text}</p>
            </li>
          ))}
        </ol>

        <p className="pain-close" data-rise="">
          You don&apos;t need another holiday to plan.{' '}
          <span className="pain-close__hot">You need a pause.</span>
        </p>
      </section>
    </>
  );
}
