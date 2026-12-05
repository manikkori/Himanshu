import { useEffect, useState } from 'react';
import { Check, Copy, Mail, MapPin, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { FigmaBadge } from './ui/FigmaBadge';
import { OffsetButton } from './ui/OffsetButton';
import { ThreeHeroAccent } from './ThreeHeroAccent';

interface ContactFooterProps {
  preselectedService?: string;
  onNavigate: (href: string) => void;
}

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
      setFeedback('Please complete your name, email address, and project message.');
      return;
    }

    setStatus('submitting');
    setFeedback('');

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
            'Thanks! Your inquiry has been sent. Himanshu will reply within 24 hours.'
        );
        setName('');
        setEmail('');
        setMessage('');
        return;
      }

      // On local static `vite` dev/preview without Vercel serverless runtime, `/api/contact` returns 404.
      if (response.status === 404 && endpoint === '/api/contact') {
        setStatus('success');
        setFeedback(
          `Message validated! In local static preview /api/contact is inactive, whereas on Vercel it invokes api/contact.ts. Email directly: ${PROFILE.email}`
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
        `Network error sending form. You can also write directly to ${PROFILE.email}.`
      );
    }
  };

  return (
    <footer id="contact" className="bg-white">
      {/* Dark High-Contrast CTA + Contact Form Banner matching reference */}
      <div className="relative overflow-hidden bg-[#0A0A0A] text-white py-16 md:py-24">
        <ThreeHeroAccent variant="dark" className="opacity-65" />

        <div className="relative z-10 max-w-[1220px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column — Headline + Figma Handle Badge + Hanging Green Pill */}
          <div className="lg:col-span-5 space-y-7 reveal-up">
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.08]">
              Have an
              <br />
              Exciting Idea?
            </h2>

            <p className="text-sm sm:text-[15px] text-neutral-400 leading-relaxed max-w-[400px]">
              Let&apos;s collaborate on distinctive brand identities, tactile
              packaging, or bold editorial visuals tailored for your audience.
            </p>

            {/* Signature Figma-boxed Contact Handle + Connected Green Tag */}
            <div className="pt-2 flex flex-col items-start">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="group cursor-pointer text-left"
                aria-label="Copy Himanshu's email address"
              >
                <FigmaBadge variant="dark" className="pr-3">
                  <Mail className="w-3.5 h-3.5 text-[#00E08A]" />
                  <span>{PROFILE.handleBadge}</span>
                  <span className="ml-1 inline-flex items-center text-[11px] text-[#00E08A]">
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 mr-0.5" /> Copied
                      </>
                    ) : (
                      <Copy className="w-3.5 h-3.5 opacity-75 group-hover:opacity-100" />
                    )}
                  </span>
                </FigmaBadge>
              </button>

              {/* Thin green L-connector matching reference bottom-right */}
              <div className="relative ml-8 flex items-start">
                <span
                  aria-hidden="true"
                  className="block w-10 h-5 border-l border-b border-[#00E08A]"
                />
                <span className="mt-2 -ml-1 inline-flex items-center px-3 py-1 rounded-full bg-[#00E08A] text-[#0A0A0A] text-[11px] font-bold tracking-tight">
                  {PROFILE.availabilityBadge}
                </span>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-2 text-xs sm:text-sm text-neutral-400">
              <MapPin className="w-4 h-4 text-[#00E08A]" />
              <span>{PROFILE.location} • Available Worldwide</span>
            </div>
          </div>

          {/* Right Column — Validated Contact Form */}
          <div className="lg:col-span-7 reveal-up">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-[#121212] border border-white/15 rounded-2xl p-6 sm:p-8 shadow-[6px_6px_0_#00E08A]"
            >
              <div className="flex items-center justify-between gap-4 mb-6">
                <h3 className="text-lg sm:text-xl font-bold text-white">
                  Send a Project Brief
                </h3>
                <span className="text-xs font-medium text-[#00E08A]">
                  Reply &lt; 24h
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-2"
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
                    className="w-full bg-[#0A0A0A] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#00E08A] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-2"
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
                    className="w-full bg-[#0A0A0A] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#00E08A] transition-colors"
                  />
                </div>
              </div>

              {/* Project Service Chips */}
              <div className="mt-5">
                <span className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-2.5">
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
                        className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[#00E08A] text-[#0A0A0A] border-[#00E08A] font-semibold'
                            : 'bg-[#0A0A0A] text-neutral-300 border-white/15 hover:border-white/40'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Message */}
              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-2"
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
                  placeholder="Timeline, deliverables, and goals..."
                  className="w-full bg-[#0A0A0A] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#00E08A] transition-colors resize-none"
                />
              </div>

              {/* Feedback Banner */}
              {status !== 'idle' && feedback && (
                <div
                  role="status"
                  className={`mt-4 px-4 py-3 text-xs sm:text-sm border ${
                    status === 'success'
                      ? 'bg-[#00E08A]/10 border-[#00E08A] text-[#00E08A]'
                      : status === 'error'
                      ? 'bg-red-500/10 border-red-400 text-red-300'
                      : 'bg-white/5 border-white/15 text-neutral-300'
                  }`}
                >
                  {feedback}
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <OffsetButton
                  type="submit"
                  variant="mint"
                  disabled={status === 'submitting'}
                  showArrow={false}
                >
                  <span className="inline-flex items-center gap-2">
                    <Send className="w-4 h-4" />
                    <span>
                      {status === 'submitting' ? 'Sending...' : 'Send Message'}
                    </span>
                  </span>
                </OffsetButton>

                <span className="text-[11px] text-neutral-500">
                  Powered by Vercel Serverless Functions
                </span>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Crisp White Bottom Copyright Bar matching reference */}
      <div className="bg-white border-t border-black/10 py-6">
        <div className="max-w-[1220px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6B7280]">
          <p>Copyright &copy; 2026 {PROFILE.fullName}. All Rights Reserved.</p>
          <div className="flex items-center gap-5">
            {[
              { label: 'Home', href: '#home' },
              { label: 'Education', href: '#education' },
              { label: 'Services', href: '#services' },
              { label: 'Projects', href: '#projects' },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(link.href);
                }}
                className="hover:text-[#0A0A0A] transition-colors"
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
