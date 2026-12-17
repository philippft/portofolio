"use client";

import Link from "next/link";
import { profile, ui } from "@/content/content";
import { useLang } from "@/lib/i18n";
import { LangToggle } from "@/components/LangToggle";

const NAV_ITEMS = [
  { hash: "#experience", label: ui.nav.experience },
  { hash: "#projects", label: ui.nav.projects },
  { hash: "#skills", label: ui.nav.skills },
  { hash: "#contact", label: ui.nav.contact },
];

export function Navbar({ home = false }: { home?: boolean }) {
  const { t } = useLang();
  const brandHref = home ? "#top" : "/";
  const prefix = home ? "" : "/";

  return (
    <nav
      aria-label={t(ui.navLabel)}
      className="flex flex-wrap items-center justify-between gap-x-8 gap-y-1 py-4"
    >
      {home ? (
        <a href={brandHref} className="inline-flex min-h-11 items-center text-[20px] font-bold [font-stretch:75%]">
          {profile.brandName}
        </a>
      ) : (
        <Link href={brandHref} className="inline-flex min-h-11 items-center text-[20px] font-bold [font-stretch:75%]">
          {profile.brandName}
        </Link>
      )}

      {/* Below md the links drop to their own row under the name and toggle. */}
      <ul className="order-last -mx-2 flex w-full flex-wrap md:order-none md:-mx-3 md:ml-auto md:w-auto">
        {NAV_ITEMS.map((item) => {
          const href = `${prefix}${item.hash}`;
          return (
            <li key={item.hash}>
              {home ? (
                <a
                  href={href}
                  className="inline-flex min-h-11 items-center px-2 text-[16px] font-medium hover:underline hover:underline-offset-4 md:px-3"
                >
                  {t(item.label)}
                </a>
              ) : (
                <Link
                  href={href}
                  className="inline-flex min-h-11 items-center px-2 text-[16px] font-medium hover:underline hover:underline-offset-4 md:px-3"
                >
                  {t(item.label)}
                </Link>
              )}
            </li>
          );
        })}
      </ul>

      <LangToggle variant="onNavy" />
    </nav>
  );
}
