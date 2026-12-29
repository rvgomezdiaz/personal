import { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  FileText,
  BookOpen,
  Database,
  Code2,
  Github,
  ExternalLink,
} from 'lucide-react';

const RESOURCE_ICONS = {
  syllabus: FileText,
  notes: BookOpen,
  datasets: Database,
  notebooks: Code2,
};

export default function CoursesSection({ data }) {
  const [expandedCourseId, setExpandedCourseId] = useState(
    data.courses[0]?.id || null
  );

  const toggleCourse = (id) => {
    setExpandedCourseId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="space-y-12">
      <header className="border-b border-slate-200/80 pb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1B365D] mb-2">
          {data.institution}
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-medium text-slate-900">
          Cursos y Materiales
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
          {data.sectionIntro}
        </p>
      </header>

      {/* Bloque 1: Docencia CUGDL */}
      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-2xl font-medium text-slate-900">
            Docencia CUGDL
          </h2>
          <span className="text-xs font-medium text-slate-500">
            Universidad de Guadalajara
          </span>
        </div>

        <div className="space-y-4">
          {data.courses.map((course) => {
            const isExpanded = expandedCourseId === course.id;
            return (
              <article
                key={course.id}
                className="bg-white border border-slate-200/90 rounded-xl shadow-2xs overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggleCourse(course.id)}
                  className="w-full text-left p-5 sm:p-6 flex items-start justify-between gap-4 hover:bg-slate-50/60 transition-colors cursor-pointer"
                  aria-expanded={isExpanded}
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-semibold text-[#1B365D] uppercase tracking-wider">
                        {course.institution}
                      </span>
                      {course.term && (
                        <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-medium">
                          {course.term}
                        </span>
                      )}
                    </div>
                    <h3 className="font-serif text-xl sm:text-2xl font-medium text-slate-900">
                      {course.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
                      {course.summary}
                    </p>
                  </div>

                  <span className="p-2 rounded-md text-slate-500 hover:text-slate-900 bg-slate-100/80 shrink-0 mt-1">
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </span>
                </button>

                {isExpanded && (
                  <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-slate-100 space-y-6">
                    {/* Syllabus */}
                    {course.syllabus && course.syllabus.length > 0 && (
                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
                          Programa del curso (Syllabus)
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {course.syllabus.map((item) => (
                            <div
                              key={item.unit}
                              className="p-3.5 rounded-lg bg-[#FAFAF8] border border-slate-200/70"
                            >
                              <p className="text-xs font-semibold text-[#1B365D]">
                                {item.unit}
                              </p>
                              <p className="mt-1 text-sm font-medium text-slate-800 leading-snug">
                                {item.topic}
                              </p>
                              {item.details && (
                                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                                  {item.details}
                                </p>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Materials & Links */}
                    {course.resources && course.resources.length > 0 && (
                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
                          Materiales, datasets y código
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {course.resources.map((res) => {
                            const Icon = RESOURCE_ICONS[res.type] || FileText;
                            if (res.isPlaceholder) {
                              return (
                                <div
                                  key={res.label}
                                  className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg border border-dashed border-slate-300 bg-slate-50/50 text-sm text-slate-600"
                                >
                                  <span className="inline-flex items-center gap-2 font-medium">
                                    <Icon className="w-4 h-4 text-slate-400" />
                                    {res.label}
                                  </span>
                                  <code className="text-xs text-slate-400">
                                    {res.url}
                                  </code>
                                </div>
                              );
                            }

                            return (
                              <a
                                key={res.label}
                                href={res.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm font-medium text-slate-700 hover:border-[#1B365D]/40 hover:text-[#1B365D] transition-colors"
                              >
                                <span className="inline-flex items-center gap-2">
                                  <Icon className="w-4 h-4 text-[#1B365D]" />
                                  {res.label}
                                </span>
                                <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                              </a>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* Bloque 2: Libro en GitHub */}
      <section className="space-y-5">
        <h2 className="font-serif text-2xl font-medium text-slate-900">
          Libro en GitHub
        </h2>

        <article className="bg-white border border-slate-200/90 rounded-xl p-6 sm:p-7 shadow-2xs">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="space-y-3 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-slate-900 text-white">
                  <Github className="w-5 h-5" />
                </span>
                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-800 border border-amber-200/80">
                  {data.book.status}
                </span>
              </div>

              <h3 className="font-serif text-xl sm:text-2xl font-medium text-slate-900">
                {data.book.title}
              </h3>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {data.book.description}
              </p>

              {data.book.topics && data.book.topics.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {data.book.topics.map((topic) => (
                    <span
                      key={topic}
                      className="px-2.5 py-1 rounded-md bg-[#FAFAF8] border border-slate-200 text-xs text-slate-600"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="shrink-0 pt-1">
              {data.book.repoUrl.startsWith('[') ? (
                <div className="inline-flex flex-col items-start sm:items-end gap-1">
                  <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-dashed border-slate-300 bg-slate-50 text-sm font-medium text-slate-600">
                    <Github className="w-4 h-4 text-slate-500" />
                    <span>{data.book.repoLabel}</span>
                  </span>
                  <code className="text-xs text-slate-400">
                    {data.book.repoUrl}
                  </code>
                </div>
              ) : (
                <a
                  href={data.book.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1B365D] text-white text-sm font-medium hover:bg-[#2B4C7E] transition-colors shadow-2xs"
                >
                  <Github className="w-4 h-4" />
                  <span>{data.book.repoLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </a>
              )}
            </div>
          </div>
        </article>
      </section>
    </div>
  );
}
