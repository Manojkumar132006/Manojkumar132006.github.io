import { useState, type MouseEvent } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Cpu, Headphones, Volume2, VolumeX } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { playChipBlip } from '../utils/synthAudio';

const PATCHES = [
  { label: 'Product & AI Systems', tag: 'Patch 01', icon: 'cpu' as const },
  { label: '8-Bit Synth Mode', tag: 'Patch 02', icon: 'audio' as const },
];

interface AvatarCardProps {
  sfxEnabled: boolean;
  onToggleSfx: () => void;
}

export function AvatarCard({ sfxEnabled, onToggleSfx }: AvatarCardProps) {
  const [patchIndex, setPatchIndex] = useState(0);
  const [knobAngles, setKnobAngles] = useState([35, -40]);
  const [dpadNudge, setDpadNudge] = useState({ x: 0, y: 0 });
  const patch = PATCHES[patchIndex];

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), {
    stiffness: 240,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 240,
    damping: 22,
  });

  function handlePointerMove(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(px);
    mouseY.set(py);
  }

  function handlePointerLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  function turnKnob(idx: 0 | 1) {
    playChipBlip(sfxEnabled, idx === 0 ? 640 : 780, 0.04);
    setKnobAngles((prev) => {
      const next = [...prev];
      next[idx] = next[idx] + 45;
      return next;
    });
  }

  function pressDpad(dx: number, dy: number) {
    playChipBlip(sfxEnabled, 480 + (dx + 1) * 70 + (dy + 1) * 40, 0.04);
    setDpadNudge({ x: dx * 4, y: dy * 4 });
    window.setTimeout(() => setDpadNudge({ x: 0, y: 0 }), 220);
  }

  return (
    <div className="avatar-card-wrap">
      <motion.div
        className="synth-chassis avatar-card"
        style={{ rotateX, rotateY }}
        onMouseMove={handlePointerMove}
        onMouseLeave={handlePointerLeave}
        initial={{ opacity: 0, y: 18, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 220, damping: 24, delay: 0.1 }}
      >
        <span className="chassis-screw tl" aria-hidden="true" />
        <span className="chassis-screw tr" aria-hidden="true" />
        <span className="chassis-screw bl" aria-hidden="true" />
        <span className="chassis-screw br" aria-hidden="true" />

        <div className="avatar-header-bar">
          <button
            type="button"
            className="avatar-mode-btn"
            onClick={() => {
              playChipBlip(sfxEnabled, 560, 0.05);
              setPatchIndex((i) => (i + 1) % PATCHES.length);
            }}
            aria-label="Switch synth patch mode"
          >
            {patch.icon === 'audio' ? <Headphones size={13} /> : <Cpu size={13} />}
            <span>{patch.label}</span>
            <span className="eq-bars" aria-hidden="true">
              {[0.5, 1, 0.7, 0.9].map((scale, idx) => (
                <motion.span
                  key={idx}
                  animate={{
                    height:
                      patch.icon === 'audio'
                        ? ['3px', '12px', '4px']
                        : ['4px', `${6 + idx * 2}px`, '4px'],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 0.72 + idx * 0.14,
                    ease: 'easeInOut',
                    delay: idx * 0.1,
                  }}
                  style={{ opacity: 0.75 + scale * 0.25 }}
                />
              ))}
            </span>
          </button>

          <div className="avatar-header-controls">
            <button
              type="button"
              className={`sfx-btn ${sfxEnabled ? 'on' : ''}`}
              onClick={onToggleSfx}
              aria-label={sfxEnabled ? 'Mute 8-bit synth audio' : 'Enable 8-bit synth audio'}
              title="Toggle 8-bit synth clicks"
            >
              {sfxEnabled ? <Volume2 size={12} /> : <VolumeX size={12} />}
              <span>SFX</span>
            </button>
            <span className="avatar-tag-right">{patch.tag}</span>
          </div>
        </div>

        <div className="avatar-stage-body">
          <div className="avatar-stage-top">
            <div className="crt-scanlines" aria-hidden="true" />
            <div className="screen-glare" aria-hidden="true" />
            <div className="hud-brackets" aria-hidden="true">
              <span className="hb tl" />
              <span className="hb tr" />
              <span className="hb bl" />
              <span className="hb br" />
            </div>
            <motion.div
              className="avatar-img-frame"
              animate={{ x: dpadNudge.x, y: dpadNudge.y }}
              whileHover={{ y: -3, scale: 1.03 }}
              transition={{ type: 'spring', stiffness: 320, damping: 20 }}
            >
              <img
                src="./avatar.png"
                alt="Manoj Kumar Lakkala pixel avatar wearing headphones and pixel sunglasses"
                className="avatar-img"
                width={184}
                height={184}
              />
            </motion.div>
          </div>

          <div className="avatar-card-foot">
            <div className="handheld-dpad" aria-label="8-bit D-pad controls">
              <button
                type="button"
                className="dpad-btn dpad-up"
                aria-label="Nudge avatar up"
                onClick={() => pressDpad(0, -1)}
              />
              <button
                type="button"
                className="dpad-btn dpad-left"
                aria-label="Nudge avatar left"
                onClick={() => pressDpad(-1, 0)}
              />
              <span className="dpad-center" aria-hidden="true" />
              <button
                type="button"
                className="dpad-btn dpad-right"
                aria-label="Nudge avatar right"
                onClick={() => pressDpad(1, 0)}
              />
              <button
                type="button"
                className="dpad-btn dpad-down"
                aria-label="Nudge avatar down"
                onClick={() => pressDpad(0, 1)}
              />
            </div>

            <div className="avatar-identity">
              <strong>{PROFILE.handle}</strong>
              <span>{PROFILE.location}</span>
            </div>

            <div className="synth-deck-right">
              <div className="knob-rack" aria-label="Interactive 2.5D synth dials">
                {knobAngles.map((angle, idx) => (
                  <div key={idx} className="knob-unit">
                    <div className="knob-ring">
                      <motion.button
                        type="button"
                        className="rotary-knob"
                        aria-label={`Rotate synth dial ${idx + 1}`}
                        onClick={() => turnKnob(idx as 0 | 1)}
                        animate={{ rotate: angle }}
                        whileTap={{ y: 2 }}
                        transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                      >
                        <span className="knob-cap" />
                        <span className="knob-marker" />
                      </motion.button>
                    </div>
                    <span className="knob-label">{idx === 0 ? 'tone' : 'drive'}</span>
                  </div>
                ))}
              </div>
              <span className="avatar-status-badge">B.Tech IT '28</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
