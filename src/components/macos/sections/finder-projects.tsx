"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Code2,
  FileCode2,
  Folder,
  Globe,
  Layers,
  HardDrive,
  Search,
  PanelTop,
} from "lucide-react";
import { additionalProjects, featuredProjects, projects } from "@/lib/resume-data";

const projectIcons = [Search, Layers, HardDrive];

/** File selection shows one case study in place while keeping every project inspectable in Quick Look. */
export function FinderProjects({ selectedProjectId, onSelectProject }: {
  selectedProjectId?: string;
  onSelectProject?: (id: string) => void;
}) {
  const [localProjectId, setLocalProjectId] = useState(featuredProjects[0].id);
  const selected =
    projects.find((project) => project.id === (selectedProjectId ?? localProjectId)) ??
    featuredProjects[0];
  const selectProject = onSelectProject ?? setLocalProjectId;

  return (
    <section
      className="project-library"
      aria-labelledby="project-library-title"
    >
      <div className="project-library-heading">
        <div>
          <h2 id="project-library-title">Selected work</h2>
          <p>Production systems and developer tools built from the ground up.</p>
        </div>
        <span className="project-count">
          <Folder size={13} /> {projects.length} projects
        </span>
      </div>
      <div
        className="project-files"
        role="group"
        aria-label="Choose a featured project to preview"
      >
        {featuredProjects.map((project, index) => {
          const Icon = projectIcons[index] ?? Code2;
          return (
            <button
              key={project.name}
              type="button"
              className="project-file"
              aria-pressed={project.id === selected.id}
              aria-controls="project-preview"
              onClick={() => selectProject(project.id)}
            >
              <span className="project-folder" aria-hidden="true">
                <Icon strokeWidth={1.8} />
              </span>
              <span className="project-file-name">{project.name}</span>
              <span className="project-file-kind">{project.tagline}</span>
            </button>
          );
        })}
      </div>
      {selected && (
        <article
          id="project-preview"
          className="project-preview"
          aria-labelledby="project-preview-title"
          aria-live="polite"
        >
          <div className="project-preview-bar">
            <span className="min-w-0 truncate">
              <PanelTop size={14} className="shrink-0" />
              <span className="truncate">
                Quick Look
                <span className="hidden @md:inline"> · {selected.tagline}</span>
              </span>
            </span>
            <div className="flex items-center gap-2 shrink-0">
              {selected.website && (
                <a
                  className="mac-button py-1.5 px-3 text-[11.5px] whitespace-nowrap shrink-0"
                  href={selected.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${selected.name} website`}
                >
                  <Globe size={13} />
                  Live site
                  <ArrowUpRight size={12} />
                </a>
              )}
              {selected.github && (
                <a
                  className="mac-button py-1.5 px-3 text-[11.5px] whitespace-nowrap shrink-0"
                  href={selected.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${selected.name} source on GitHub`}
                >
                  <Code2 size={13} />
                  View source
                  <ArrowUpRight size={12} />
                </a>
              )}
            </div>
          </div>
          <div className="project-preview-body" id={`project-${selected.id}-overview`}>
            <h3 id="project-preview-title" className="project-preview-title">
              {selected.name}
            </h3>
            <p className="project-preview-description">
              {selected.description}
            </p>
            <div className="project-tech" id={`project-${selected.id}-tech`}>
              {selected.tech.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
            {selected.caseStudy && (
              <div className="project-case">
                <div>
                  <h4>The problem</h4>
                  <p>{selected.caseStudy.problem}</p>
                  <h4>My contribution</h4>
                  <p>{selected.caseStudy.contribution}</p>
                </div>
                <div id={`project-${selected.id}-decisions`}>
                  <h4>Engineering decisions</h4>
                  <ul>
                    {selected.caseStudy.decisions.map((decision) => (
                      <li key={decision}>
                        <Check size={13} />
                        {decision}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
          <p className="project-evidence">
            {selected.caseStudy?.evidence ?? selected.stats}
          </p>
        </article>
      )}
      <div className="project-more" aria-label="More projects">
        {additionalProjects.map((project) => {
          const isSelected = project.id === selected.id;
          const href = project.website ?? project.github;
          return (
            <div
              key={project.name}
              className="project-more-row"
              aria-pressed={isSelected}
              role="button"
              tabIndex={0}
              onClick={() => selectProject(project.id)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  selectProject(project.id);
                }
              }}
            >
              <FileCode2 size={21} strokeWidth={1.4} className="text-mac-blue shrink-0" />
              <span className="min-w-0 flex-1">
                <strong>{project.name}</strong>
                <small>{project.tagline}</small>
              </span>
              {href ? (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.name}`}
                  onClick={(event) => event.stopPropagation()}
                  className="inline-flex items-center gap-1 text-[11px] text-mac-blue hover:text-white transition-colors shrink-0 px-2 py-1 rounded-full bg-white/[0.06] border border-white/[0.12]"
                >
                  Open <ArrowUpRight size={12} />
                </a>
              ) : (
                <span className="text-[10.5px] text-mac-muted shrink-0">
                  Preview
                </span>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
