import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export function useOddtablesMotion(rootRef, lenisRef) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    if (lenisRef) {
      lenisRef.current = lenis;
    }

    lenis.on('scroll', ScrollTrigger.update);
    const tickerCallback = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set('[data-loader]', { display: 'none' });
        gsap.set('[data-hero-in], .ln__in, [data-rise], .w, [data-cap]', {
          opacity: 1,
          y: 0,
          x: 0,
          clearProps: 'transform',
        });
        return;
      }

      // 1. Loader curtain lift + Hero entrance
      const loader = root.querySelector('[data-loader]');
      const curtain = root.querySelector('.loader__curtain');
      const dot = root.querySelector('.loader__dot');
      const drawPaths = gsap.utils.toArray('.hero .draw path');

      drawPaths.forEach((p) => {
        const len = p.getTotalLength ? p.getTotalLength() : 400;
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });

      const introTl = gsap.timeline({
        onComplete: () => {
          if (loader) loader.style.display = 'none';
        },
      });

      introTl
        .to(dot, { scale: 0.5, opacity: 0, duration: 0.35, delay: 0.45, ease: 'power2.in' })
        .to(curtain, { yPercent: -105, duration: 0.78, ease: 'power4.inOut' }, '-=0.1')
        .from(
          '.hero .ln__in',
          { yPercent: 115, duration: 0.85, stagger: 0.1, ease: 'power4.out' },
          '-=0.45'
        )
        .from(
          '[data-hero-in]',
          { y: 24, opacity: 0, duration: 0.7, ease: 'power3.out' },
          '-=0.5'
        )
        .from(
          '[data-note]',
          { y: 12, opacity: 0, duration: 0.5, ease: 'power2.out' },
          '-=0.5'
        )
        .to(
          drawPaths,
          { strokeDashoffset: 0, duration: 0.9, stagger: 0.16, ease: 'power2.inOut' },
          '-=0.55'
        );

      // 2. Hero stage clip-path expansion
      const heroStage = root.querySelector('[data-hero-stage]');
      const heroMedia = root.querySelector('[data-hero-media]');
      const heroImg = heroMedia?.querySelector('img');

      if (heroStage && heroMedia) {
        const heroScroll = gsap.timeline({
          scrollTrigger: {
            trigger: heroStage,
            start: 'top 72%',
            end: 'bottom 35%',
            scrub: 0.9,
          },
        });
        heroScroll
          .to(heroMedia, { clipPath: 'inset(0% 0vw round 0px)', ease: 'none' }, 0)
          .to(heroImg, { scale: 1, ease: 'none' }, 0);
      }

      // 3. Sticky Bottom Dual Pill Bar (qbar)
      const qbar = root.querySelector('[data-qbar]');
      const reserveSection = root.querySelector('#reserve');
      if (qbar && heroStage) {
        gsap.set(qbar, { y: 110, opacity: 0 });
        const toggleQbar = (show) => {
          qbar.classList.toggle('is-visible', show);
          gsap.to(qbar, {
            y: show ? 0 : 110,
            opacity: show ? 1 : 0,
            duration: 0.4,
            ease: 'power3.out',
            overwrite: 'auto',
          });
        };

        ScrollTrigger.create({
          trigger: heroStage,
          start: 'bottom 85%',
          endTrigger: reserveSection || 'footer',
          end: 'top 75%',
          onEnter: () => toggleQbar(true),
          onLeave: () => toggleQbar(false),
          onEnterBack: () => toggleQbar(true),
          onLeaveBack: () => toggleQbar(false),
        });
      }

      // 4. Feel word-by-word scrubbed opacity reveal
      const feelWords = gsap.utils.toArray('[data-scrub-words] .w');
      if (feelWords.length) {
        gsap.to(feelWords, {
          opacity: 1,
          stagger: 0.06,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-feel]',
            start: 'top 86%',
            end: 'center 58%',
            scrub: 0.7,
          },
        });
      }

      // 5. Gather pinned orbital choreography
      const gatherPin = root.querySelector('.gather__pin');
      const gatherNodes = gsap.utils.toArray('[data-gather-node]');
      const gatherRing = root.querySelector('[data-gather-ring]');
      const gatherBurst = root.querySelector('[data-gather-burst]');
      const gatherCaps = gsap.utils.toArray('[data-cap]');

      if (gatherPin && gatherNodes.length) {
        const scatteredOffsets = [
          { x: 0, y: -220, scale: 0.65 },
          { x: 210, y: -180, scale: 0.7 },
          { x: 260, y: -40, scale: 0.6 },
          { x: 220, y: 120, scale: 0.75 },
          { x: 140, y: 220, scale: 0.65 },
          { x: 40, y: 240, scale: 0.6 },
          { x: -110, y: 210, scale: 0.7 },
          { x: -220, y: 140, scale: 0.65 },
          { x: -260, y: 20, scale: 0.6 },
          { x: -240, y: -110, scale: 0.75 },
          { x: -180, y: -200, scale: 0.65 },
          { x: -70, y: -230, scale: 0.7 },
        ];

        gatherNodes.forEach((node, i) => {
          const off = scatteredOffsets[i % scatteredOffsets.length];
          gsap.set(node, { x: off.x, y: off.y, scale: off.scale, opacity: 0.3 });
        });
        if (gatherRing) {
          gsap.set(gatherRing, { scale: 0.5, opacity: 0.25, transformOrigin: 'center center' });
        }
        if (gatherBurst) {
          gsap.set(gatherBurst, { scale: 0.4, opacity: 0, transformOrigin: 'center center' });
        }
        if (gatherCaps.length) {
          gsap.set(gatherCaps[0], { opacity: 1, y: 0 });
        }

        const gatherTl = gsap.timeline({
          scrollTrigger: {
            trigger: '[data-gather]',
            start: 'top top',
            end: '+=1800',
            pin: gatherPin,
            scrub: 0.85,
            anticipatePin: 1,
          },
        });

        gatherTl
          .to(
            gatherNodes,
            { x: 0, y: 0, scale: 1, opacity: 1, stagger: 0.03, duration: 0.8, ease: 'power2.out' },
            0
          )
          .to(
            gatherRing,
            { scale: 1, opacity: 1, duration: 0.8, ease: 'power2.out' },
            0.1
          );

        if (gatherBurst) {
          gatherTl.to(
            gatherBurst,
            { scale: 1, opacity: 1, duration: 0.25, ease: 'back.out(1.7)' },
            0.72
          );
        }

        if (gatherCaps.length >= 3) {
          gatherTl
            .to(gatherCaps[0], { opacity: 0, y: -24, duration: 0.25 }, 0.3)
            .fromTo(
              gatherCaps[1],
              { opacity: 0, y: 24 },
              { opacity: 1, y: 0, duration: 0.28 },
              0.38
            )
            .to(gatherCaps[1], { opacity: 0, y: -24, duration: 0.25 }, 0.7)
            .fromTo(
              gatherCaps[2],
              { opacity: 0, y: 24 },
              { opacity: 1, y: 0, duration: 0.28 },
              0.78
            );
        }
      }

      // 6. Stacking Cards subtle depth scale-down
      const cards = gsap.utils.toArray('[data-card]');
      cards.forEach((card, idx) => {
        if (idx === cards.length - 1) return;
        const inner = card.querySelector('.card__in');
        const nextCard = cards[idx + 1];
        if (!inner || !nextCard) return;

        gsap.to(inner, {
          scale: 0.92,
          yPercent: -3,
          ease: 'none',
          scrollTrigger: {
            trigger: nextCard,
            start: 'top 75%',
            end: 'top 20%',
            scrub: true,
          },
        });
      });

      // Card 2 clock hand rotation
      const clockMin = root.querySelector('[data-clock-min]');
      const clockHour = root.querySelector('[data-clock-hour]');
      if (clockMin && clockHour) {
        gsap.to(clockMin, {
          rotation: 360,
          transformOrigin: '50% 90%',
          duration: 7,
          repeat: -1,
          ease: 'linear',
        });
        gsap.to(clockHour, {
          rotation: 30,
          transformOrigin: '50% 90%',
          duration: 7,
          repeat: -1,
          ease: 'linear',
        });
      }

      // 7. Slot Machine vertical reel
      const reelTrack = root.querySelector('[data-reel-track]');
      if (reelTrack) {
        const items = reelTrack.querySelectorAll('.slot__item');
        const total = items.length - 1; // last is clone of first
        if (total > 0) {
          const stepPct = 100 / items.length;
          const slotTl = gsap.timeline({ repeat: -1 });
          for (let i = 1; i <= total; i++) {
            slotTl.to(reelTrack, {
              yPercent: -stepPct * i,
              duration: 0.65,
              delay: 1.5,
              ease: 'power3.inOut',
            });
          }
          slotTl.set(reelTrack, { yPercent: 0 });
        }
      }

      // 8. Continuous horizontal marquee
      const marqueeTrack = root.querySelector('[data-marquee-track]');
      if (marqueeTrack) {
        gsap.to(marqueeTrack, {
          xPercent: -50,
          duration: 32,
          ease: 'none',
          repeat: -1,
        });
      }

      // 9. Polaroid 3-card fan on scroll
      const fan = root.querySelector('[data-fan]');
      const polaroids = gsap.utils.toArray('[data-polaroid]');
      if (fan && polaroids.length === 3) {
        const mm = gsap.matchMedia();
        mm.add('(min-width: 768px)', () => {
          const spread = Math.min(window.innerWidth * 0.29, 410);
          gsap.set(polaroids[0], { xPercent: -50, yPercent: -50, x: -45, rotate: -3 });
          gsap.set(polaroids[1], { xPercent: -50, yPercent: -50, x: 0, rotate: 0, zIndex: 2 });
          gsap.set(polaroids[2], { xPercent: -50, yPercent: -50, x: 45, rotate: 3 });

          const fanTl = gsap.timeline({
            scrollTrigger: {
              trigger: fan,
              start: 'top 86%',
              end: 'center 52%',
              scrub: 0.85,
            },
          });
          fanTl
            .to(polaroids[0], { x: -spread, y: 20, rotate: -13, ease: 'none' }, 0)
            .to(polaroids[1], { y: -26, rotate: 2, ease: 'none' }, 0)
            .to(polaroids[2], { x: spread, y: 24, rotate: 12, ease: 'none' }, 0);
        });

        mm.add('(max-width: 767px)', () => {
          const mobileSpread = Math.min(window.innerWidth * 0.3, 125);
          gsap.set(polaroids[0], { xPercent: -50, yPercent: -50, x: -30, rotate: -3 });
          gsap.set(polaroids[1], { xPercent: -50, yPercent: -50, x: 0, rotate: 0, zIndex: 2 });
          gsap.set(polaroids[2], { xPercent: -50, yPercent: -50, x: 30, rotate: 3 });

          const fanMobTl = gsap.timeline({
            scrollTrigger: {
              trigger: fan,
              start: 'top 88%',
              end: 'center 55%',
              scrub: 0.8,
            },
          });
          fanMobTl
            .to(polaroids[0], { x: -mobileSpread, y: 14, rotate: -13, ease: 'none' }, 0)
            .to(polaroids[1], { y: -16, rotate: 2, ease: 'none' }, 0)
            .to(polaroids[2], { x: mobileSpread, y: 16, rotate: 12, ease: 'none' }, 0);
        });
      }

      // 10. Fullscreen Neon Pink tint transition for Price + Reserve
      const tint = root.querySelector('.tint');
      const priceEl = root.querySelector('#price');
      if (tint && priceEl) {
        ScrollTrigger.create({
          trigger: priceEl,
          start: 'top 62%',
          end: 'bottom 38%',
          onEnter: () => gsap.to(tint, { opacity: 1, duration: 0.55, ease: 'power2.out' }),
          onLeave: () => gsap.to(tint, { opacity: 0, duration: 0.55, ease: 'power2.out' }),
          onEnterBack: () => gsap.to(tint, { opacity: 1, duration: 0.55, ease: 'power2.out' }),
          onLeaveBack: () => gsap.to(tint, { opacity: 0, duration: 0.55, ease: 'power2.out' }),
        });
      }

      // 11. Generic [data-rise] and [data-split-chars] scroll reveals
      gsap.utils.toArray('[data-rise]').forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });

      gsap.utils.toArray('[data-split-chars]').forEach((container) => {
        const chars = container.querySelectorAll('.ch');
        if (!chars.length) return;
        gsap.from(chars, {
          yPercent: 45,
          opacity: 0,
          duration: 0.45,
          stagger: chars.length > 15 ? 0.014 : 0.035,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: container,
            start: 'top 92%',
            once: true,
          },
        });
      });

      // Footer orbital gather-in entrance + gentle loop + hand-drawn underline
      const footEl = root.querySelector('#footer');
      const footArt = root.querySelector('[data-foot-orbit]');
      const footDots = gsap.utils.toArray('[data-foot-dot]');
      const footRing = root.querySelector('[data-foot-ring]');
      const footDraws = gsap.utils.toArray('.draw--foot path');

      footDraws.forEach((p) => {
        const len = p.getTotalLength ? p.getTotalLength() : 400;
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });

      if (footEl && footArt) {
        const dotStarts = [
          { x: 0, y: -38, scale: 0.4 },
          { x: 34, y: -20, scale: 0.4 },
          { x: 34, y: 20, scale: 0.4 },
          { x: 0, y: 38, scale: 0.4 },
          { x: -34, y: 20, scale: 0.4 },
          { x: -34, y: -20, scale: 0.4 },
        ];
        footDots.forEach((d, i) => {
          const s = dotStarts[i % dotStarts.length];
          gsap.set(d, { x: s.x, y: s.y, scale: s.scale, opacity: 0, transformOrigin: 'center center' });
        });
        if (footRing) {
          gsap.set(footRing, { scale: 0.65, opacity: 0.2, transformOrigin: 'center center' });
        }

        const footTl = gsap.timeline({
          scrollTrigger: {
            trigger: footEl,
            start: 'top 84%',
            once: true,
          },
        });

        footTl
          .to(footRing, { scale: 1, opacity: 1, duration: 0.7, ease: 'back.out(1.6)' }, 0)
          .to(
            footDots,
            { x: 0, y: 0, scale: 1, opacity: 1, duration: 0.75, stagger: 0.06, ease: 'back.out(1.5)' },
            0.12
          )
          .to(
            footDraws,
            { strokeDashoffset: 0, duration: 0.85, stagger: 0.14, ease: 'power2.inOut' },
            0.35
          );

        gsap.to(footArt, {
          rotation: 360,
          duration: 42,
          repeat: -1,
          ease: 'none',
          transformOrigin: 'center center',
        });
      }
    }, root);

    return () => {
      ctx.revert();
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
    };
  }, [rootRef, lenisRef]);
}
