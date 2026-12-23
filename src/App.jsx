import { lazy, Suspense, useRef, useState } from 'react';
import IslandNav from './components/IslandNav';
import HeroSection from './components/HeroSection';
import FeelAndGather from './components/FeelAndGather';
import JourneyStack from './components/JourneyStack';
import SlotAndFacilitator from './components/SlotAndFacilitator';
import PauseQuiz from './components/PauseQuiz';
import NeonBandAndReserve from './components/NeonBandAndReserve';
import FaqAndFooter from './components/FaqAndFooter';
import { useOddtablesMotion } from './hooks/useOddtablesMotion';

const LazyAdminPage = lazy(() => {
  import('./styles/admin.css');
  return import('./components/AdminPage');
});

export default function App() {
  const isAdminRoute =
    typeof window !== 'undefined' &&
    (window.location.pathname === '/admin' || window.location.pathname === '/admin/');

  const rootRef = useRef(null);
  const lenisRef = useRef(null);
  const [quizResult, setQuizResult] = useState(null);

  useOddtablesMotion(rootRef, lenisRef);

  if (isAdminRoute) {
    return (
      <Suspense fallback={<div style={{ padding: 40, fontFamily: 'sans-serif' }}>Loading admin…</div>}>
        <LazyAdminPage />
      </Suspense>
    );
  }

  const handleNavigate = (target) => {
    const el = document.querySelector(target);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -88 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="lp-root ot2 js" ref={rootRef}>
      <div className="tint" aria-hidden="true" />
      <a className="skip" href="#main">
        Skip to content
      </a>

      <IslandNav onNavigate={handleNavigate} />

      <main id="main">
        <HeroSection
          onReserveClick={() => handleNavigate('#reserve')}
          onQuizClick={() => handleNavigate('#quiz')}
        />
        <FeelAndGather />
        <JourneyStack />
        <SlotAndFacilitator />
        <PauseQuiz
          onComplete={setQuizResult}
          onProceedToPay={() => handleNavigate('#reserve')}
        />
        <NeonBandAndReserve quizResult={quizResult} />
        <FaqAndFooter onNavigate={handleNavigate} />
      </main>

      <div className="grain" aria-hidden="true" />
    </div>
  );
}
