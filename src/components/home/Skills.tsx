"use client";

import { isPlaceholder, isProduction, skillGroups, ui } from "@/content/content";
import { useLang } from "@/lib/i18n";
import { Fill } from "@/components/Fill";

const accentBorder = {
  navy: "border-navy",
  gold: "border-gold",
  muted: "border-[#9aa6c7]",
} as const;

export function Skills() {
  const { t } = useLang();

  return (
    <section id="skills" aria-labelledby="skills-title" className="container pt-28">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <h2
          id="skills-title"
          className="text-[clamp(42px,6vw,68px)] font-extrabold leading-[0.95] [font-stretch:70%]"
        >
          {t(ui.skillsTitle)}
        </h2>
        <p className="m-0 max-w-[460px] text-muted">{t(ui.skillsSub)}</p>
      </div>

      <div className="mt-10 grid grid-cols-1 items-start gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <div key={group.name.en} className="min-w-0">
            <h3
              className={`m-0 border-b-[3px] pb-2 text-[24px] font-extrabold leading-tight [font-stretch:80%] ${accentBorder[group.accent]}`}
            >
              {t(group.name)}
            </h3>
            <ul className="m-0 list-none p-0">
              {group.items.map((skill) => {
                const usedIn = t(skill.usedIn);
                const placeholder = isPlaceholder(usedIn);
                const showUsedIn = !isProduction || !placeholder;
                return (
                  <li key={skill.name} className="border-b border-line py-2.5 last:border-b-0">
                    <p className="m-0 font-bold text-ink">{skill.name}</p>
                    {showUsedIn && (
                      <p className="m-0 text-[15px] leading-snug text-muted">
                        {placeholder ? (
                          <Fill text={usedIn} />
                        ) : (
                          <>
                            {t(ui.usedIn)} {usedIn}
                          </>
                        )}
                      </p>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
