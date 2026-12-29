import { useMemo, useState } from 'react';
import { Award, FileText, ExternalLink, Code2, Presentation } from 'lucide-react';

const ACTION_CONFIG = [
  { key: 'pdf', label: 'PDF', icon: FileText },
  { key: 'doi', label: 'DOI', icon: ExternalLink },
  { key: 'code', label: 'Código/Datos', icon: Code2 },
  { key: 'presentation', label: 'Presentación', icon: Presentation },
];

export default function PublicationsSection({ data }) {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleItems = useMemo(() => {
    return data.items
      .filter((item) => item.visible !== false)
      .sort((a, b) => (b.year || 0) - (a.year || 0));
  }, [data.items]);

  const counts = useMemo(() => {
    const map = { all: visibleItems.length };
    for (const cat of data.categories) {
      if (cat.id !== 'all') {
        map[cat.id] = visibleItems.filter((item) => item.category === cat.id).length;
      }
    }
    return map;
  }, [data.categories, visibleItems]);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'all') return visibleItems;
    return visibleItems.filter((item) => item.category === selectedCategory);
  }, [visibleItems, selectedCategory]);

  const getCategoryLabel = (categoryId) => {
    return data.categories.find((c) => c.id === categoryId)?.label || categoryId;
  };

  return (
    <div className="space-y-8">
      <header className="border-b border-slate-200/80 pb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1B365D] mb-2">
          Producción académica
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-medium text-slate-900">
          Publicaciones y Ponencias
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
          Artículos publicados, capítulos de libro, documentos de trabajo y presentaciones en congresos en orden cronológico inverso.
        </p>
      </header>

      {/* Category Filter Tabs */}
      <div
        className="flex flex-wrap gap-2"
        role="tablist"
        aria-label="Filtrar por tipo de publicación"
      >
        {data.categories.map((cat) => {
          const isActive = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedCategory(cat.id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#1B365D] text-white shadow-2xs'
                  : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300'
              }`}
            >
              <span>{cat.label}</span>
              <span
                className={`text-xs px-1.5 py-0.5 rounded-full tabular-nums ${
                  isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                }`}
              >
                {counts[cat.id] ?? 0}
              </span>
            </button>
          );
        })}
      </div>

      {/* Publications List */}
      {filteredItems.length === 0 ? (
        <div className="bg-white border border-dashed border-slate-300 rounded-xl p-8 text-center">
          <p className="font-serif text-lg text-slate-700">
            Aún no hay registros visibles en esta categoría.
          </p>
          <p className="mt-1.5 text-sm text-slate-500">
            Puedes agregar o activar entradas editando{' '}
            <code className="px-1.5 py-0.5 bg-slate-100 rounded text-xs">
              src/data/publications.json
            </code>
            .
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredItems.map((item) => {
            const actionLinks = ACTION_CONFIG.filter(
              ({ key }) => item.links && item.links[key] && item.links[key].trim() !== ''
            );

            return (
              <article
                key={item.id}
                className="bg-white border border-slate-200/90 rounded-xl p-5 sm:p-6 shadow-2xs hover:border-slate-300 transition-colors"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded text-xs font-semibold bg-[#1B365D]/10 text-[#1B365D] tabular-nums">
                      {item.year}
                    </span>
                    <span className="text-xs font-medium text-slate-500">
                      {getCategoryLabel(item.category)}
                    </span>
                  </div>
                </div>

                <h2 className="font-serif text-lg sm:text-xl font-medium text-slate-900 leading-snug">
                  {item.title}
                </h2>

                {item.coauthors && (
                  <p className="mt-1.5 text-sm text-slate-600">{item.coauthors}</p>
                )}

                {item.venue && (
                  <p className="mt-1 text-sm italic text-slate-500">{item.venue}</p>
                )}

                {item.award && (
                  <div className="mt-3 inline-flex items-start gap-2 px-3 py-1.5 rounded-md bg-amber-50 border border-amber-200/80 text-xs font-medium text-amber-900">
                    <Award className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" />
                    <span>{item.award}</span>
                  </div>
                )}

                {item.abstract && (
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    {item.abstract}
                  </p>
                )}

                {actionLinks.length > 0 && (
                  <div className="mt-4 pt-3.5 border-t border-slate-100 flex flex-wrap gap-2">
                    {actionLinks.map(({ key, label, icon: Icon }) => (
                      <a
                        key={key}
                        href={item.links[key]}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-700 hover:border-[#1B365D]/40 hover:text-[#1B365D] hover:bg-white transition-colors"
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{label}</span>
                      </a>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
