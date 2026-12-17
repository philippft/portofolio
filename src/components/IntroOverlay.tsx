"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

const INTRO_KEY = "intro-seen";
const FIRST_NAME = "PHILIP".split("");
const LAST_NAME = "TOMASUI".split("");

export function markIntroSeen() {
  try {
    sessionStorage.setItem(INTRO_KEY, "1");
  } catch {
    // Ignore storage errors (private mode / restricted storage).
  }
}

export function isForceIntro(): boolean {
  try {
    return new URLSearchParams(window.location.search).get("intro") === "1";
  } catch {
    return false;
  }
}

export function shouldPlayIntro(): boolean {
  try {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return false;
    }
    if (isForceIntro()) {
      return true;
    }
    if (document.documentElement.dataset.intro === "seen") {
      return false;
    }
    return sessionStorage.getItem(INTRO_KEY) !== "1";
  } catch {
    return false;
  }
}

export function IntroOverlay({
  onExitStart,
  onComplete,
}: {
  onExitStart: (skipped: boolean) => void;
  onComplete: () => void;
}) {
  const [exiting, setExiting] = useState(false);
  const exitedRef = useRef(false);

  const triggerExit = useCallback(
    (skipped: boolean) => {
      if (exitedRef.current) return;
      exitedRef.current = true;
      markIntroSeen();
      delete document.documentElement.dataset.intro;
      document.body.style.overflow = "";
      setExiting(true);
      onExitStart(skipped);
    },
    [onExitStart],
  );

  useEffect(() => {
    // Save sessionStorage immediately when the intro starts so a mid-animation reload won't replay it.
    markIntroSeen();
    delete document.documentElement.dataset.intro;
    document.body.style.overflow = "hidden";

    const timer = window.setTimeout(() => triggerExit(false), 1200);
    const onKeyDown = () => triggerExit(true);
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [triggerExit]);

  return (
    <motion.div
      data-intro-overlay=""
      role="presentation"
      aria-label="Intro animation"
      onClick={() => triggerExit(true)}
      initial={{ y: "0%" }}
      animate={{ y: exiting ? "-100%" : "0%" }}
      transition={{ duration: 0.5, ease: [0.7, 0, 0.2, 1] }}
      onAnimationComplete={() => {
        if (exiting) onComplete();
      }}
      className="fixed inset-0 z-50 flex cursor-pointer select-none flex-col items-center justify-center overflow-hidden bg-[#121a3d] px-6 text-white"
    >
      {/* Vertical gold scan beam */}
      <motion.div
        aria-hidden="true"
        initial={{ left: "0%", opacity: 0.95 }}
        animate={{ left: "100%", opacity: [0.95, 1, 0.95, 0] }}
        transition={{ duration: 1.2, ease: "linear" }}
        className="pointer-events-none absolute inset-y-0 w-[2px] bg-gold shadow-[0_0_16px_3px_rgba(200,162,74,0.85),0_0_36px_8px_rgba(200,162,74,0.4)]"
      />

      <div className="relative z-10 flex w-full max-w-[920px] flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="m-0 font-mono text-[11px] tracking-[0.24em] text-gold sm:text-[13px] sm:tracking-[0.28em]"
        >
          STUDENT ID · UNIVERSITAS UDAYANA
        </motion.p>

        <div
          aria-label="Philip Tomasui"
          className="mt-4 flex flex-col items-center text-[clamp(44px,13.5vw,96px)] font-extrabold leading-[0.94] [font-stretch:68%] md:flex-row md:gap-x-[0.28em]"
        >
          <span className="inline-flex">
            {FIRST_NAME.map((char, i) => (
              <motion.span
                key={`f-${i}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.32, delay: i * 0.035, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block"
              >
                {char}
              </motion.span>
            ))}
          </span>
          <span className="inline-flex">
            {LAST_NAME.map((char, i) => (
              <motion.span
                key={`l-${i}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.32,
                  delay: (FIRST_NAME.length + i) * 0.035,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block"
              >
                {char}
              </motion.span>
            ))}
          </span>
        </div>

        {/* 2px gold progress line */}
        <div className="mt-6 h-[2px] w-full max-w-[260px] overflow-hidden bg-white/15 sm:max-w-[360px]">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, ease: "linear" }}
            className="h-full w-full origin-left bg-gold"
          />
        </div>
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          triggerExit(true);
        }}
        className="fixed bottom-6 right-6 inline-flex min-h-11 items-center rounded border border-white/25 px-4 py-2 font-mono text-[13px] tracking-[0.08em] text-on-navy transition-colors hover:border-gold hover:text-white"
      >
        Skip
      </button>
    </motion.div>
  );
}
