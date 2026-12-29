import { useState } from 'react';
import { Copy, Check, Building2, GraduationCap } from 'lucide-react';

export default function BiographySection({ profile }) {
  const [copied, setCopied] = useState(false);
  const { biography } = profile;

  const handleCopy = async () => {
    const fullText = biography.paragraphs.join('\n\n');
    try {
      await navigator.clipboard.writeText(fullText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-10">
      <header className="border-b border-slate-200/80 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1B365D] mb-2">
            Perfil institucional
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-medium text-slate-900">
            Biografía
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            {biography.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 bg-white text-sm font-medium text-slate-700 hover:border-[#1B365D]/40 hover:text-[#1B365D] transition-colors shadow-2xs cursor-pointer self-start sm:self-auto"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-emerald-600" />
              <span className="text-emerald-700">Semblanza copiada</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 text-[#1B365D]" />
              <span>Copiar semblanza</span>
            </>
          )}
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Formal Third-Person Bio */}
        <section className="lg:col-span-8 bg-white border border-slate-200/90 rounded-xl p-6 sm:p-8 shadow-2xs">
          <h2 className="font-serif text-xl font-medium text-slate-900 mb-4">
            {biography.title}
          </h2>
          <div className="space-y-4 text-slate-700 leading-relaxed text-[15px] sm:text-base">
            {biography.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </section>

        {/* Institutional Summary */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-slate-200/90 rounded-xl p-5 shadow-2xs">
            <h3 className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1B365D] mb-4">
              <Building2 className="w-4 h-4" />
              <span>Adscripciones actuales</span>
            </h3>
            <ul className="space-y-4">
              {biography.affiliations.map((aff) => (
                <li key={aff.institution} className="text-sm">
                  <p className="font-medium text-slate-900">{aff.role}</p>
                  <p className="text-slate-600 mt-0.5">{aff.department}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{aff.institution}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-slate-200/90 rounded-xl p-5 shadow-2xs">
            <h3 className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1B365D] mb-4">
              <GraduationCap className="w-4 h-4" />
              <span>Formación académica</span>
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-700">
              {biography.education.map((deg) => (
                <li key={deg} className="leading-snug">
                  {deg}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
