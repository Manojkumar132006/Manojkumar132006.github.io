import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { TERMINAL_MODES } from '../data/portfolio';
import { playChipBlip } from '../utils/synthAudio';

interface TerminalSwitcherProps {
  sfxEnabled: boolean;
}

export function TerminalSwitcher({ sfxEnabled }: TerminalSwitcherProps) {
  const [activeId, setActiveId] = useState(TERMINAL_MODES[0].id);
  const current = TERMINAL_MODES.find((m) => m.id === activeId) ?? TERMINAL_MODES[0];

  return (
    <motion.div
      className="synth-chassis terminal-card"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
    >
      <div className="terminal-head">
        <div className="terminal-dots">
          <span className="led-dot led-cobalt" />
          <span>{current.cwd}</span>
        </div>
        <div className="terminal-tabs" role="tablist" aria-label="Synth channels">
          {TERMINAL_MODES.map((tab, idx) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={tab.id === activeId}
              className={`terminal-tab ${tab.id === activeId ? 'active' : ''}`}
              onClick={() => {
                playChipBlip(sfxEnabled, 460 + idx * 90, 0.04);
                setActiveId(tab.id);
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="terminal-body">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
          >
            {current.lines.map((line, i) => (
              <div key={i} className={`t-line-${line.type}`}>
                {line.text}
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
