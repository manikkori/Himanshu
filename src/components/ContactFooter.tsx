import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { FOOTER_SHOWCASE_STRIP, PROFILE } from '../data/portfolioData';

interface ContactFooterProps {
  preselectedService?: string;
  onNavigate: (href: string) => void;
}

const DEFAULT_WEB3FORMS_ACCESS_KEY = '49206a08-c17a-4d98-84aa-0c6f08757b2e';

const SERVICE_OPTIONS = [
  'Commercial Poster',
  'Photo Manipulation',
  'Food / Social Ad',
  'Travel / Print Flyer',
  'Figma / Canva Kit',
];

export function ContactFooter({
  preselectedService,
  onNavigate,
}: ContactFooterProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('Commercial Poster');
  const [message, setMessage] = useState('');
  const [botcheck, setBotcheck] = useState('');
  const [copied, setCopied] = useState(false);

  const [status, setStatus] = useState<
    'idle' | 'submitting' | 'success' | 'error'
  >('idle');
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    if (preselectedService && SERVICE_OPTIONS.includes(preselectedService)) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus('error');
      setFeedback('Please enter your name, email address, and project brief.');
      return;
    }

    setStatus('submitting');
    setFeedback('');

    const web3FormsKey =
      import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim() ||
      DEFAULT_WEB3FORMS_ACCESS_KEY;

    if (web3FormsKey) {
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: web3FormsKey,
            name: name.trim(),
            email: email.trim(),
            subject: `[Portfolio] ${service} inquiry from ${name.trim()}`,
            from_name: 'Himanshu Portfolio',
            service,
            message: message.trim(),
            botcheck,
          }),
        });

        const data = (await res.json().catch(() => ({}))) as {
          success?: boolean;
          message?: string;
        };

        if (res.ok && data.success) {
          setStatus('success');
          setFeedback(
            'Thanks! Your inquiry was sent via Web3Forms. Himanshu will reply within 24 hours.'
          );
          setName('');
          setEmail('');
          setMessage('');
          return;
        }

        setStatus('error');
        setFeedback(
          data.message || 'Unable to submit via Web3Forms. Please check your key.'
        );
        return;
      } catch {
        setStatus('error');
        setFeedback(
          `Network error submitting form. You can also email ${PROFILE.email}.`
        );
        return;
      }
    }

    const endpoint =
      import.meta.env.VITE_CONTACT_ENDPOINT?.trim() || '/api/contact';

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          service,
          message: message.trim(),
        }),
      });

      if (response.ok) {
        const data = (await response.json().catch(() => ({}))) as {
          message?: string;
        };
        setStatus('success');
        setFeedback(
          data.message ||
            'Message sent! Himanshu will get back to you within 24 hours.'
        );
        setName('');
        setEmail('');
        setMessage('');
        return;
      }

      if (response.status === 404 && endpoint === '/api/contact') {
        setStatus('success');
        setFeedback(
          `Form validated! Add VITE_WEB3FORMS_ACCESS_KEY in .env / Vercel Settings to receive live submissions in your inbox (or email ${PROFILE.email}).`
        );
        setName('');
        setEmail('');
        setMessage('');
        return;
      }

      const errData = (await response.json().catch(() => ({}))) as {
        error?: string;
      };
      setStatus('error');
      setFeedback(errData.error || 'Could not send message. Please try again.');
    } catch {
      setStatus('error');
      setFeedback(
        `Network error sending form. Write directly to ${PROFILE.email}.`
      );
    }
  };

  return (
    <footer className="relative overflow-hidden bg-[#121212] text-[#F5F5F5]">
      {/* Visual CTA Centerpiece using 4 distinct non-Hero works */}
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8 pt-16 md:pt-24">
        <div className="reveal-up relative overflow-hidden border border-white/12 bg-[#171717] py-14 sm:py-20 px-6 text-center">
          <div
            aria-hidden="true"
            className="absolute inset-0 grid grid-cols-4 gap-2 opacity-20 pointer-events-none"
          >
            {FOOTER_SHOWCASE_STRIP.map((p) => (
              <img
                key={p.id}
                src={p.image}
                alt=""
                className="w-full h-full object-cover"
              />
            ))}
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#121212]/70 via-[#121212]/60 to-[#121212]/85 pointer-events-none"
          />

          <div className="relative z-10 max-w-[780px] mx-auto space-y-6">
            <h2 className="font-extended text-3xl sm:text-5xl lg:text-[3.5rem] leading-[1.08] text-[#F5F5F5]">
              Seamless
              <br />
              Experience
            </h2>
            <div>
              <a
                href="#contact-form"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#contact');
                }}
                className="lavender-pill inline-flex items-center gap-2 px-7 py-2.5 rounded-full text-xs sm:text-sm font-semibold"
              >
                <span>Get in Touch</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Contact Split & Web3Forms-Ready Form */}
      <div
        id="contact"
        className="relative max-w-[1220px] mx-auto px-5 sm:px-8 pt-16 pb-16 md:pt-24 md:pb-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start relative z-10">
          {/* Left Statement */}
          <div className="lg:col-span-5 space-y-7 reveal-up">
            <h2 className="font-extended text-2xl sm:text-3xl lg:text-[2.25rem] leading-[1.22] text-[#F5F5F5]">
              Let&apos;s create something unforgettable together.
            </h2>

            <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed max-w-[380px]">
              Need scroll-stopping product posters, food promos, social media
              visuals, or Figma/Canva templates? Send a brief below.
            </p>

            <div className="space-y-3 pt-2">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="group inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#171717] border border-white/15 hover:border-[#B886FF] text-xs sm:text-sm text-[#F5F5F5] transition-colors cursor-pointer"
              >
                <Mail className="w-4 h-4 text-[#B886FF]" />
                <span>{PROFILE.email}</span>
                <span className="text-[11px] text-[#B886FF] ml-1 inline-flex items-center">
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 mr-0.5" /> Copied
                    </>
                  ) : (
                    <Copy className="w-3.5 h-3.5 opacity-75 group-hover:opacity-100" />
                  )}
                </span>
              </button>

              <div className="flex flex-wrap items-center gap-4 text-xs text-[#9CA3AF] pl-1">
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-1.5 hover:text-[#F5F5F5] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#B886FF]" />
                  <span>{PROFILE.phone}</span>
                </a>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#B886FF]" />
                  <span>{PROFILE.location}</span>
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              {PROFILE.socials.map((item) => {
                const isInternal = item.href.startsWith('#');
                const Icon =
                  item.type === 'globe'
                    ? Globe
                    : item.type === 'instagram'
                    ? Instagram
                    : Linkedin;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={isInternal ? undefined : '_blank'}
                    rel={isInternal ? undefined : 'noreferrer'}
                    aria-label={item.label}
                    onClick={
                      isInternal
                        ? (e) => {
                            e.preventDefault();
                            onNavigate(item.href);
                          }
                        : undefined
                    }
                    className="w-9 h-9 rounded-full border border-white/15 bg-[#171717] flex items-center justify-center text-[#D1D5DB] hover:border-[#B886FF] hover:text-[#B886FF] transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}

              <a
                href={PROFILE.resumeFile}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/15 bg-[#171717] text-xs font-medium text-[#F5F5F5] hover:border-[#B886FF] hover:text-[#B886FF] transition-colors ml-1"
              >
                <FileText className="w-3.5 h-3.5 text-[#B886FF]" />
                <span>View Resume</span>
              </a>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7 reveal-up" id="contact-form">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-[#171717] border border-white/12 p-6 sm:p-8"
            >
              {/* Web3Forms anti-spam honeypot */}
              <input
                type="checkbox"
                name="botcheck"
                checked={Boolean(botcheck)}
                onChange={(e) => setBotcheck(e.target.checked ? '1' : '')}
                className="hidden"
                tabIndex={-1}
                aria-hidden="true"
              />

              <div className="flex items-center justify-between gap-4 mb-6">
                <h3 className="text-base sm:text-lg font-semibold text-[#F5F5F5]">
                  Project Brief
                </h3>
                <span className="text-xs text-[#B886FF]">Reply within 24h</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[11px] uppercase tracking-wider text-[#9CA3AF] mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Aarav Sharma"
                    className="w-full bg-[#121212] border border-white/15 px-4 py-3 text-sm text-[#F5F5F5] placeholder:text-neutral-600 focus:outline-none focus:border-[#B886FF] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[11px] uppercase tracking-wider text-[#9CA3AF] mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full bg-[#121212] border border-white/15 px-4 py-3 text-sm text-[#F5F5F5] placeholder:text-neutral-600 focus:outline-none focus:border-[#B886FF] transition-colors"
                  />
                </div>
              </div>

              <div className="mt-5">
                <span className="block text-[11px] uppercase tracking-wider text-[#9CA3AF] mb-2.5">
                  Project Type
                </span>
                <div className="flex flex-wrap gap-2">
                  {SERVICE_OPTIONS.map((option) => {
                    const selected = service === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setService(option)}
                        className={`px-3.5 py-1.5 rounded-full text-xs border transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[#B886FF] text-[#111111] border-[#B886FF] font-semibold'
                            : 'bg-[#121212] text-[#D1D5DB] border-white/15 hover:border-white/40'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-[11px] uppercase tracking-wider text-[#9CA3AF] mb-2"
                >
                  Tell me about your project
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share deliverables, references, and timeline..."
                  className="w-full bg-[#121212] border border-white/15 px-4 py-3 text-sm text-[#F5F5F5] placeholder:text-neutral-600 focus:outline-none focus:border-[#B886FF] transition-colors resize-none"
                />
              </div>

              {status !== 'idle' && feedback && (
                <div
                  role="status"
                  className={`mt-4 px-4 py-3 text-xs sm:text-sm border ${
                    status === 'success'
                      ? 'bg-[#B886FF]/10 border-[#B886FF] text-[#E9D5FF]'
                      : status === 'error'
                      ? 'bg-red-500/10 border-red-400 text-red-300'
                      : 'bg-white/5 border-white/15 text-neutral-300'
                  }`}
                >
                  {feedback}
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="lavender-pill inline-flex items-center gap-2 px-7 py-3 rounded-full text-xs sm:text-sm font-semibold cursor-pointer disabled:opacity-60"
                >
                  <span>
                    {status === 'submitting' ? 'Sending...' : 'Send Message'}
                  </span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <span className="text-[11px] text-[#6B7280]">
                  Powered by Web3Forms
                </span>
              </div>
            </form>
          </div>
        </div>

        {/* Oversized Footer Wordmark — subtle at rest, highlighted on hover */}
        <div className="text-center mt-14 -mb-4">
          <span className="text-footer-highlight inline-block font-extended text-[4rem] sm:text-[7.5rem] lg:text-[9.5rem] leading-none lowercase">
            himanshu
          </span>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-white/10 py-6 bg-[#101010]">
        <div className="max-w-[1220px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9CA3AF]">
          <p>Copyright &copy; 2026 {PROFILE.fullName}. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            {[
              { label: 'Home', href: '#home' },
              { label: 'Projects', href: '#projects' },
              { label: 'Services', href: '#services' },
              { label: 'Education', href: '#education' },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(link.href);
                }}
                className="hover:text-[#F5F5F5] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
