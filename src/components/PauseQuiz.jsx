import { useState } from 'react';
import { PAUSE_QUIZ, getQuizOutcome } from '../data/viraamData';

export default function PauseQuiz({ onComplete, onProceedToPay }) {
  const [step, setStep] = useState(0); // 0..2 questions, 3 = result
  const [answers, setAnswers] = useState({});
  const [animating, setAnimating] = useState(false);

  const total = PAUSE_QUIZ.length;
  const isFinished = step >= total;
  const currentQ = PAUSE_QUIZ[step];

  const yesCount = Object.values(answers).filter((v) => v === 'yes').length;
  const outcome = getQuizOutcome(yesCount);

  const handleAnswer = (choice) => {
    if (animating || !currentQ) return;
    const nextAnswers = { ...answers, [currentQ.id]: choice };
    setAnswers(nextAnswers);
    setAnimating(true);

    setTimeout(() => {
      const nextStep = step + 1;
      setStep(nextStep);
      setAnimating(false);
      if (nextStep >= total && onComplete) {
        const count = Object.values(nextAnswers).filter((v) => v === 'yes').length;
        onComplete(getQuizOutcome(count));
      }
    }, 180);
  };

  const handleRetake = () => {
    setAnswers({});
    setStep(0);
    if (onComplete) onComplete(null);
  };

  const progressPct = isFinished ? 100 : ((step + 1) / total) * 100;

  return (
    <section className="quiz-sec" id="quiz" aria-labelledby="quiz-title">
      <div className="quiz-showcase" data-rise="">
        <div className="quiz-sec__grid">
          <div className="quiz-sec__intro">
            <span className="quiz-live-pill mono">
              <span className="hero__badge-dot" aria-hidden="true" />
              QUICK QUIZ · 3 QUESTIONS
            </span>
            <h2 className="quiz-sec__title" id="quiz-title">
              Take the quiz. Get an honest answer.
            </h2>
            <p className="quiz-sec__sub">
              Three quick Yes or No questions with no sign-up required. See if this evening is
              genuinely what you need right now.
            </p>
            <div className="quiz-sec__stats mono">
              <span>3 QUESTIONS</span>
              <span>·</span>
              <span>YES OR NO</span>
              <span>·</span>
              <span>12 SEATS ONLY</span>
            </div>
          </div>

          <div className="quiz-card">
            <div className="quiz-card__bar" aria-hidden="true">
              <div className="quiz-card__fill" style={{ width: `${progressPct}%` }} />
            </div>

            {!isFinished ? (
              <div className={`quiz-card__body ${animating ? 'is-fading' : ''}`}>
                <div className="quiz-card__top mono">
                  <span>
                    QUESTION {String(step + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                  </span>
                  {step > 0 && (
                    <button
                      type="button"
                      className="quiz-back"
                      onClick={() => setStep((s) => Math.max(0, s - 1))}
                    >
                      ← Back
                    </button>
                  )}
                </div>

                <h3 className="quiz-card__q">{currentQ.question}</h3>

                <div className="quiz-yn" role="group" aria-label="Yes or No answer choices">
                  <button
                    type="button"
                    className={`quiz-yn__btn quiz-yn__btn--yes ${
                      answers[currentQ.id] === 'yes' ? 'is-picked' : ''
                    }`}
                    onClick={() => handleAnswer('yes')}
                  >
                    <span className="quiz-yn__tag mono">YES</span>
                    <span className="quiz-yn__txt">{currentQ.yesLabel}</span>
                    <span className="quiz-yn__arrow" aria-hidden="true">
                      →
                    </span>
                  </button>

                  <button
                    type="button"
                    className={`quiz-yn__btn quiz-yn__btn--no ${
                      answers[currentQ.id] === 'no' ? 'is-picked' : ''
                    }`}
                    onClick={() => handleAnswer('no')}
                  >
                    <span className="quiz-yn__tag mono">NO</span>
                    <span className="quiz-yn__txt">{currentQ.noLabel}</span>
                    <span className="quiz-yn__arrow" aria-hidden="true">
                      →
                    </span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="quiz-result">
                <div className="quiz-result__head">
                  <span className="quiz-result__match mono">{outcome.match}</span>
                  <span className="quiz-result__badge mono">{outcome.badge}</span>
                </div>

                <h3 className="quiz-result__title">{outcome.headline}</h3>
                <p className="quiz-result__summary">{outcome.summary}</p>

                <ul className="quiz-result__perks">
                  <li>Sun, 3 Jan · 5:30–8 PM · Nagpur · 12 seats only</li>
                  <li>Guided breathwork, sound, and quiet stillness</li>
                  <li>Held personally by Reshmi Verma · ₹2,999</li>
                </ul>

                <div className="quiz-result__actions">
                  <button
                    type="button"
                    className="btn btn--neon btn--lg"
                    onClick={() => onProceedToPay && onProceedToPay()}
                  >
                    <span>{outcome.cta}</span>
                    <span className="btn__orb" aria-hidden="true">
                      →
                    </span>
                  </button>
                  <button type="button" className="quiz-retake mono" onClick={handleRetake}>
                    Retake quiz
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
