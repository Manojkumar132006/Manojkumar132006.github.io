import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolio';

export function ResearchSection() {
  return (
    <section className="section" id="research">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <h2 className="section-title">Research, Honors &amp; Education</h2>
          </div>
          <p className="section-desc">
            Peer-reviewed IEEE research, competitive engineering finishes, and undergraduate foundation.
          </p>
        </motion.div>

        <div className="recognition-grid">
          <motion.article
            className="synth-chassis paper-card"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            whileHover={{ y: -3 }}
          >
            <div className="paper-badge-row">
              <span className="badge badge-amber">Peer-Reviewed Publication</span>
              <span className="paper-conf">IEEE ICMACC 2026</span>
            </div>

            <h3 className="paper-title">
              &ldquo;MedChain: A Blockchain-Based Decentralized Framework for Secure Health Record Management and DAO-Governed Insurance Claim Adjudication&rdquo;
            </h3>

            <p className="paper-desc">
              Co-authored and presented at <strong>ICMACC 2026 (IEEE)</strong> in collaboration with IIIT Hyderabad. Proposes a tamper-proof health record verification layer paired with decentralized claim adjudication.
            </p>

            <div className="paper-meta">
              <span>Solidity</span>
              <span>Hardhat</span>
              <span>Ethers.js</span>
              <span>IIIT Hyderabad</span>
            </div>
          </motion.article>

          <div className="honors-col">
            <motion.article
              className="synth-chassis honor-card"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: 0.06 }}
              whileHover={{ y: -2 }}
            >
              <span className="honor-label">First Place</span>
              <h3>Software Hackathon: 1st Place</h3>
              <p>Built and shipped the winning software product under competition constraints.</p>
            </motion.article>

            <motion.article
              className="synth-chassis honor-card"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: 0.12 }}
              whileHover={{ y: -2 }}
            >
              <span className="honor-label">Finalist</span>
              <h3>Winter Coding Contest 4.0: Finalist</h3>
              <p>Selected as finalist in algorithmic and problem-solving competition.</p>
            </motion.article>

            <motion.article
              className="synth-chassis honor-card edu-card"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: 0.18 }}
              whileHover={{ y: -2 }}
            >
              <span className="honor-label">{PROFILE.education.period}</span>
              <h3>{PROFILE.education.school}</h3>
              <p>
                {PROFILE.education.degree} · {PROFILE.education.location}
              </p>
            </motion.article>
          </div>
        </div>
      </div>
    </section>
  );
}
