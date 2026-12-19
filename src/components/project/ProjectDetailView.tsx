"use client";

import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  isPlaceholder,
  isProduction,
  ui,
  type L,
  type Project,
  type TextBlock,
  type Title,
  type Track,
} from "@/content/content";
import { useLang } from "@/lib/i18n";
import { Fill } from "@/components/Fill";
import { Navbar } from "@/components/Navbar";

type PagerItem = { slug: string; title: Title };

const trackColor: Record<Track, string> = { be: "text-on-navy", ml: "text-gold" };

function Section({ title, body }: { title: L; body: TextBlock }) {
  const { t } = useLang();
  const parts = Array.isArray(body) ? body : [body];
  const localized = parts.map((part) => t(part)).filter(Boolean);
  const visible = isProduction ? localized.filter((part) => !isPlaceholder(part)) : localized;
  if (visible.length === 0) return null;

  return (
    <section className="mt-10 first:mt-0">
      <h2 className="m-0 text-[20px] font-bold text-ink">{t(title)}</h2>
      <p className="m-0 mt-2 text-body">
        {visible.map((part, i) => (
          <Fragment key={i}>
            {i > 0 && " "}
            <Fill text={part} />
          </Fragment>
        ))}
      </p>
    </section>
  );
}

function ApproachSection({ title, items }: { title: L; items: L[] }) {
  const { t } = useLang();
  const localized = items.map((item) => t(item)).filter(Boolean);
  const visible = isProduction ? localized.filter((item) => !isPlaceholder(item)) : localized;
  if (visible.length === 0) return null;

  return (
    <section className="mt-10 first:mt-0">
      <h2 className="m-0 text-[20px] font-bold text-ink">{t(title)}</h2>
      <ul className="m-0 mt-2 list-disc space-y-2 pl-5 text-body">
        {visible.map((item, i) => (
          <li key={i}>
            <Fill text={item} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function Screenshot({ src, alt }: { src?: string; alt: string }) {
  if (!src) return null;
  const placeholder = isPlaceholder(src);
  if (isProduction && placeholder) return null;

  return (
    <div className="relative mb-10 flex aspect-[16/10] items-center justify-center overflow-hidden rounded-[10px] border border-card-line bg-mist px-6 text-center">
      {placeholder ? (
        <span className="text-[15px] text-muted">{src}</span>
      ) : (
        <Image src={src} alt={alt} fill sizes="(max-width: 808px) 100vw, 760px" className="object-cover" />
      )}
    </div>
  );
}

export function ProjectDetailView({
  project,
  prev,
  next,
}: {
  project: Project;
  prev?: PagerItem;
  next?: PagerItem;
}) {
  const { t } = useLang();
  const resolveTitle = (title: Title) => (typeof title === "string" ? title : t(title));
  const projectTitle = resolveTitle(project.title);
  const d = project.detail;

  const visibleScores = d?.scores
    ? isProduction
      ? d.scores.filter((s) => !isPlaceholder(s.score))
      : d.scores
    : [];
  const showScoresTable = isProduction ? visibleScores.length >= 2 : visibleScores.length > 0;

  const visibleStack = isProduction
    ? project.stack.filter((item) => !isPlaceholder(item))
    : project.stack;

  const noStoryText = t(ui.detail.noStory);
  const showNoStory = !d && (!isProduction || !isPlaceholder(noStoryText));

  return (
    <main>
      <header className="bg-navy text-white">
        <div className="container pb-14">
          <Navbar />

          <div className="mt-4">
            <Link
              href="/#projects"
              className="inline-flex min-h-11 items-center gap-2 font-semibold text-on-navy hover:text-white hover:underline hover:underline-offset-4"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M15 18l-6-6 6-6" />
              </svg>
              {t(ui.detail.back)}
            </Link>
          </div>

          <p className={`m-0 mt-6 text-[15px] font-semibold ${trackColor[project.track]}`}>
            {t(ui.filter[project.track])}, {project.when}
          </p>
          <h1 className="mt-3 text-[clamp(44px,7vw,88px)] font-extrabold leading-[0.92] [font-stretch:68%]">
            {projectTitle}
          </h1>
          <p className="m-0 mt-5 max-w-[760px] text-[22px] leading-[1.4] text-[#e3e7f5]">
            {t(d ? d.headline : project.line)}
          </p>
          {d && <p className="m-0 mt-3 max-w-[760px] text-on-navy">{t(d.context)}</p>}
        </div>
      </header>

      <div className="container">
        <div className="mx-auto max-w-[760px] pb-24 pt-12">
          {d ? (
            <>
              <Screenshot src={d.screenshot} alt={projectTitle} />
              <Section title={ui.detail.problem} body={d.problem} />
              <ApproachSection title={ui.detail.approach} items={d.approach} />
              <Section title={ui.detail.result} body={d.result} />

              {showScoresTable && (
                <div className="mt-6 overflow-x-auto">
                  <table className="w-full border-collapse text-left">
                    <caption className="pb-2 text-left text-[15px] font-semibold text-muted">
                      {t(ui.detail.compare)}
                    </caption>
                    <thead>
                      <tr className="border-b-2 border-ink">
                        <th scope="col" className="py-2 pr-4 font-semibold">{t(ui.detail.model)}</th>
                        <th scope="col" className="py-2 text-right font-semibold">
                          {typeof d.metric === "string" ? d.metric : d.metric && t(d.metric)}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {visibleScores.map((s, i) => (
                        <tr key={i} className="border-b border-line">
                          <th scope="row" className="py-2 pr-4 font-normal">
                            {typeof s.model === "string" ? s.model : t(s.model)}
                          </th>
                          <td className="py-2 text-right tabular-nums">
                            <Fill text={s.score} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              <Section title={ui.detail.takeaway} body={d.takeaway} />
            </>
          ) : (
            showNoStory && (
              <p className="m-0 text-body">
                <Fill text={noStoryText} />
              </p>
            )
          )}

          {visibleStack.length > 0 && (
            <section className="mt-10 first:mt-0">
              <h2 className="m-0 text-[20px] font-bold text-ink">{t(ui.detail.stack)}</h2>
              <p className="m-0 mt-2 text-body">
                {visibleStack.map((item, i) => (
                  <Fragment key={item}>
                    {i > 0 && ", "}
                    <Fill text={item} />
                  </Fragment>
                ))}
              </p>
            </section>
          )}

          <nav
            aria-label={t(ui.detail.pagerLabel)}
            className="mt-16 flex flex-wrap justify-between gap-4 border-t border-line pt-6"
          >
            {prev ? (
              <Link href={`/projects/${prev.slug}`} className="group flex min-h-11 flex-col">
                <span className="text-[14px] text-muted">{t(ui.detail.prevProject)}</span>
                <span className="font-bold text-navy group-hover:underline group-hover:underline-offset-4">
                  {resolveTitle(prev.title)}
                </span>
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link href={`/projects/${next.slug}`} className="group ml-auto flex min-h-11 flex-col text-right">
                <span className="text-[14px] text-muted">{t(ui.detail.nextProject)}</span>
                <span className="font-bold text-navy group-hover:underline group-hover:underline-offset-4">
                  {resolveTitle(next.title)}
                </span>
              </Link>
            )}
          </nav>
        </div>
      </div>
    </main>
  );
}
