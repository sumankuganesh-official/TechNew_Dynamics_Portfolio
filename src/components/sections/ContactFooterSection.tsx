import { ExternalLink, Mail } from 'lucide-react';
import { InstagramIcon, LinkedInIcon } from '@/components/common/SocialIcons';
import { COMPANY_CONFIG } from '@/data/company';
import { NAV_ITEMS } from '@/components/navigation/Navbar';
import { CompanyLogo } from '@/components/common/CompanyLogo';
import { RevealSection } from '@/components/animations/RevealSection';

export function ContactFooterSection() {
  const { contact } = COMPANY_CONFIG;
  const currentYear = new Date().getFullYear();

  const hasAnyContact =
    Boolean(contact.email) ||
    Boolean(contact.linkedinUrl) ||
    Boolean(contact.instagramUrl) ||
    contact.otherLinks.length > 0;

  return (
    <footer
      id="contact"
      className="relative border-t border-slate-900/90 bg-[#04060c] pt-24 pb-12 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <RevealSection>
          <div className="rounded-3xl glass-panel border border-slate-800/80 p-8 sm:p-12 lg:p-14">
            <div className="max-w-3xl">
              <p className="font-mono-tech text-xs uppercase tracking-[0.26em] text-cyan-400">
                09 // Contact Technew Dynamics
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold text-white tracking-tight">
                {contact.title}
              </h2>
              <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
                {contact.description}
              </p>
            </div>

            {hasAnyContact ? (
              <div className="mt-8 flex flex-wrap gap-4">
                {contact.email && (
                  <a
                    href={`mailto:${contact.email}`}
                    className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-6 py-3 text-sm font-semibold text-white hover:brightness-110 transition-all"
                  >
                    <Mail className="h-4 w-4" />
                    <span>{contact.email}</span>
                  </a>
                )}

                {contact.linkedinUrl && (
                  <a
                    href={contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-3 text-sm font-medium text-slate-200 hover:border-cyan-400/50 hover:text-white transition-colors"
                  >
                    <LinkedInIcon className="h-4 w-4 text-cyan-400" />
                    <span>LinkedIn</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}

                {contact.instagramUrl && (
                  <a
                    href={contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-3 text-sm font-medium text-slate-200 hover:border-violet-400/50 hover:text-white transition-colors"
                  >
                    <InstagramIcon className="h-4 w-4 text-violet-400" />
                    <span>Instagram</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}

                {contact.otherLinks.map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-3 text-sm font-medium text-slate-200 hover:border-slate-500 transition-colors"
                  >
                    <span>{link.label}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            ) : (
              <div className="mt-8 inline-flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-950/70 px-5 py-3.5 text-xs sm:text-sm text-slate-400">
                <span className="h-2 w-2 rounded-full bg-cyan-400/80" />
                <span>
                  Official company contact channels and social links will be
                  published here soon.
                </span>
              </div>
            )}
          </div>
        </RevealSection>

        {/* Footer Bottom */}
        <div className="mt-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 border-t border-slate-900 pt-10">
          <div>
            <CompanyLogo size="sm" />
            <p className="mt-3 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-slate-400">
              {COMPANY_CONFIG.tagline}
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-xs font-medium text-slate-400 hover:text-white transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-slate-900/70 pt-6 text-xs text-slate-500">
          <p>
            &copy; {currentYear} {COMPANY_CONFIG.name}. All rights reserved.
          </p>
          <p className="font-mono-tech text-[11px] uppercase tracking-wider text-slate-500">
            Medical Hardware • Agentic AI &amp; AGI • Software Engineering
          </p>
        </div>
      </div>
    </footer>
  );
}
