import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const LINKS = [
  { id: 'problem', label: 'The Problem' },
  { id: 'solution', label: 'Our Approach' },
  { id: 'process', label: 'Process' },
  { id: 'why-us', label: 'Why Us' },
  { id: 'test', label: 'Free Test' },
  { id: 'who', label: 'Who It\'s For' },
  { id: 'about', label: 'About' },
  { id: 'cta', label: 'Contact' },
];

export function Nav({ onOpenLeadForm }: { onOpenLeadForm: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <>
      <motion.header
        className="nav"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        style={{
          background: scrolled ? 'rgba(10, 11, 13, 0.85)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderBottom: scrolled ? '1px solid var(--border)' : 'none',
        }}
      >
        <div className="nav-inner">
          <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="nav-logo">
            Scale<span>Core</span>
          </a>
          <nav className="nav-links">
            {LINKS.map((link) => (
              <button key={link.id} type="button" className="nav-link" onClick={() => scrollTo(link.id)}>
                {link.label}
              </button>
            ))}
          </nav>
          <button type="button" className="btn btn-primary nav-cta" onClick={onOpenLeadForm}>
            Free Dependency Test
          </button>
          <button
            type="button"
            className="nav-mobile-toggle"
            aria-label="Toggle menu"
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="nav-mobile"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {LINKS.map((link) => (
              <button key={link.id} type="button" className="nav-mobile-link" onClick={() => scrollTo(link.id)}>
                {link.label}
              </button>
            ))}
            <button type="button" className="btn btn-primary nav-mobile-cta" onClick={() => { onOpenLeadForm(); setMobileOpen(false); }}>
              Free Dependency Test
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .nav {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 100;
          transition: background 0.3s, border-color 0.3s;
        }
        .nav-inner {
          max-width: var(--container-max);
          margin: 0 auto;
          padding: 0 1.5rem;
          height: var(--nav-height);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 2rem;
        }
        .nav-logo {
          font-family: var(--font-serif);
          font-size: 1.5rem;
          color: var(--text-primary);
        }
        .nav-logo span { color: var(--accent); }
        .nav-links {
          display: flex;
          align-items: center;
          gap: 0.25rem;
        }
        .nav-link {
          padding: 0.5rem 0.75rem;
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--text-secondary);
          background: none;
          border: none;
          border-radius: 4px;
          transition: color 0.2s, background 0.2s;
        }
        .nav-link:hover { color: var(--text-primary); background: var(--accent-subtle); }
        .nav-cta { display: none; }
        .nav-mobile-toggle { display: none; background: none; border: none; color: var(--text-primary); padding: 0.5rem; }

        @media (min-width: 900px) {
          .nav-cta { display: inline-flex; }
        }
        @media (max-width: 899px) {
          .nav-links { display: none; }
          .nav-mobile-toggle { display: block; }
        }

        .nav-mobile {
          position: fixed;
          top: var(--nav-height);
          left: 0;
          right: 0;
          background: var(--bg-secondary);
          border-bottom: 1px solid var(--border);
          padding: 1rem 1.5rem 2rem;
          z-index: 99;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .nav-mobile-link {
          padding: 0.75rem 1rem;
          font-size: 1rem;
          font-weight: 500;
          color: var(--text-primary);
          background: none;
          border: none;
          text-align: left;
          border-radius: 6px;
          transition: background 0.2s;
        }
        .nav-mobile-link:hover { background: var(--bg-card); }
        .nav-mobile-cta { margin-top: 0.5rem; width: 100%; }
      `}</style>
    </>
  );
}
