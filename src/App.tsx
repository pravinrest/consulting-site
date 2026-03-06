import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  Users,
  Target,
  Shield,
  Zap,
  ClipboardList,
  CheckCircle2,
  Quote,
} from 'lucide-react';
import { Nav } from './components/Nav';
import { LeadForm } from './components/LeadForm';
import './App.css';

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.5 },
};

export default function App() {
  const [leadFormOpen, setLeadFormOpen] = useState(false);

  return (
    <>
      <Nav onOpenLeadForm={() => setLeadFormOpen(true)} />
      <LeadForm isOpen={leadFormOpen} onClose={() => setLeadFormOpen(false)} />

      <main>
        {/* 1. Hero */}
        <section className="hero" id="hero">
          <div className="hero-bg" />
          <div className="section hero-inner">
            <motion.div
              className="hero-content"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <span className="section-label">Business Systems & Revenue Scaling</span>
              <h1 className="hero-title">
                Scale your business <em>without</em> the bottleneck.
              </h1>
              <p className="hero-subtitle">
                We help owners of small and mid-size companies build systems that run without them—so revenue grows and the business doesn't depend on one person.
              </p>
              <div className="hero-ctas">
                <button type="button" className="btn btn-primary" onClick={() => setLeadFormOpen(true)}>
                  Get your free dependency test
                  <ArrowRight size={18} />
                </button>
                <a href="#problem" className="btn btn-outline">
                  See the problem we solve
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 2. Business Problem */}
        <section className="section" id="problem">
          <motion.div className="section-header" {...fadeUp}>
            <span className="section-label">The bottleneck</span>
            <h2 className="section-title">Your business can't scale if it runs through you.</h2>
            <p className="section-subtitle">
              Growth stalls when every decision, client, and process depends on the owner. We help you fix that.
            </p>
          </motion.div>
          <motion.div className="problem-grid" {...fadeUp}>
            <div className="problem-card">
              <div className="problem-icon"><Users size={28} /></div>
              <h3>Owner dependency</h3>
              <p>Key relationships, decisions, and knowledge live in one person. When you're out, the machine slows or stops.</p>
            </div>
            <div className="problem-card">
              <div className="problem-icon"><BarChart3 size={28} /></div>
              <h3>Revenue ceiling</h3>
              <p>Revenue hits a cap because capacity is limited by your time and attention, not by systems or team.</p>
            </div>
            <div className="problem-card">
              <div className="problem-icon"><Target size={28} /></div>
              <h3>Unclear priorities</h3>
              <p>Without clear roles and processes, the team doesn't know what to do next—and you become the default bottleneck.</p>
            </div>
          </motion.div>
        </section>

        {/* 3. Our Solution */}
        <section className="section solution-section" id="solution">
          <motion.div className="section-header" {...fadeUp}>
            <span className="section-label">Our approach</span>
            <h2 className="section-title">Systems that run without you.</h2>
            <p className="section-subtitle">
              We design and implement business systems and revenue operations so your company can scale predictably and sustainably.
            </p>
          </motion.div>
          <motion.div className="solution-cards" {...fadeUp}>
            <div className="solution-card">
              <Shield size={24} className="solution-card-icon" />
              <h3>Clarity first</h3>
              <p>We map how work actually flows, where it gets stuck, and what must change before adding more people or tools.</p>
            </div>
            <div className="solution-card">
              <ClipboardList size={24} className="solution-card-icon" />
              <h3>Process & playbooks</h3>
              <p>Documented processes and playbooks so your team can deliver consistently without you in the loop.</p>
            </div>
            <div className="solution-card">
              <Zap size={24} className="solution-card-icon" />
              <h3>Revenue operations</h3>
              <p>Pipeline, pricing, and go-to-market designed to scale revenue while you focus on strategy and leadership.</p>
            </div>
          </motion.div>
        </section>

        {/* 4. Process / Framework */}
        <section className="section" id="process">
          <motion.div className="section-header" {...fadeUp}>
            <span className="section-label">How we work</span>
            <h2 className="section-title">A clear process, not a black box.</h2>
            <p className="section-subtitle">
              From assessment to implementation, we follow a structured framework so you always know what's next.
            </p>
          </motion.div>
          <motion.div className="process-timeline" {...fadeUp}>
            {[
              { step: '01', title: 'Discovery & assessment', desc: 'We map your current state, bottlenecks, and goals so we only build what matters.' },
              { step: '02', title: 'Strategy & design', desc: 'We design the systems, roles, and processes that will scale your revenue and reduce dependency.' },
              { step: '03', title: 'Implementation', desc: 'We work alongside your team to implement playbooks, tools, and habits that stick.' },
              { step: '04', title: 'Optimize & scale', desc: 'We refine and hand off so your business runs without us—and without you as the single point of failure.' },
            ].map((item) => (
              <div key={item.step} className="process-item">
                <span className="process-step">{item.step}</span>
                <div className="process-content">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </section>

        {/* 5. Why Choose Us */}
        <section className="section why-section" id="why-us">
          <motion.div className="section-header" {...fadeUp}>
            <span className="section-label">Why work with us</span>
            <h2 className="section-title">Built for owners who want to scale—and step back.</h2>
          </motion.div>
          <motion.div className="why-grid" {...fadeUp}>
            {[
              { icon: CheckCircle2, text: 'Focused on SMBs—we speak your language and respect your constraints.' },
              { icon: CheckCircle2, text: 'Outcome-led: we tie our work to revenue and reduced owner dependency.' },
              { icon: CheckCircle2, text: 'No long-term lock-in; we set you up to run without us.' },
              { icon: CheckCircle2, text: 'Proven frameworks, adapted to your industry and size.' },
            ].map(({ icon: Icon, text }, idx) => (
              <div key={idx} className="why-item">
                <Icon size={20} className="why-icon" />
                <span>{text}</span>
              </div>
            ))}
          </motion.div>
        </section>

        {/* 6. Free Dependency Test CTA */}
        <section className="section test-cta-section" id="test">
          <motion.div className="test-cta-card" {...fadeUp}>
            <span className="section-label">Free assessment</span>
            <h2 className="section-title" style={{ marginBottom: '1rem' }}>How dependent is your business on you?</h2>
            <p className="section-subtitle" style={{ marginBottom: '1.5rem' }}>
              Take our free Business Owner Dependency Test. You'll get a clear snapshot and next steps—no commitment.
            </p>
            <button type="button" className="btn btn-primary" onClick={() => setLeadFormOpen(true)}>
              Get your free test
              <ArrowRight size={18} />
            </button>
          </motion.div>
        </section>

        {/* 7. Who This Is For */}
        <section className="section" id="who">
          <motion.div className="section-header" {...fadeUp}>
            <span className="section-label">Ideal fit</span>
            <h2 className="section-title">Who this is for.</h2>
            <p className="section-subtitle">
              We work best with owners who are ready to build a business that doesn't rely on them for every key outcome.
            </p>
          </motion.div>
          <motion.div className="who-list" {...fadeUp}>
            <div className="who-item">
              <CheckCircle2 size={22} />
              <span>Small to mid-size businesses (typically 10–500 employees or equivalent revenue complexity)</span>
            </div>
            <div className="who-item">
              <CheckCircle2 size={22} />
              <span>Owners who see growth potential but feel stuck by capacity or dependency</span>
            </div>
            <div className="who-item">
              <CheckCircle2 size={22} />
              <span>Leaders willing to invest in systems and change how work gets done</span>
            </div>
            <div className="who-item">
              <CheckCircle2 size={22} />
              <span>Companies that want to scale revenue without scaling owner hours</span>
            </div>
          </motion.div>
        </section>

        {/* 8. About / Philosophy */}
        <section className="section about-section" id="about">
          <motion.div className="about-inner" {...fadeUp}>
            <Quote size={32} className="about-quote" />
            <blockquote className="about-quote-text">
              We believe the best businesses are built to run without a single point of failure. Our job is to help you design systems, clarify roles, and scale revenue so you can lead—instead of being the bottleneck.
            </blockquote>
            <p className="section-subtitle" style={{ marginTop: '1rem', textAlign: 'center' }}>
              That's the philosophy behind everything we do: fewer fire drills, more predictable growth, and a company that works for you.
            </p>
          </motion.div>
        </section>

        {/* 9. Final CTA */}
        <section className="section cta-section" id="cta">
          <motion.div className="cta-inner" {...fadeUp}>
            <h2 className="section-title">Ready to scale without the bottleneck?</h2>
            <p className="section-subtitle" style={{ marginBottom: '2rem' }}>
              Start with our free Business Owner Dependency Test. We'll send your results and a short follow-up—no obligation.
            </p>
            <button type="button" className="btn btn-primary cta-btn" onClick={() => setLeadFormOpen(true)}>
              Get your free dependency test
              <ArrowRight size={20} />
            </button>
          </motion.div>
        </section>

        <footer className="footer">
          <div className="section">
            <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
              © {new Date().getFullYear()} ScaleCore. Business Systems & Revenue Scaling.
            </p>
          </div>
        </footer>
      </main>
    </>
  );
}
