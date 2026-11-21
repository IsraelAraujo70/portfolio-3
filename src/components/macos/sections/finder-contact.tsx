"use client";

import { useState } from "react";
import { Check, Copy, Mail, MapPin } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import { personalInfo } from "@/lib/resume-data";

const contactLinks = [
  {
    icon: Mail,
    label: "Email",
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    isSvg: false,
  },
  {
    icon: LinkedInIcon,
    label: "LinkedIn",
    value: "araisr",
    href: personalInfo.linkedin,
    isSvg: true,
  },
  {
    icon: GitHubIcon,
    label: "GitHub",
    value: "IsraelAraujo70",
    href: personalInfo.github,
    isSvg: true,
  },
];

/** Present contact channels and one-click email copy in the Tahoe portfolio surface. */
export function FinderContact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <section className="px-6 py-10 @2xl:px-9">
      <div className="text-center mb-7">
        <h2 className="text-[22px] font-semibold text-mac-ink mb-1.5">
          Build the next system together
        </h2>
        <p className="text-mac-secondary text-[13.5px]">
          Open to mid-level full-stack and backend-leaning remote opportunities.
        </p>
      </div>

      <div className="portfolio-card rounded-2xl p-6">
        <div className="mb-5 flex flex-wrap items-center justify-center gap-3 text-xs text-mac-muted">
          <span className="inline-flex items-center gap-1.5">
            <MapPin size={14} className="text-mac-blue" />
            Brazil · Available for international remote teams
          </span>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="mac-glass-pill-btn h-7 px-3 text-[11px]"
          >
            {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
            {copied ? "Email copied" : "Copy email"}
          </button>
        </div>

        <div className="grid gap-3 @2xl:grid-cols-3">
          {contactLinks.map(({ icon: Icon, label, value, href, isSvg }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-xl border border-white/[0.12] bg-white/[0.04] p-3.5 text-mac-secondary transition-colors hover:border-white/25 hover:bg-white/[0.09] hover:text-white"
            >
              {isSvg ? (
                <Icon
                  width={18}
                  height={18}
                  className="shrink-0 group-hover:scale-110 transition-transform"
                />
              ) : (
                <Icon
                  size={18}
                  className="shrink-0 group-hover:scale-110 transition-transform"
                />
              )}
              <span className="min-w-0">
                <span className="block text-[10px] font-medium text-mac-muted">
                  {label}
                </span>
                <span className="block truncate text-xs text-mac-ink">
                  {value}
                </span>
              </span>
            </a>
          ))}
        </div>
      </div>

      <p className="text-mac-muted text-[10.5px] text-center mt-7">
        Israel Araújo · macOS Tahoe &amp; iOS 26 Liquid Glass Portfolio
      </p>
    </section>
  );
}
