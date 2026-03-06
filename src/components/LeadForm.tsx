import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const INDUSTRIES = ['Professional Services', 'Retail', 'Healthcare', 'Manufacturing', 'Technology', 'Construction', 'Other'];

const EMPLOYEE_OPTIONS = ['1-10', '11-50', '51-200', '201-500', '500+'];

const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID as string | undefined;
const FORM_ENDPOINT = FORMSPREE_ID ? `https://formspree.io/f/${FORMSPREE_ID}` : null;

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export function LeadForm({ isOpen, onClose }: Props) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    industry: '',
    employees: '',
    email: '',
    phone: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!FORM_ENDPOINT) return;
    setStatus('sending');
    const body = new URLSearchParams({
      ...formData,
      _subject: 'Free Business Owner Dependency Test - New Lead',
    } as Record<string, string>).toString();
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
      });
      if (res.ok) {
        setStatus('success');
        setFormData({ name: '', company: '', industry: '', employees: '', email: '', phone: '' });
      } else setStatus('error');
    } catch {
      setStatus('error');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="modal-box"
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
              <div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', margin: 0, color: 'var(--text-primary)' }}>
                  Free Business Owner Dependency Test
                </h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', margin: '0.25rem 0 0' }}>
                  Get your personalized assessment and next steps.
                </p>
              </div>
              <button type="button" onClick={onClose} aria-label="Close" style={{ background: 'none', border: 'none', color: 'var(--text-muted)', padding: '0.25rem' }}>
                <X size={22} />
              </button>
            </div>

            {status === 'success' ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ textAlign: 'center', padding: '1rem 0' }}>
                <p style={{ color: 'var(--accent)', fontWeight: 600, marginBottom: '0.5rem' }}>Thank you.</p>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9375rem' }}>
                  We'll send your dependency test and follow up shortly.
                </p>
                <button type="button" className="btn btn-primary" style={{ marginTop: '1rem' }} onClick={onClose}>
                  Close
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="input-group">
                  <label htmlFor="name">Name *</label>
                  <input id="name" name="name" type="text" required placeholder="Your name" value={formData.name} onChange={handleChange} />
                </div>
                <div className="input-group">
                  <label htmlFor="company">Company Name *</label>
                  <input id="company" name="company" type="text" required placeholder="Company name" value={formData.company} onChange={handleChange} />
                </div>
                <div className="input-group">
                  <label htmlFor="industry">Industry</label>
                  <select id="industry" name="industry" value={formData.industry} onChange={handleChange}>
                    <option value="">Select industry</option>
                    {INDUSTRIES.map((i) => (
                      <option key={i} value={i}>{i}</option>
                    ))}
                  </select>
                </div>
                <div className="input-group">
                  <label htmlFor="employees">Number of Employees</label>
                  <select id="employees" name="employees" value={formData.employees} onChange={handleChange}>
                    <option value="">Select range</option>
                    {EMPLOYEE_OPTIONS.map((o) => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                </div>
                <div className="input-group">
                  <label htmlFor="email">Email *</label>
                  <input id="email" name="email" type="email" required placeholder="you@company.com" value={formData.email} onChange={handleChange} />
                </div>
                <div className="input-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input id="phone" name="phone" type="tel" placeholder="+1 (555) 000-0000" value={formData.phone} onChange={handleChange} />
                </div>
                {!FORM_ENDPOINT && (
                  <p style={{ color: 'var(--accent)', fontSize: '0.875rem', marginBottom: '1rem' }}>
                    Configure VITE_FORMSPREE_ID in .env to receive leads. See README.
                  </p>
                )}
                {status === 'error' && (
                  <p style={{ color: '#ef4444', fontSize: '0.875rem', marginBottom: '1rem' }}>
                    Something went wrong. Please try again or email us directly.
                  </p>
                )}
                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }} disabled={status === 'sending' || !FORM_ENDPOINT}>
                  {status === 'sending' ? 'Sending…' : 'Get My Free Test'}
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
