import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { FILTER_TABS, PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolio';
import { playChipBlip } from '../utils/synthAudio';

interface SystemsSectionProps {
  activeFilter: ProjectCategory;
  onFilterChange: (cat: ProjectCategory) => void;
  onInspectSpec: (project: ProjectItem) => void;
  sfxEnabled: boolean;
}

export function SystemsSection({
  activeFilter,
  onFilterChange,
  onInspectSpec,
  sfxEnabled,
}: SystemsSectionProps) {
  const visibleProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(activeFilter));

  return (
    <section className="section" id="systems">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <h2 className="section-title">Product &amp; AI Console Modules</h2>
          </div>
          <p className="section-desc">
            Production full-stack products, AST-powered AI developer tools, intelligent scanners, and low-level systems engineering.
          </p>
        </motion.div>

        <div className="filter-bar" role="tablist" aria-label="Filter modules by domain">
          {FILTER_TABS.map((tab, idx) => {
            const isActive = activeFilter === tab.id;
            const count =
              tab.id === 'all'
                ? PROJECTS.length
                : PROJECTS.filter((p) =>
                    p.categories.includes(tab.id as Exclude<ProjectCategory, 'all'>)
                  ).length;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`filter-btn ${isActive ? 'active' : ''}`}
                onClick={() => {
                  playChipBlip(sfxEnabled, 420 + idx * 65, 0.04);
                  onFilterChange(tab.id);
                }}
              >
                {isActive && (
                  <motion.div
                    layoutId="filter-pill"
                    className="filter-pill-bg"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span>{tab.label}</span>
                <span className="filter-count">{count}</span>
              </button>
            );
          })}
        </div>

        <motion.div layout className="projects-grid">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project) => (
              <motion.article
                layout
                key={project.id}
                className={`synth-chassis project-card ${project.featured ? 'featured' : ''}`}
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 8 }}
                whileHover={{ y: -4 }}
                transition={{
                  layout: { type: 'spring', stiffness: 320, damping: 28 },
                  duration: 0.24,
                }}
              >
                <div className="module-bar">
                  <div className="module-id-wrap">
                    <span
                      className={`led-dot ${project.featured ? 'led-cobalt' : 'led-amber'}`}
                      aria-hidden="true"
                    />
                    <code className="module-code">{project.moduleId}</code>
                  </div>
                  <span className="card-year">{project.year}</span>
                </div>

                <div className="card-badges">
                  {project.badges.map((b) => (
                    <span
                      key={b.label}
                      className={`badge ${b.tone === 'cobalt' ? 'badge-cobalt' : b.tone === 'amber' ? 'badge-amber' : ''}`}
                    >
                      {b.label}
                    </span>
                  ))}
                </div>

                <h3 className="card-title">
                  <span>{project.title}</span>
                  {project.codeTag && <code>{project.codeTag}</code>}
                </h3>

                <p className="card-summary">{project.summary}</p>

                <ul className="card-highlights">
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className="card-footer">
                  <div className="card-links-group">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="card-link"
                      >
                        GitHub <ArrowUpRight size={14} />
                      </a>
                    )}
                    {project.explorerUrl && (
                      <a
                        href={project.explorerUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="card-link card-link-accent"
                      >
                        Live Spec <ArrowUpRight size={14} />
                      </a>
                    )}
                    {!project.githubUrl && project.statusNote && (
                      <span className="card-note">{project.statusNote}</span>
                    )}
                  </div>

                  <motion.button
                    type="button"
                    className="spec-btn"
                    whileTap={{ y: 1 }}
                    onClick={() => {
                      playChipBlip(sfxEnabled, 680, 0.045);
                      onInspectSpec(project);
                    }}
                  >
                    Open Schematic
                  </motion.button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
