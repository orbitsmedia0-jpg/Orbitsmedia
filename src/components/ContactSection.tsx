import { useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, Mail, MessageCircle, X } from 'lucide-react';
import { CONTACT_INFO, CREATORS, FOUNDERS } from '../data/orbitsData';

interface ContactSectionProps {
  shortlist: string[];
  onRemoveFromShortlist: (creatorId: string) => void;
}

export function ContactSection({ shortlist, onRemoveFromShortlist }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [brand, setBrand] = useState('');
  const [contact, setContact] = useState('');
  const [goal, setGoal] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [submittedVia, setSubmittedVia] = useState<'whatsapp' | 'email' | null>(null);

  const shortlistedCreators = CREATORS.filter((c) => shortlist.includes(c.id));

  const buildBriefText = () => {
    const lines = [
      'Hi Orbitsmedia team,',
      '',
      `Name: ${name.trim()}`,
      `Brand: ${brand.trim()}`,
      `Reply contact: ${contact.trim()}`,
      '',
      'Campaign goal:',
      goal.trim(),
    ];
    if (shortlistedCreators.length > 0) {
      lines.push('');
      lines.push(
        `Shortlisted creators (${shortlistedCreators.length}): ${shortlistedCreators
          .map((c) => `${c.name} (${c.handle})`)
          .join(', ')}`
      );
    }
    return lines.join('\n');
  };

  const validate = () => {
    if (!name.trim() || !brand.trim() || !contact.trim() || !goal.trim()) {
      setError('Please fill in your name, brand, contact details, and campaign goal.');
      return false;
    }
    setError(null);
    return true;
  };

  const handleSendWhatsApp = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const url = `https://wa.me/${CONTACT_INFO.whatsappPrimary.raw}?text=${encodeURIComponent(
      buildBriefText()
    )}`;
    setSubmittedVia('whatsapp');
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.click();
  };

  const handleSendEmail = () => {
    if (!validate()) return;
    const subject = `Campaign Inquiry — ${brand.trim()}`;
    const mailtoUrl = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(buildBriefText())}`;
    setSubmittedVia('email');
    window.location.href = mailtoUrl;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section id="contact" className="bg-[#141747] py-20 text-white sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Headline & direct contact channels */}
          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.65rem]">
              Contact us
            </h2>
            <p className="mt-4 max-w-lg text-lg leading-relaxed text-[#D8DCF4]">
              Tell us about your brand and what you want your campaign to achieve.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2">
              <div>
                <h3 className="text-sm font-semibold text-white">Email</h3>
                <div className="mt-2 flex items-center gap-2">
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="text-base font-medium text-[#E9BE4A] underline underline-offset-4 hover:text-[#F5D97E] transition-colors break-all"
                  >
                    {CONTACT_INFO.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-white/75 hover:bg-white/10 hover:text-white transition-colors"
                  >
                    {copiedEmail ? (
                      <Check className="h-4 w-4 text-[#E9BE4A]" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-white">WhatsApp</h3>
                <div className="mt-2 flex flex-col gap-1.5">
                  <a
                    href={CONTACT_INFO.whatsappPrimary.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-fit text-base font-medium text-[#E9BE4A] underline underline-offset-4 hover:text-[#F5D97E] transition-colors tabular-nums"
                  >
                    {CONTACT_INFO.whatsappPrimary.display}
                  </a>
                  <a
                    href={CONTACT_INFO.whatsappSecondary.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-fit text-base font-medium text-[#E9BE4A] underline underline-offset-4 hover:text-[#F5D97E] transition-colors tabular-nums"
                  >
                    {CONTACT_INFO.whatsappSecondary.display}
                  </a>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-white">Instagram</h3>
                <a
                  href={CONTACT_INFO.instagram.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 text-base font-medium text-[#E9BE4A] underline underline-offset-4 hover:text-[#F5D97E] transition-colors"
                >
                  {CONTACT_INFO.instagram.display}
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-white">Website</h3>
                <a
                  href={CONTACT_INFO.website.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 text-base font-medium text-[#E9BE4A] underline underline-offset-4 hover:text-[#F5D97E] transition-colors"
                >
                  {CONTACT_INFO.website.display}
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right column: Campaign brief builder */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleSendWhatsApp}
              noValidate
              className="rounded-2xl bg-[#1B1F5B] p-6 ring-1 ring-white/10 sm:p-8"
            >
              <h3 className="font-display text-xl font-bold text-white">
                Send a campaign brief
              </h3>
              <p className="mt-1.5 text-sm text-[#CFD4F0]">
                Prepare your brief and open it directly in WhatsApp or your email app.
              </p>

              {shortlistedCreators.length > 0 && (
                <div className="mt-5 rounded-xl bg-[#141747]/70 p-4 ring-1 ring-white/10">
                  <p className="text-xs font-semibold text-[#E9BE4A] tabular-nums">
                    Attached creators ({shortlistedCreators.length})
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {shortlistedCreators.map((creator) => (
                      <button
                        key={creator.id}
                        type="button"
                        onClick={() => onRemoveFromShortlist(creator.id)}
                        aria-label={`Remove ${creator.name} from shortlist`}
                        className="inline-flex items-center gap-1.5 rounded-md bg-white/10 px-2.5 py-1 text-xs font-medium text-white hover:bg-white/20 transition-colors"
                      >
                        <span>{creator.name}</span>
                        <X className="h-3 w-3" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="brief-name" className="block text-xs font-semibold text-[#E2E6FA]">
                    Your name
                  </label>
                  <input
                    id="brief-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ananya Sharma"
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-white/15 bg-[#141747] px-3.5 text-sm text-white placeholder:text-white/40 focus:border-[#E9BE4A] focus:outline-none focus:ring-2 focus:ring-[#E9BE4A]/20"
                  />
                </div>

                <div>
                  <label htmlFor="brief-brand" className="block text-xs font-semibold text-[#E2E6FA]">
                    Brand or company
                  </label>
                  <input
                    id="brief-brand"
                    type="text"
                    required
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    placeholder="Acme EdTech"
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-white/15 bg-[#141747] px-3.5 text-sm text-white placeholder:text-white/40 focus:border-[#E9BE4A] focus:outline-none focus:ring-2 focus:ring-[#E9BE4A]/20"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="brief-contact" className="block text-xs font-semibold text-[#E2E6FA]">
                  Email or WhatsApp number
                </label>
                <input
                  id="brief-contact"
                  type="text"
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="you@brand.com or +91 98765 43210"
                  className="mt-1.5 min-h-[44px] w-full rounded-lg border border-white/15 bg-[#141747] px-3.5 text-sm text-white placeholder:text-white/40 focus:border-[#E9BE4A] focus:outline-none focus:ring-2 focus:ring-[#E9BE4A]/20"
                />
              </div>

              <div className="mt-4">
                <label htmlFor="brief-goal" className="block text-xs font-semibold text-[#E2E6FA]">
                  Campaign goal, budget & timeline
                </label>
                <textarea
                  id="brief-goal"
                  rows={3}
                  required
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  placeholder="Share your product, target audience, deliverables, and tentative launch window."
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#141747] px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#E9BE4A] focus:outline-none focus:ring-2 focus:ring-[#E9BE4A]/20"
                />
              </div>

              {error && (
                <p role="alert" className="mt-3 text-sm font-medium text-[#FCD34D]">
                  {error}
                </p>
              )}

              {submittedVia && !error && (
                <p className="mt-3 text-sm font-medium text-[#E9BE4A]">
                  {submittedVia === 'whatsapp'
                    ? 'Your brief is ready in WhatsApp. You can also send it via email below.'
                    : 'Your email client has been opened with your campaign brief.'}
                </p>
              )}

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  type="submit"
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#E9BE4A] px-5 py-2.5 text-sm font-semibold text-[#141747] whitespace-nowrap hover:bg-[#F5D97E] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9BE4A]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Send via WhatsApp
                </button>
                <button
                  type="button"
                  onClick={handleSendEmail}
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-lg border border-white/25 bg-transparent px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap hover:bg-white/10 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Send via Email
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Founders */}
        <div className="mt-16 border-t border-white/12 pt-14">
          <h3 className="font-display text-lg font-bold text-white">The founders</h3>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {FOUNDERS.map((founder) => (
              <article
                key={founder.name}
                className="flex flex-col items-start gap-5 rounded-2xl bg-white p-6 text-[#141747] sm:flex-row sm:items-center sm:p-7"
              >
                <img
                  src={founder.image}
                  alt={founder.name}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-28 w-24 shrink-0 rounded-xl object-cover object-top bg-[#EAEEFC] sm:h-32 sm:w-28"
                />
                <div>
                  <h4 className="font-display text-xl font-bold tracking-tight text-[#141747]">
                    {founder.name}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#4D5178] sm:text-base">
                    {founder.role}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
