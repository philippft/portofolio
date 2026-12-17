"use client";

import { useEffect, useState, type PointerEvent } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring } from "motion/react";
import { profile, ui } from "@/content/content";
import { useLang } from "@/lib/i18n";

export type CardIntroMode = "static" | "waiting" | "drop" | "subtle";

/**
 * The student ID card hanging from a lanyard. The only element on the site
 * with a shadow and a rotation.
 */
export function IdCard({
  introMode = "static",
  interactiveTilt = false,
}: {
  introMode?: CardIntroMode;
  interactiveTilt?: boolean;
}) {
  const { t } = useLang();
  const [isDesktop, setIsDesktop] = useState(false);
  const [finePointer, setFinePointer] = useState(false);

  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);
  const tiltX = useSpring(rawTiltX, { stiffness: 220, damping: 20 });
  const tiltY = useSpring(rawTiltY, { stiffness: 220, damping: 20 });

  useEffect(() => {
    const mqDesktop = window.matchMedia("(min-width: 768px)");
    const mqPointer = window.matchMedia("(pointer: fine)");
    const update = () => {
      setIsDesktop(mqDesktop.matches);
      setFinePointer(mqPointer.matches);
    };
    update();
    mqDesktop.addEventListener("change", update);
    mqPointer.addEventListener("change", update);
    return () => {
      mqDesktop.removeEventListener("change", update);
      mqPointer.removeEventListener("change", update);
    };
  }, []);

  const facts = [
    { label: t(ui.card.focus), value: t(ui.card.focusValue) },
    { label: t(ui.card.gpa), value: profile.gpa },
    { label: t(ui.card.base), value: profile.base },
    { label: t(ui.card.status), value: t(ui.card.statusValue) },
  ];

  const enableTilt = interactiveTilt && finePointer && isDesktop;
  const finalRotate = isDesktop ? -4 : 0;

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!enableTilt) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawTiltY.set(px * 12); // max +-6 deg
    rawTiltX.set(-py * 12); // max +-6 deg
  };

  const handlePointerLeave = () => {
    rawTiltX.set(0);
    rawTiltY.set(0);
  };

  const cardInner = (
    <div className="relative">
      {/* Lanyard straps: move with the card; shorter + fading upward on mobile so they don't overlap text. */}
      <div
        aria-hidden="true"
        className="absolute bottom-[calc(100%-22px)] left-[calc(50%-20px)] h-[64px] w-[14px] origin-bottom rotate-[4deg] bg-gradient-to-t from-navy-deep via-navy-deep/75 to-transparent md:h-[162px] md:bg-navy-deep md:bg-none lg:h-[312px]"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-[calc(100%-22px)] left-[calc(50%+6px)] h-[64px] w-[14px] origin-bottom -rotate-[6deg] bg-gradient-to-t from-navy-deep via-navy-deep/75 to-transparent md:h-[162px] md:bg-navy-deep md:bg-none lg:h-[312px]"
      />

      <motion.div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={enableTilt ? { rotateX: tiltX, rotateY: tiltY, transformPerspective: 900 } : undefined}
      >
        <figure
          aria-label={t(ui.card.label)}
          className={`relative m-0 w-full overflow-hidden rounded-[18px] bg-white text-ink shadow-[0_30px_60px_rgba(8,14,45,.45)] ${
            introMode === "static" ? "rotate-0 md:-rotate-[4deg]" : ""
          }`}
        >
          <div className="px-5 pb-5 pt-3">
            <div aria-hidden="true" className="mx-auto h-3 w-16 rounded-full bg-[#dfe3ee]" />

            <div className="mt-3 flex items-baseline justify-between gap-3 text-[14px] font-semibold text-muted">
              <span>{profile.campus}</span>
              <span>{profile.entryYear}</span>
            </div>

            <div className="relative mt-3 h-[230px] overflow-hidden rounded-lg bg-mist">
              <Image
                src={profile.photoCard}
                alt={t(ui.card.photoAlt)}
                fill
                priority
                sizes="(max-width: 767px) calc(100vw - 88px), 280px"
                className="object-cover [object-position:50%_30%]"
              />
            </div>

            <p className="mt-4 text-[26px] font-extrabold leading-tight [font-stretch:75%]">{profile.shortName}</p>
            <p className="mt-1 text-[15px] leading-snug text-body">{t(profile.program)}</p>

            <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">
              {facts.map((f) => (
                <div key={f.label} className="min-w-0">
                  <dt className="text-[13px] leading-tight text-muted">{f.label}</dt>
                  <dd className="m-0 break-words text-[15px] font-semibold leading-snug">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <figcaption className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 bg-gold px-5 py-3 text-[14px] font-bold text-ink">
            <span>{t(ui.card.footer)}</span>
            <span className="min-w-0 break-words">{profile.email}</span>
          </figcaption>
        </figure>
      </motion.div>
    </div>
  );

  if (introMode === "static") {
    return (
      <div className="relative mx-auto w-full max-w-sm pt-[68px] md:w-[320px] md:pt-[140px] lg:pt-12">
        {cardInner}
      </div>
    );
  }

  if (introMode === "subtle") {
    return (
      <div className="relative mx-auto w-full max-w-sm pt-[68px] md:w-[320px] md:pt-[140px] lg:pt-12">
        <motion.div
          style={{ transformOrigin: "50% 0%" }}
          initial={{ opacity: 0, y: 18, rotate: finalRotate }}
          animate={{ opacity: 1, y: 0, rotate: finalRotate }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {cardInner}
        </motion.div>
      </div>
    );
  }

  return (
    <div className="relative mx-auto w-full max-w-sm pt-[68px] md:w-[320px] md:pt-[140px] lg:pt-12">
      <motion.div
        style={{ transformOrigin: "50% 0%" }}
        initial={{ y: -640, rotate: -14, opacity: 0 }}
        animate={
          introMode === "drop"
            ? {
                y: 0,
                opacity: 1,
                rotate: [-14, finalRotate + 9, finalRotate - 5, finalRotate + 3, finalRotate],
              }
            : { y: -640, rotate: -14, opacity: 0 }
        }
        transition={
          introMode === "drop"
            ? {
                y: { type: "spring", stiffness: 120, damping: 16, mass: 1.05 },
                opacity: { duration: 0.18 },
                rotate: { duration: 1.1, times: [0, 0.35, 0.62, 0.84, 1], ease: "easeInOut" },
              }
            : { duration: 0 }
        }
      >
        {cardInner}
      </motion.div>
    </div>
  );
}
