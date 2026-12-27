import { useState } from 'react';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  PUBLISHED_PAPERS,
  SKILL_GROUPS,
  UNDER_REVIEW_PAPERS,
} from '../data/portfolioData';

export function InteriorSections() {
  const [showAllPapers, setShowAllPapers] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const visibleReviewPapers = showAllPapers
    ? UNDER_REVIEW_PAPERS
    : UNDER_REVIEW_PAPERS.slice(0, 3);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback gracefully if clipboard API is unavailable
    }
  };

  return (
    <main className="relative z-10 px-6 pb-28 pt-24 sm:px-10 lg:px-14">
      <div className="mx-auto flex max-w-[1680px] flex-col gap-32 sm:gap-40">
        {/* PROJECTS */}
        <section
          id="projects"
          data-reveal
          className="scroll-mt-28 border-t border-white/14 pt-12"
          aria-labelledby="projects-heading"
        >
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2
                id="projects-heading"
                className="font-mono-hud text-[11px] tracking-[0.28em] text-[#8A8A8A]"
              >
                PROJECTS
              </h2>
              <p className="mt-4 max-w-[34ch] font-display text-2xl font-medium leading-tight tracking-[-0.02em] text-white sm:text-3xl">
                Applied AI systems built for real-world reliability.
              </p>
            </div>

            <div className="flex flex-col divide-y divide-white/12 lg:col-span-8">
              {PROJECTS.map((project) => (
                <article
                  key={project.index}
                  className="py-10 first:pt-0 last:pb-0"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono-hud text-xs tracking-[0.18em] text-[#8A8A8A]">
                        {project.index}
                      </span>
                      <h3 className="font-display text-2xl font-medium tracking-[-0.02em] text-white sm:text-[1.75rem]">
                        {project.title}
                      </h3>
                    </div>
                    <span className="font-mono-hud text-[11px] tracking-[0.12em] text-[#8A8A8A]">
                      {project.category}
                    </span>
                  </div>

                  <p className="mt-5 max-w-[66ch] text-[15px] leading-[1.68] text-[#D4D4D4]">
                    {project.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5 text-sm leading-[1.62] text-[#8A8A8A]">
                    {project.highlights.map((bullet, idx) => (
                      <li key={idx} className="flex gap-3">
                        <span
                          className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-white/40"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 font-mono-hud text-[11px] tracking-[0.08em] text-[#8A8A8A]">
                    {project.stack.map((tech) => (
                      <span key={tech} className="border-b border-white/15 pb-0.5 text-white/80">
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* RESEARCH */}
        <section
          id="research"
          data-reveal
          className="scroll-mt-28 border-t border-white/14 pt-12"
          aria-labelledby="research-heading"
        >
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2
                id="research-heading"
                className="font-mono-hud text-[11px] tracking-[0.28em] text-[#8A8A8A]"
              >
                RESEARCH
              </h2>
              <p className="mt-4 max-w-[34ch] font-display text-2xl font-medium leading-tight tracking-[-0.02em] text-white sm:text-3xl">
                Physics-informed AI &amp; Digital Twin publications.
              </p>
              <div className="mt-8 flex gap-10 border-t border-white/10 pt-6">
                <div>
                  <span className="font-display text-3xl font-medium text-white">02</span>
                  <p className="mt-1 font-mono-hud text-[10px] tracking-[0.2em] text-[#8A8A8A]">
                    PUBLISHED
                  </p>
                </div>
                <div>
                  <span className="font-display text-3xl font-medium text-white">08</span>
                  <p className="mt-1 font-mono-hud text-[10px] tracking-[0.2em] text-[#8A8A8A]">
                    IN REVIEW
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8">
              <div>
                <p className="font-mono-hud text-[10px] tracking-[0.24em] text-[#8A8A8A]">
                  PUBLISHED
                </p>
                <div className="mt-4 divide-y divide-white/12 border-y border-white/12">
                  {PUBLISHED_PAPERS.map((paper, idx) => (
                    <article key={idx} className="py-6">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="max-w-[60ch] font-display text-[17px] font-medium leading-snug text-white sm:text-lg">
                          {paper.title}
                        </h3>
                        {paper.year && (
                          <span className="font-mono-hud text-[11px] tracking-[0.16em] text-white/75">
                            {paper.year}
                          </span>
                        )}
                      </div>
                      <p className="mt-2 font-mono-hud text-[11px] leading-relaxed text-[#8A8A8A]">
                        {paper.venue}
                      </p>
                    </article>
                  ))}
                </div>
              </div>

              <div className="mt-12">
                <p className="font-mono-hud text-[10px] tracking-[0.24em] text-[#8A8A8A]">
                  UNDER REVIEW ({UNDER_REVIEW_PAPERS.length})
                </p>
                <div className="mt-4 divide-y divide-white/10 border-t border-white/10">
                  {visibleReviewPapers.map((paper, idx) => (
                    <article key={idx} className="py-5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="max-w-[62ch] text-[15px] font-normal leading-snug text-[#D4D4D4]">
                          {paper.title}
                        </h3>
                        {paper.year && (
                          <span className="font-mono-hud text-[10px] tracking-[0.16em] text-[#8A8A8A]">
                            {paper.year}
                          </span>
                        )}
                      </div>
                      <p className="mt-1.5 font-mono-hud text-[11px] text-[#8A8A8A]">
                        {paper.venue}
                      </p>
                    </article>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setShowAllPapers((prev) => !prev)}
                  className="mt-6 border border-white/20 bg-transparent px-4 py-2.5 font-mono-hud text-[11px] tracking-[0.2em] text-white transition-colors duration-200 hover:border-white hover:bg-white hover:text-[#050505]"
                >
                  {showAllPapers
                    ? 'SHOW FEWER MANUSCRIPTS'
                    : `VIEW ALL ${UNDER_REVIEW_PAPERS.length} MANUSCRIPTS`}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section
          id="skills"
          data-reveal
          className="scroll-mt-28 border-t border-white/14 pt-12"
          aria-labelledby="skills-heading"
        >
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2
                id="skills-heading"
                className="font-mono-hud text-[11px] tracking-[0.28em] text-[#8A8A8A]"
              >
                SKILLS
              </h2>
              <p className="mt-4 max-w-[34ch] font-display text-2xl font-medium leading-tight tracking-[-0.02em] text-white sm:text-3xl">
                Core stack across software, AI, and physics simulation.
              </p>
            </div>

            <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-8">
              {SKILL_GROUPS.map((group) => (
                <div key={group.category} className="border-t border-white/12 pt-5">
                  <h3 className="font-mono-hud text-[11px] tracking-[0.22em] text-[#8A8A8A]">
                    {group.category.toUpperCase()}
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="font-display text-lg font-normal text-white"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCE & EDUCATION */}
        <section
          id="experience"
          data-reveal
          className="scroll-mt-28 border-t border-white/14 pt-12"
          aria-labelledby="experience-heading"
        >
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2
                id="experience-heading"
                className="font-mono-hud text-[11px] tracking-[0.28em] text-[#8A8A8A]"
              >
                EXPERIENCE
              </h2>
              <p className="mt-4 max-w-[34ch] font-display text-2xl font-medium leading-tight tracking-[-0.02em] text-white sm:text-3xl">
                Interdisciplinary research and lab leadership.
              </p>
            </div>

            <div className="flex flex-col gap-16 lg:col-span-8">
              <div className="divide-y divide-white/12 border-b border-white/12">
                {EXPERIENCE.map((exp, idx) => (
                  <article key={idx} className="py-8 first:pt-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-xl font-medium text-white sm:text-2xl">
                        {exp.role}
                      </h3>
                      <span className="font-mono-hud text-[11px] tracking-[0.14em] text-[#8A8A8A]">
                        {exp.period}
                      </span>
                    </div>
                    <p className="mt-1.5 font-mono-hud text-[11px] tracking-[0.1em] text-white/75">
                      {exp.organization} · {exp.location}
                    </p>
                    <p className="mt-4 max-w-[66ch] text-[15px] leading-[1.66] text-[#8A8A8A]">
                      {exp.summary}
                    </p>
                  </article>
                ))}
              </div>

              {/* Education, Achievements & Certifications */}
              <div className="grid gap-12 sm:grid-cols-2">
                <div>
                  <h3 className="font-mono-hud text-[11px] tracking-[0.24em] text-[#8A8A8A]">
                    EDUCATION
                  </h3>
                  <p className="mt-4 font-display text-lg font-medium leading-snug text-white">
                    {EDUCATION.degree}
                  </p>
                  <p className="mt-2 text-sm text-[#D4D4D4]">{EDUCATION.institution}</p>
                  <p className="mt-1 font-mono-hud text-[11px] text-[#8A8A8A]">
                    {EDUCATION.period} · {EDUCATION.campus}
                  </p>
                  <p className="mt-3 font-mono-hud text-xs tracking-[0.14em] text-white">
                    CGPA: {EDUCATION.cgpa}
                  </p>

                  <h3 className="mt-10 font-mono-hud text-[11px] tracking-[0.24em] text-[#8A8A8A]">
                    CERTIFICATIONS
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#D4D4D4]">
                    {CERTIFICATIONS.map((cert) => (
                      <li key={cert}>{cert}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-mono-hud text-[11px] tracking-[0.24em] text-[#8A8A8A]">
                    ACHIEVEMENTS
                  </h3>
                  <ul className="mt-4 space-y-4">
                    {ACHIEVEMENTS.map((item, idx) => (
                      <li key={idx} className="border-l border-white/20 pl-4">
                        <p className="font-display text-[15px] font-medium text-white">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-sm leading-relaxed text-[#8A8A8A]">
                          {item.context}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section
          id="contact"
          data-reveal
          className="scroll-mt-28 border-t border-white/14 pt-12"
          aria-labelledby="contact-heading"
        >
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2
                id="contact-heading"
                className="font-mono-hud text-[11px] tracking-[0.28em] text-[#8A8A8A]"
              >
                CONTACT
              </h2>
            </div>

            <div className="lg:col-span-8">
              <p className="max-w-[20ch] font-display text-[clamp(2rem,4vw,3.4rem)] font-medium leading-[1.08] tracking-[-0.03em] text-white">
                Open to research collaborations and AI engineering roles.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center border border-white/30 bg-white px-5 py-3 font-mono-hud text-[11px] tracking-[0.18em] text-[#050505] transition-colors duration-200 hover:bg-transparent hover:text-white"
                >
                  EMAIL RUDRAKSH
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center border border-white/20 bg-transparent px-5 py-3 font-mono-hud text-[11px] tracking-[0.18em] text-white transition-colors duration-200 hover:border-white/60"
                >
                  {copiedEmail ? 'EMAIL COPIED' : 'COPY EMAIL'}
                </button>
              </div>

              <div className="mt-12 grid gap-6 border-t border-white/12 pt-8 sm:grid-cols-2">
                <div>
                  <p className="font-mono-hud text-[10px] tracking-[0.22em] text-[#8A8A8A]">
                    EMAIL
                  </p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="mt-2 block break-all text-sm text-white transition-colors hover:text-[#D4D4D4]"
                  >
                    {PROFILE.email}
                  </a>
                </div>

                <div>
                  <p className="font-mono-hud text-[10px] tracking-[0.22em] text-[#8A8A8A]">
                    LINKS
                  </p>
                  <div className="mt-2 flex flex-col gap-1.5 text-sm">
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-white transition-colors hover:text-[#D4D4D4]"
                    >
                      GitHub
                    </a>
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-white transition-colors hover:text-[#D4D4D4]"
                    >
                      LinkedIn
                    </a>
                    <a
                      href={PROFILE.scholarUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-white transition-colors hover:text-[#D4D4D4]"
                    >
                      Google Scholar
                    </a>
                  </div>
                </div>
              </div>

              <footer className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 font-mono-hud text-[10px] tracking-[0.22em] text-[#8A8A8A]">
                <span>{PROFILE.fullName.toUpperCase()}</span>
                <span>{PROFILE.location.toUpperCase()}</span>
              </footer>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
