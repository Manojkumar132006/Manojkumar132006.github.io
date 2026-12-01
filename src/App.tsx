import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from 'motion/react';
import { ArrowRight, Command, Copy, Menu, Moon, Search, Sun, X } from 'lucide-react';
import {
  PROFILE,
  PROJECTS,
  TELEMETRY_METRICS,
  type ProjectCategory,
  type ProjectItem,
} from './data/portfolio';
import { AvatarCard } from './components/AvatarCard';
import { TerminalSwitcher } from './components/TerminalSwitcher';
import { SystemsSection } from './components/SystemsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ResearchSection } from './components/ResearchSection';
import { StackSection } from './components/StackSection';
import { SpecModal } from './components/SpecModal';
import { CommandPalette, type PaletteCommand } from './components/CommandPalette';
import { playChipBlip } from './utils/synthAudio';

const NAV_ITEMS = [
  { id: 'systems', label: 'Modules' },
  { id: 'experience', label: 'Experience' },
  { id: 'research', label: 'Research' },
  { id: 'stack', label: 'Stack' },
  { id: 'contact', label: 'Contact' },
];

const THEME_KEY = 'mkl_portfolio_theme';

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem(THEME_KEY);
    return saved === 'light' ? 'light' : 'dark';
  });
  const [sfxEnabled, setSfxEnabled] = useState(false);
  const [activeNav, setActiveNav] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const [inspectedProject, setInspectedProject] = useState<ProjectItem | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | undefined>(undefined);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 280, damping: 32, restDelta: 0.001 });

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2400);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'light' ? '#e4e9f2' : '#080a0f');
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      playChipBlip(sfxEnabled, next === 'light' ? 720 : 440, 0.05);
      showToast(`Console bench: ${next}`);
      return next;
    });
  }, [sfxEnabled, showToast]);

  const toggleSfx = useCallback(() => {
    setSfxEnabled((prev) => {
      const next = !prev;
      if (next) playChipBlip(true, 660, 0.06);
      showToast(next ? '8-bit synth SFX enabled' : '8-bit synth SFX muted');
      return next;
    });
  }, [showToast]);

  const copyEmail = useCallback(async () => {
    playChipBlip(sfxEnabled, 620, 0.045);
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      showToast(`Copied ${PROFILE.email}`);
    } catch {
      showToast(PROFILE.email);
    }
  }, [sfxEnabled, showToast]);

  const scrollTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    ) as HTMLElement[];

    function handleScroll() {
      if (window.scrollY < 160) {
        setActiveNav('');
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    if (!sections.length || !('IntersectionObserver' in window)) {
      return () => window.removeEventListener('scroll', handleScroll);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 160) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((sec) => observer.observe(sec));
    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const commands = useMemo<PaletteCommand[]>(() => {
    const findProj = (id: string) => PROJECTS.find((p) => p.id === id) ?? null;
    return [
      { label: 'Jump to Console Modules', hint: '#systems', run: () => scrollTo('systems') },
      { label: 'Jump to Experience Track', hint: '#experience', run: () => scrollTo('experience') },
      { label: 'Jump to Research & Honors', hint: '#research', run: () => scrollTo('research') },
      { label: 'Jump to Technical Stack', hint: '#stack', run: () => scrollTo('stack') },
      {
        label: 'Filter: AI & Tooling',
        hint: 'filter',
        run: () => {
          scrollTo('systems');
          setActiveFilter('ai');
        },
      },
      {
        label: 'Filter: Product & Full-Stack',
        hint: 'filter',
        run: () => {
          scrollTo('systems');
          setActiveFilter('fullstack');
        },
      },
      {
        label: 'Filter: Systems & CLI',
        hint: 'filter',
        run: () => {
          scrollTo('systems');
          setActiveFilter('systems');
        },
      },
      {
        label: 'Inspect Lattice Schematic',
        hint: 'modal',
        run: () => setInspectedProject(findProj('lattice')),
      },
      {
        label: 'Inspect Spindle Schematic',
        hint: 'modal',
        run: () => setInspectedProject(findProj('spindle')),
      },
      {
        label: 'Inspect Sieve Schematic',
        hint: 'modal',
        run: () => setInspectedProject(findProj('sieve')),
      },
      { label: `Copy Email (${PROFILE.email})`, hint: 'clipboard', run: copyEmail },
      { label: 'Toggle 8-Bit Synth SFX', hint: 'audio', run: toggleSfx },
      { label: 'Toggle Light / Dark Bench', hint: 'theme', run: toggleTheme },
      {
        label: 'Open GitHub Profile',
        hint: 'external',
        run: () => window.open(PROFILE.links.github, '_blank', 'noopener'),
      },
      {
        label: 'Open LinkedIn Profile',
        hint: 'external',
        run: () => window.open(PROFILE.links.linkedin, '_blank', 'noopener'),
      },
    ];
  }, [copyEmail, scrollTo, toggleSfx, toggleTheme]);

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />

      <header className="topbar">
        <div className="container topbar-inner">
          <a href="#top" className="brand" aria-label="Manoj Kumar Lakkala home">
            <img src="./avatar.png" alt="" className="brand-avatar" width={32} height={32} />
            <span className="brand-name">Manoj Kumar</span>
            <span className="brand-handle">{PROFILE.handle}</span>
          </a>

          <nav className="nav" aria-label="Primary">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link ${activeNav === item.id ? 'active' : ''}`}
              >
                {item.label}
                {activeNav === item.id && (
                  <motion.span
                    layoutId="nav-indicator"
                    className="nav-indicator"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
              </a>
            ))}
          </nav>

          <div className="topbar-actions">
            <button
              type="button"
              className="cmd-trigger"
              onClick={() => {
                playChipBlip(sfxEnabled, 600, 0.04);
                setPaletteOpen(true);
              }}
              aria-label="Open command palette"
            >
              <Search size={15} className="cmd-search-icon" />
              <Command size={14} className="cmd-kbd cmd-desktop-only" />
              <span className="cmd-kbd cmd-desktop-only">K</span>
              <span className="cmd-label">Quick Jump</span>
            </button>

            <button
              type="button"
              className="icon-btn"
              onClick={(e) => {
                toggleTheme();
                e.currentTarget.blur();
              }}
              aria-label="Toggle color theme"
              title="Toggle light/dark console bench"
            >
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            <button
              type="button"
              className="icon-btn menu-toggle"
              onClick={() => setMobileMenuOpen((o) => !o)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              className="mobile-nav"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="mobile-nav-link"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="container">
            <div className="hero-grid">
              <motion.div
                className="hero-content"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <h1 className="hero-title">
                  Manoj Kumar <span className="accent-text">Lakkala</span>
                </h1>

                <p className="hero-subtitle">
                  <strong className="lead-em">Product engineer</strong> building{' '}
                  <strong className="lead-em">AI-native developer tools</strong>,{' '}
                  <strong className="lead-em">fault-tolerant backend platforms</strong>, and
                  full-stack products from zero to launch.
                </p>

                <p className="hero-bio">
                  Product Engineer at <strong>Upsure AI</strong> (shipping insurance microservices,
                  a full-stack Chrome extension, and GLiNER extraction pipelines) and former CTO at{' '}
                  <strong>BandiWala</strong> (zero to 1,700+ Play Store downloads at 4.7 stars in
                  under two months). Peer-reviewed <strong>IEEE ICMACC 2026</strong> author.
                </p>

                <div className="hero-cta-row">
                  <motion.a
                    href="#systems"
                    className="btn btn-primary"
                    whileHover={{ y: -2 }}
                    whileTap={{ y: 2 }}
                    onClick={() => playChipBlip(sfxEnabled, 580, 0.04)}
                  >
                    <span>Explore Modules</span>
                    <ArrowRight size={16} />
                  </motion.a>

                  <motion.button
                    type="button"
                    className="btn btn-secondary"
                    onClick={copyEmail}
                    whileHover={{ y: -2 }}
                    whileTap={{ y: 2 }}
                  >
                    <Copy size={15} />
                    <span>Copy Email</span>
                  </motion.button>

                  <div className="social-pills">
                    <motion.a
                      href={PROFILE.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-pill"
                      aria-label="GitHub profile"
                      whileHover={{ y: -2 }}
                      whileTap={{ y: 2 }}
                    >
                      GitHub
                    </motion.a>
                    <motion.a
                      href={PROFILE.links.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-pill"
                      aria-label="LinkedIn profile"
                      whileHover={{ y: -2 }}
                      whileTap={{ y: 2 }}
                    >
                      LinkedIn
                    </motion.a>
                    <motion.a
                      href={PROFILE.links.x}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-pill"
                      aria-label="X profile"
                      whileHover={{ y: -2 }}
                      whileTap={{ y: 2 }}
                    >
                      X
                    </motion.a>
                  </div>
                </div>
              </motion.div>

              <div className="hero-stage">
                <AvatarCard sfxEnabled={sfxEnabled} onToggleSfx={toggleSfx} />
                <TerminalSwitcher sfxEnabled={sfxEnabled} />
              </div>
            </div>

            <div className="hero-metrics">
              {TELEMETRY_METRICS.map((metric, idx) => (
                <motion.div
                  key={metric.label}
                  className="synth-chassis metric-tile"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.16 + idx * 0.05 }}
                  whileHover={{ y: -2 }}
                >
                  <div className="oled-screen">
                    <div className="oled-top">
                      <span className="metric-value">{metric.value}</span>
                      <span
                        className={`led-dot ${idx % 2 === 0 ? 'led-amber' : 'led-cobalt'}`}
                        aria-hidden="true"
                      />
                    </div>
                    <div className={`metric-label ${idx % 2 === 0 ? 'label-amber' : 'label-cobalt'}`}>
                      {metric.label}
                    </div>
                    <div className="metric-sub">{metric.detail}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <SystemsSection
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          onInspectSpec={setInspectedProject}
          sfxEnabled={sfxEnabled}
        />

        <ExperienceSection />

        <ResearchSection />

        <StackSection />

        <section className="section" id="contact">
          <div className="container">
            <motion.div
              className="synth-chassis contact-box"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45 }}
            >
              <span className="chassis-screw tl" aria-hidden="true" />
              <span className="chassis-screw tr" aria-hidden="true" />
              <span className="chassis-screw bl" aria-hidden="true" />
              <span className="chassis-screw br" aria-hidden="true" />

              <div className="contact-left">
                <h2>Let&rsquo;s build products that ship cleanly.</h2>
                <p>
                  Open to high-ownership product engineering, AI infrastructure, and full-stack
                  systems roles.
                </p>
              </div>
              <div className="contact-actions">
                <motion.a
                  href={`mailto:${PROFILE.email}`}
                  className="btn btn-primary"
                  whileHover={{ y: -2 }}
                  whileTap={{ y: 2 }}
                >
                  {PROFILE.email}
                </motion.a>
                <motion.button
                  type="button"
                  className="btn btn-secondary"
                  onClick={copyEmail}
                  whileHover={{ y: -2 }}
                  whileTap={{ y: 2 }}
                >
                  Copy Address
                </motion.button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <p>
            &copy; 2026 {PROFILE.name} · {PROFILE.location}
          </p>
          <div className="footer-links">
            <a href={PROFILE.links.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={PROFILE.links.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={PROFILE.links.x} target="_blank" rel="noopener noreferrer">
              X ({PROFILE.handle})
            </a>
            <a href={PROFILE.links.bandiwala} target="_blank" rel="noopener noreferrer">
              BandiWala
            </a>
          </div>
        </div>
      </footer>

      <SpecModal
        project={inspectedProject}
        onClose={() => setInspectedProject(null)}
        onNotify={showToast}
      />
      <CommandPalette
        open={paletteOpen}
        commands={commands}
        onClose={() => setPaletteOpen(false)}
      />

      <AnimatePresence>
        {toast && (
          <motion.div
            className="toast"
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.18 }}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
export default App;
