import { motion } from 'motion/react';
import { STACK_GROUPS } from '../data/portfolio';

export function StackSection() {
  return (
    <section className="section section-alt" id="stack">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <h2 className="section-title">Console Rack &amp; Stack</h2>
          </div>
          <p className="section-desc">
            Product engineering frameworks, AI tooling primitives, fault-tolerant data layers, and systems languages.
          </p>
        </motion.div>

        <div className="stack-grid">
          {STACK_GROUPS.map((group, idx) => (
            <motion.div
              key={group.title}
              className="synth-chassis stack-group"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.07 }}
            >
              <h3>
                <span className="led-dot led-cobalt" />
                {group.title}
              </h3>
              <div className="pill-cloud">
                {group.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
