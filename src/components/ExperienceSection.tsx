import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolio';

export function ExperienceSection() {
  return (
    <section className="section section-alt" id="experience">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <h2 className="section-title">Product Engineering Track</h2>
          </div>
          <p className="section-desc">
            Shipping production insurance backends, AI document extraction pipelines, and zero-to-one mobile platforms.
          </p>
        </motion.div>

        <div className="timeline">
          {EXPERIENCES.map((exp, idx) => (
            <motion.article
              key={exp.id}
              className="timeline-item"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.42, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="timeline-rail" aria-hidden="true">
                <span className={`timeline-node ${exp.current ? 'active' : ''}`} />
              </div>

              <div className="synth-chassis timeline-card">
                <div className="timeline-meta">
                  <div>
                    <h3 className="timeline-role">{exp.role}</h3>
                    <div className="timeline-org">
                      {exp.company} ·{' '}
                      {exp.companyUrl ? (
                        <a
                          href={exp.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-link"
                        >
                          bandiwala.co.in{' '}
                          <ArrowUpRight size={13} style={{ display: 'inline', verticalAlign: '-2px' }} />
                        </a>
                      ) : (
                        <span>{exp.location}</span>
                      )}
                    </div>
                  </div>
                  <span className="timeline-date">{exp.period}</span>
                </div>

                <ul className="timeline-bullets">
                  {exp.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>

                <div className="timeline-tags">
                  {exp.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
