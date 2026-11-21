"use client";

import { GraduationCap } from "lucide-react";
import { education, stats, skillCategories } from "@/lib/resume-data";

/** Present Israel's operating profile, key metrics, stack, and education in Tahoe Liquid Glass cards. */
export function FinderAbout() {
  return (
    <section className="px-6 py-10 @2xl:px-9 border-b border-mac-line">
      <div className="mb-6">
        <h2 className="text-[22px] font-semibold text-mac-ink mb-1">How I work</h2>
        <p className="text-mac-muted text-[13px]">
          Product responsibility backed by production evidence
        </p>
      </div>

      <div className="grid @2xl:grid-cols-2 gap-5">
        <div className="portfolio-card rounded-2xl p-6 flex flex-col justify-between gap-5">
          <div>
            <p className="mb-3 text-[11.5px] font-medium text-mac-blue">
              Operating profile
            </p>
            <p className="text-mac-secondary text-[13.5px] leading-relaxed mb-4">
              I design and ship production SaaS, integrations, and asynchronous
              workflows with <span className="text-white font-medium">TypeScript</span>,{" "}
              <span className="text-white font-medium">Node.js</span>,{" "}
              <span className="text-white font-medium">Python</span>, and{" "}
              <span className="text-white font-medium">AWS</span>. My work spans API
              design, data consistency, cloud infrastructure, testing,
              observability, and delivery.
            </p>
            <p className="text-mac-secondary text-[13.5px] leading-relaxed mb-4">
              I have built multi-tenant platforms, connected banking and
              government providers, and delivered LLM-assisted document workflows
              with explicit validation and human-review fallbacks. I also
              contribute accepted code to developer tools including OpenCode, Zed,
              and T3Code.
            </p>
            <div className="rounded-xl bg-white/[0.04] border border-white/[0.1] px-3.5 py-3">
              <p className="text-xs leading-relaxed text-mac-secondary">
                Best fit: remote product teams where I can own a system end to
                end, make architecture trade-offs explicit, and keep delivery
                close to users.
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-white/[0.09] space-y-2.5 text-xs text-mac-secondary">
            {education.map((entry) => (
              <div key={entry.degree} className="flex items-start gap-2.5">
                <GraduationCap size={16} className="text-mac-blue shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-mac-ink">{entry.degree}</p>
                  <p className="text-[11px] text-mac-muted mt-0.5">
                    {entry.institution} · {entry.period}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-3">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="portfolio-card rounded-2xl p-4 text-left transition-colors hover:border-white/25"
              >
                <p className="text-[11px] font-medium text-mac-blue">
                  {stat.label}
                </p>
                <p className="mt-1.5 text-[15px] font-semibold leading-tight text-mac-ink">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-[11px] leading-4 text-mac-muted">
                  {stat.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="portfolio-card rounded-2xl p-5 flex-1">
            <p className="text-xs font-medium text-mac-ink mb-3">
              Production toolkit
            </p>
            <div className="flex flex-wrap gap-1.5">
              {skillCategories
                .flatMap((c) => c.items)
                .slice(0, 20)
                .map((skill) => (
                  <span
                    key={skill}
                    className="text-[11px] px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/[0.12] text-mac-secondary"
                  >
                    {skill}
                  </span>
                ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
