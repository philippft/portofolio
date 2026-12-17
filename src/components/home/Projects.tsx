"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { isPlaceholder, isProduction, projects, ui, type Project, type Track } from "@/content/content";
import { useLang } from "@/lib/i18n";
import { Fill } from "@/components/Fill";

type Filter = "all" | Track;

const FILTERS: Filter[] = ["all", "be", "ml"];
const MAX_CHIPS = 4;

const trackColor: Record<Track, string> = { be: "text-navy", ml: "text-gold-ink" };
const trackAccent: Record<Track, string> = { be: "bg-navy", ml: "bg-gold" };

function count(filter: Filter) {
  return filter === "all" ? projects.length : projects.filter((p) => p.track === filter).length;
}

function ProjectCard({ p }: { p: Project }) {
  const { t } = useLang();
  const title = typeof p.title === "string" ? p.title : t(p.title);
  const hasThumbnail = Boolean(p.thumbnail) && !isPlaceholder(p.thumbnail);
  const resultText = p.result ? t(p.result) : "";
  const showResult = Boolean(resultText) && (!isProduction || !isPlaceholder(resultText));
  const visibleStack = isProduction ? p.stack.filter((item) => !isPlaceholder(item)) : p.stack;
  const shownStack = visibleStack.slice(0, MAX_CHIPS);
  const extraCount = visibleStack.length - shownStack.length;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[10px] border border-card-line bg-white">
      {hasThumbnail ? (
        <div aria-hidden="true" className="relative aspect-video overflow-hidden bg-navy">
          <Image
            src={p.thumbnail}
            alt=""
            fill
            sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
            className="object-cover"
          />
          <span className={`absolute inset-x-0 bottom-0 h-1 ${trackAccent[p.track]}`} />
        </div>
      ) : (
        <div aria-hidden="true" className={`h-1.5 w-full ${trackAccent[p.track]}`} />
      )}

      <div className="flex flex-1 flex-col px-5 pb-2 pt-5">
        <p className="m-0 text-[14px] font-semibold">
          <span className={trackColor[p.track]}>{t(ui.filter[p.track])}</span>
          <span className="text-muted">, {p.when}</span>
        </p>
        <h3 className="m-0 mt-2 text-[24px] font-extrabold leading-[1.05] [font-stretch:78%]">{title}</h3>
        <p className="m-0 mt-2 text-body">{t(p.line)}</p>
        {showResult && (
          <p className="m-0 mt-3 font-bold text-navy">
            <Fill text={resultText} />
          </p>
        )}

        <div className="mt-auto pt-4">
          {shownStack.length > 0 && (
            <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0" aria-label={t(ui.detail.stack)}>
              {shownStack.map((item) => (
                <li
                  key={item}
                  className="rounded bg-mist px-2 py-0.5 text-[13px] font-medium leading-snug text-muted"
                >
                  <Fill text={item} />
                </li>
              ))}
              {extraCount > 0 && (
                <li className="rounded bg-mist px-2 py-0.5 text-[13px] font-semibold leading-snug text-muted">
                  +{extraCount}
                </li>
              )}
            </ul>
          )}

          <div className="mt-3 flex items-center justify-end border-t border-line pt-1">
            <Link
              href={`/projects/${p.slug}`}
              className="inline-flex min-h-11 items-center font-semibold text-navy underline underline-offset-4 hover:no-underline"
            >
              {t(ui.seeDetails)}
              <span className="sr-only">: {title}</span>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const { t } = useLang();
  const [filter, setFilter] = useState<Filter>("all");
  const visible = projects.filter((p) => filter === "all" || p.track === filter);

  return (
    <section id="projects" aria-labelledby="projects-title" className="container pt-28">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4 md:items-end">
        <h2
          id="projects-title"
          className="text-[clamp(42px,6vw,68px)] font-extrabold leading-[0.95] [font-stretch:70%]"
        >
          {t(ui.projectsTitle)}
        </h2>

        <div
          role="group"
          aria-label={t(ui.filter.label)}
          className="flex w-full flex-wrap gap-2 md:ml-auto md:w-auto"
        >
          {FILTERS.map((f) => {
            const isActive = f === filter;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={isActive}
                onClick={() => setFilter(f)}
                className={`inline-flex min-h-10 items-center gap-1.5 rounded border-[1.5px] px-3 text-[15px] font-semibold transition-colors sm:gap-2 sm:px-4 ${
                  isActive ? "border-navy bg-navy text-white" : "border-[#c9d0e2] bg-white text-ink hover:border-navy"
                }`}
              >
                {t(ui.filter[f])}
                <span className={isActive ? "text-on-navy" : "text-muted"}>{count(f)}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((p) => (
          <ProjectCard key={p.slug} p={p} />
        ))}
      </div>
    </section>
  );
}
