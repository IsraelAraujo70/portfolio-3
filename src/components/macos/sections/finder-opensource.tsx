"use client";

import { GitPullRequest, ExternalLink } from "lucide-react";
import { openSourceContributions } from "@/lib/resume-data";

/** Present accepted open source contributions with direct PR links in Tahoe Liquid Glass cards. */
export function FinderOpenSource() {
  return (
    <section className="px-6 py-10 @2xl:px-9 border-b border-mac-line">
      <div className="mb-6">
        <h2 className="text-[22px] font-semibold text-mac-ink mb-1">Open Source</h2>
        <p className="text-mac-muted text-[13px]">
          Accepted contributions with direct pull request evidence
        </p>
      </div>

      <div className="space-y-4">
        {openSourceContributions.map((contrib) => (
          <div
            key={contrib.project}
            className="portfolio-card rounded-2xl p-5 transition-colors hover:border-white/25"
          >
            <div className="flex flex-col gap-2 mb-4 @2xl:flex-row @2xl:items-center @2xl:justify-between">
              <div>
                <h3 className="text-[15.5px] font-semibold text-mac-ink">
                  {contrib.project}
                </h3>
                <p className="mt-0.5 text-xs text-mac-muted">
                  {contrib.description}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-[10.5px] px-2.5 py-0.5 rounded-full bg-white/[0.07] border border-white/[0.14] text-mac-secondary">
                  {contrib.language}
                </span>
                <span className="font-mono text-[10.5px] text-mac-blue">
                  {contrib.prs.length} PR{contrib.prs.length === 1 ? "" : "s"}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              {contrib.prs.map((pr) => (
                <div key={pr.title} className="flex items-start gap-2.5 group">
                  <GitPullRequest
                    size={13}
                    className="text-mac-blue mt-0.5 shrink-0"
                  />
                  {pr.url ? (
                    <a
                      href={pr.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[12.5px] text-mac-secondary hover:text-white transition-colors flex items-center gap-1.5 rounded-sm"
                    >
                      {pr.title}
                      <ExternalLink
                        size={10}
                        className="opacity-60 group-hover:opacity-100 transition-opacity shrink-0"
                      />
                    </a>
                  ) : (
                    <span className="text-[12.5px] text-mac-secondary">
                      {pr.title}
                    </span>
                  )}
                </div>
              ))}
            </div>

            {contrib.url && (
              <a
                href={contrib.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 mt-4 text-xs text-mac-blue hover:text-white transition-colors rounded-sm"
              >
                View repository
                <ExternalLink size={11} />
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
