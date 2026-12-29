import { Mail, ExternalLink } from 'lucide-react';

export default function Footer({ profile }) {
  const currentYear = new Date().getFullYear();
  const emailLink = profile.links.find((l) => l.id === 'email');
  const orcidLink = profile.links.find((l) => l.id === 'orcid');

  return (
    <footer className="border-t border-slate-200/80 bg-white/60 mt-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-slate-500">
          <div>
            <p className="font-serif text-slate-700 font-medium">{profile.name}</p>
            <p className="mt-0.5 text-xs text-slate-500">
              CUGDL (Universidad de Guadalajara) · Universidad Panamericana
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs">
            {emailLink && (
              <a
                href={emailLink.href}
                className="inline-flex items-center gap-1.5 text-slate-600 hover:text-[#1B365D] transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>{emailLink.value}</span>
              </a>
            )}
            {orcidLink && (
              <a
                href={orcidLink.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-slate-600 hover:text-[#1B365D] transition-colors"
              >
                <span>ORCID</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
            <span className="text-slate-400">© {currentYear}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
