import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

interface SpecModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNotify: (msg: string) => void;
}

function renderHighlightedLine(line: string) {
  const trimmed = line.trim();
  if (trimmed.startsWith('#') || trimmed.startsWith('//')) {
    return <span className="code-comment">{line}</span>;
  }
  const tokens = line.split(/(\s+)/);
  return tokens.map((tok, i) => {
    if (
      /^(lt|solana|go|pytest|spindle|sieve|cargo|\$|\.)/.test(tok) ||
      tok.startsWith('spindle/') ||
      tok.startsWith('--')
    ) {
      return (
        <span key={i} className="code-kw">
          {tok}
        </span>
      );
    }
    if (/^\d+%?$|70%|90%\+|50\/50|^4xu1|^FPMb/.test(tok) || tok.startsWith('"')) {
      return (
        <span key={i} className="code-amber">
          {tok}
        </span>
      );
    }
    return <span key={i}>{tok}</span>;
  });
}

export function SpecModal({ project, onClose, onNotify }: SpecModalProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    setCopiedKey(null);
    if (!project) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  async function copyValue(label: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(label);
      onNotify(`Copied ${label}`);
      window.setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      onNotify(value);
    }
  }

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="spec-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            className="synth-chassis modal-panel"
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          >
            <span className="chassis-screw tl" aria-hidden="true" />
            <span className="chassis-screw tr" aria-hidden="true" />
            <span className="chassis-screw bl" aria-hidden="true" />
            <span className="chassis-screw br" aria-hidden="true" />

            <div className="modal-head">
              <div>
                <div className="modal-meta-row">
                  <span className="led-dot led-amber" />
                  <span className="modal-domain">{project.spec.domain}</span>
                  <code className="module-code">{project.moduleId}</code>
                </div>
                <h3 id="spec-modal-title">
                  {project.title}: {project.spec.subtitle}
                </h3>
              </div>
              <button
                type="button"
                className="modal-close"
                onClick={onClose}
                aria-label="Close schematic modal"
                autoFocus
              >
                <X size={16} />
              </button>
            </div>

            <div className="modal-body">
              <p style={{ margin: 0 }}>{project.spec.overview}</p>

              <div
                className={`spec-kv-grid ${
                  project.spec.metrics.filter((m) => m.value.length <= 34).length === 3
                    ? 'spec-kv-grid-3'
                    : ''
                }`}
              >
                {project.spec.metrics.map((m) => {
                  const isWide = m.value.length > 34;
                  const isCopyable =
                    m.label.toLowerCase().includes('program id') ||
                    m.label.toLowerCase().includes('repository');
                  const isCopied = copiedKey === m.label;
                  return (
                    <div
                      key={m.label}
                      className={`spec-kv ${isWide ? 'spec-kv-wide' : ''}`}
                    >
                      <div className="spec-kv-top">
                        <div className="spec-kv-label">{m.label}</div>
                        {isCopyable && (
                          <button
                            type="button"
                            className="spec-copy-btn"
                            onClick={() => copyValue(m.label, m.value)}
                            aria-label={`Copy ${m.label}`}
                          >
                            {isCopied ? <Check size={12} /> : <Copy size={12} />}
                            <span>{isCopied ? 'Copied' : 'Copy'}</span>
                          </button>
                        )}
                      </div>
                      <div className="spec-kv-val mono">{m.value}</div>
                    </div>
                  );
                })}
              </div>

              <div className="spec-code-wrap">
                <div className="spec-code-head">
                  <span>CLI &amp; Architecture</span>
                  <button
                    type="button"
                    className="spec-copy-btn"
                    onClick={() => copyValue('CLI snippet', project.spec.snippet)}
                    aria-label="Copy CLI snippet"
                  >
                    {copiedKey === 'CLI snippet' ? <Check size={12} /> : <Copy size={12} />}
                    <span>{copiedKey === 'CLI snippet' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <pre className="spec-code">
                  <code>
                    {project.spec.snippet.split('\n').map((line, idx) => (
                      <div key={idx}>{renderHighlightedLine(line)}</div>
                    ))}
                  </code>
                </pre>
              </div>
            </div>

            {(project.githubUrl || project.explorerUrl) && (
              <div className="modal-foot">
                <div className="modal-foot-links">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary btn-sm"
                    >
                      <span>View Source</span>
                      <ArrowUpRight size={14} />
                    </a>
                  )}
                  {project.explorerUrl && (
                    <a
                      href={project.explorerUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm"
                    >
                      <span>Live Spec</span>
                      <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>
                <span className="modal-foot-meta mono">
                  {project.statusNote
                    ? `${project.statusNote} · ${project.year}`
                    : `Shipped · ${project.year}`}
                </span>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
