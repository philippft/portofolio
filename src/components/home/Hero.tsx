"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { isPlaceholder, isProduction, profile, ui } from "@/content/content";
import { useLang } from "@/lib/i18n";
import { Fill } from "@/components/Fill";
import { hasSeenIntro, IntroOverlay } from "@/components/IntroOverlay";
import { Navbar } from "@/components/Navbar";
import { IdCard, type CardIntroMode } from "./IdCard";

type TextRevealMode = "static" | "hidden" | "reveal" | "subtle";

const HERO_EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const { t } = useLang();
  const hideAvailableFrom = isProduction && isPlaceholder(profile.availableFrom);

  // Start in "static" so SSR HTML renders full hero content with zero hydration mismatch.
  const [showOverlay, setShowOverlay] = useState(false);
  const [cardMode, setCardMode] = useState<CardIntroMode>("static");
  const [textMode, setTextMode] = useState<TextRevealMode>("static");
  const [tiltReady, setTiltReady] = useState(false);
  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      delete document.documentElement.dataset.intro;
      setCardMode("static");
      setTextMode("static");
      setTiltReady(false);
      return;
    }

    if (hasSeenIntro()) {
      delete document.documentElement.dataset.intro;
      setCardMode("subtle");
      setTextMode("subtle");
      setTiltReady(true);
      return;
    }

    setShowOverlay(true);
    setCardMode("waiting");
    setTextMode("hidden");
    setTiltReady(false);

    return () => clearTimers();
  }, [clearTimers]);

  const handleOverlayExitStart = useCallback(
    (skipped: boolean) => {
      clearTimers();
      const dropDelay = skipped ? 0 : 200; // 1.4s total on full timeline
      const textDelay = skipped ? 350 : 600; // 1.8s total on full timeline
      const tiltDelay = dropDelay + 1100; // after lanyard settles (~2.5s)

      timersRef.current.push(
        window.setTimeout(() => setCardMode("drop"), dropDelay),
        window.setTimeout(() => setTextMode("reveal"), textDelay),
        window.setTimeout(() => setTiltReady(true), tiltDelay),
      );
    },
    [clearTimers],
  );

  const handleOverlayComplete = useCallback(() => {
    setShowOverlay(false);
  }, []);

  const textProps = (index: number) => {
    if (textMode === "static") {
      return { initial: false as const, animate: { opacity: 1, y: 0 } };
    }
    if (textMode === "hidden") {
      return {
        initial: { opacity: 0, y: 14 },
        animate: { opacity: 0, y: 14 },
        transition: { duration: 0 },
      };
    }
    const stagger = textMode === "subtle" ? 0.06 : 0.08;
    const distance = textMode === "subtle" ? 10 : 14;
    return {
      initial: { opacity: 0, y: distance },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.45, delay: index * stagger, ease: HERO_EASE },
    };
  };

  return (
    <>
      {showOverlay && (
        <IntroOverlay onExitStart={handleOverlayExitStart} onComplete={handleOverlayComplete} />
      )}

      <section aria-labelledby="hero-title" className="overflow-hidden bg-navy text-white">
        <header className="container relative z-10">
          <Navbar home />
        </header>

        <div className="container flex flex-wrap items-center gap-x-16 pb-20 pt-10 md:pb-28 lg:flex-nowrap lg:pb-32 lg:pt-6">
          <div className="relative z-10 min-w-0 flex-[1_1_520px]">
            <motion.h1
              id="hero-title"
              {...textProps(0)}
              className="text-[clamp(52px,8.4vw,112px)] font-extrabold leading-[0.9] [font-stretch:68%]"
            >
              {profile.name}
            </motion.h1>

            <motion.p
              {...textProps(1)}
              className="mt-7 max-w-[560px] text-[21px] leading-[1.5] text-[#e3e7f5]"
            >
              {t(profile.intro)}
            </motion.p>

            <motion.p {...textProps(2)} className="mt-4 text-on-navy">
              {hideAvailableFrom ? (
                t(profile.lookingForNoDate)
              ) : (
                <>
                  {t(profile.lookingFor)} <Fill text={profile.availableFrom} />
                </>
              )}
            </motion.p>

            <motion.div {...textProps(3)} className="mt-8 flex flex-wrap gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex min-h-11 items-center rounded bg-gold px-6 py-[13px] font-bold leading-none text-ink transition-colors hover:bg-[#d6b35f]"
              >
                {t(ui.emailMe)}
              </a>
              <a
                href={profile.cvUrl}
                download
                className="inline-flex min-h-11 items-center rounded border-[1.5px] border-white px-6 py-[13px] font-semibold leading-none text-white transition-colors hover:bg-white/10"
              >
                {t(ui.downloadCv)}
              </a>
            </motion.div>
          </div>

          <div className="w-full lg:w-auto lg:flex-none">
            <IdCard introMode={cardMode} interactiveTilt={tiltReady} />
          </div>
        </div>
      </section>
    </>
  );
}
