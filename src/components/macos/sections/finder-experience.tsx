"use client";

import { experience } from "@/lib/resume-data";

/** Present production career progression cleanly inside the Tahoe portfolio surface. */
export function FinderExperience() {
  return (
    <section className="border-b border-mac-line px-6 py-10 @2xl:px-9">
      <div className="mb-7">
        <h2 className="mb-1 text-[22px] font-semibold text-mac-ink">Experience</h2>
        <p className="text-[13px] text-mac-muted">
          Production ownership, progression, and impact
        </p>
      </div>

      <ol className="space-y-4">
        {experience.map((job) => (
          <li
            key={job.company}
            className="portfolio-card rounded-2xl p-5 transition-colors hover:border-white/25"
          >
            <div className="flex flex-col gap-1.5 @xl:flex-row @xl:items-baseline @xl:justify-between mb-3.5">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-[16px] font-semibold text-mac-ink">
                    {job.company}
                  </h3>
                  {job.period.includes("Present") ? (
                    <span className="rounded-full border border-emerald-400/30 bg-emerald-400/15 px-2.5 py-0.5 text-[10px] font-medium text-emerald-300">
                      Current
                    </span>
                  ) : null}
                </div>
                <p className="mt-0.5 text-[13px] text-mac-blue">
                  {job.role}
                </p>
              </div>
              <p className="text-[11.5px] font-medium text-mac-muted tabular-nums shrink-0">
                {job.period}
              </p>
            </div>

            <ul className="space-y-2">
              {job.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex gap-2.5 text-[12.5px] leading-[1.6] text-mac-secondary"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[0.52rem] size-1.5 shrink-0 rounded-full bg-mac-blue/70"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            <p className="mt-4 border-t border-white/[0.09] pt-3 font-mono text-[10.5px] leading-4 text-mac-muted">
              {job.stack}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
