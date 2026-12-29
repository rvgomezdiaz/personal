import {
  Mail,
  ExternalLink,
  Github,
  GraduationCap,
  FileText,
  Award,
  BookOpen,
  ArrowRight,
} from 'lucide-react';

const LINK_ICONS = {
  email: Mail,
  orcid: ExternalLink,
  github: Github,
  scholar: GraduationCap,
  cv: FileText,
};

export default function HomeSection({ profile, onNavigate }) {
  return (
    <div className="space-y-16">
      {/* Hero */}
      <section className="pt-4 sm:pt-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1B365D] mb-3">
            Economía · Investigación y Docencia
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium tracking-tight text-slate-900 leading-[1.15]">
            {profile.name}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            {profile.subtitle}
          </p>

          {/* Direct Links */}
          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            {profile.links.map((link) => {
              const Icon = LINK_ICONS[link.id] || ExternalLink;
              const isEmail = link.id === 'email';

              if (link.isPlaceholder) {
                return (
                  <span
                    key={link.id}
                    title={`Configura ${link.value} en src/data/profile.json`}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md border border-dashed border-slate-300 bg-white/70 text-xs sm:text-sm text-slate-500 select-all"
                  >
                    <Icon className="w-4 h-4 text-slate-400" />
                    <span className="font-medium text-slate-700">{link.label}:</span>
                    <code className="text-xs text-slate-500">{link.value}</code>
                  </span>
                );
              }

              return (
                <a
                  key={link.id}
                  href={link.href}
                  target={isEmail ? undefined : '_blank'}
                  rel={isEmail ? undefined : 'noopener noreferrer'}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md border border-slate-200 bg-white text-xs sm:text-sm font-medium text-slate-700 hover:border-[#1B365D]/40 hover:text-[#1B365D] hover:bg-[#1B365D]/[0.03] transition-colors shadow-2xs"
                >
                  <Icon className="w-4 h-4 text-[#1B365D]" />
                  <span>{isEmail ? link.value : link.label}</span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Brief First-Person Presentation */}
      <section className="border-t border-slate-200/80 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-serif text-xl sm:text-2xl font-medium text-slate-900">
              Presentación
            </h2>
            <div className="space-y-4 text-slate-700 leading-relaxed text-[15px] sm:text-base">
              {profile.intro.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Research Lines */}
          <div className="lg:col-span-5">
            <h2 className="font-serif text-xl sm:text-2xl font-medium text-slate-900 mb-4">
              Líneas de investigación
            </h2>
            <div className="flex flex-wrap gap-2">
              {profile.researchLines.map((line) => (
                <span
                  key={line}
                  className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-white border border-slate-200 text-slate-700 shadow-2xs"
                >
                  {line}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured / Recent */}
      <section className="border-t border-slate-200/80 pt-10">
        <div className="flex items-baseline justify-between mb-6">
          <h2 className="font-serif text-2xl font-medium text-slate-900">
            Destacado / Reciente
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {profile.featured.map((item) => {
            const isAward = item.id === 'featured-paper';
            return (
              <article
                key={item.id}
                className="flex flex-col justify-between bg-white border border-slate-200/90 rounded-xl p-6 shadow-2xs hover:border-[#1B365D]/35 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#1B365D]">
                      {item.eyebrow}
                    </span>
                    {item.year && (
                      <span className="text-xs font-medium text-slate-500 tabular-nums">
                        {item.year}
                      </span>
                    )}
                  </div>

                  <h3 className="font-serif text-lg sm:text-xl font-medium text-slate-900 leading-snug">
                    {item.title}
                  </h3>

                  {item.badge && (
                    <div
                      className={`mt-3 inline-flex items-start gap-2 px-3 py-1.5 rounded-md text-xs font-medium leading-snug ${
                        isAward
                          ? 'bg-amber-50 text-amber-900 border border-amber-200/80'
                          : 'bg-slate-100 text-slate-700 border border-slate-200/80'
                      }`}
                    >
                      {isAward ? (
                        <Award className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" />
                      ) : (
                        <BookOpen className="w-3.5 h-3.5 text-[#1B365D] shrink-0 mt-0.5" />
                      )}
                      <span>{item.badge}</span>
                    </div>
                  )}

                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => onNavigate(item.targetSection)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1B365D] hover:text-[#2B4C7E] transition-colors cursor-pointer group"
                  >
                    <span>{item.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
