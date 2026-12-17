"use client";

import { isPlaceholder, isProduction, profile, ui } from "@/content/content";
import { useLang } from "@/lib/i18n";
import { Fill } from "@/components/Fill";
import { Navbar } from "@/components/Navbar";
import { IdCard } from "./IdCard";

export function Hero() {
  const { t } = useLang();
  const hideAvailableFrom = isProduction && isPlaceholder(profile.availableFrom);

  return (
    <section aria-labelledby="hero-title" className="overflow-hidden bg-navy text-white">
      <header className="container relative z-10">
        <Navbar home />
      </header>

      <div className="container flex flex-wrap items-center gap-x-16 pb-20 pt-10 md:pb-28 lg:flex-nowrap lg:pb-32 lg:pt-6">
        <div className="relative z-10 min-w-0 flex-[1_1_520px]">
          <h1
            id="hero-title"
            className="text-[clamp(52px,8.4vw,112px)] font-extrabold leading-[0.9] [font-stretch:68%]"
          >
            {profile.name}
          </h1>
          <p className="mt-7 max-w-[560px] text-[21px] leading-[1.5] text-[#e3e7f5]">{t(profile.intro)}</p>
          <p className="mt-4 text-on-navy">
            {hideAvailableFrom ? (
              t(profile.lookingForNoDate)
            ) : (
              <>
                {t(profile.lookingFor)} <Fill text={profile.availableFrom} />
              </>
            )}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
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
          </div>
        </div>

        <div className="w-full lg:w-auto lg:flex-none">
          <IdCard />
        </div>
      </div>
    </section>
  );
}
