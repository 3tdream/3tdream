// API: none. Static repo data from content/courses/bridge-agent/modules.json (read by page.tsx).
import type { CourseModule } from './load-modules';

export function ModuleList({ modules }: { modules: CourseModule[] }) {
  if (modules.length === 0) return null;
  return (
    <ol aria-label="Course modules" className="border-t border-ink/15">
      {modules.map((m) => (
        <li key={m.slug} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-ink/15 py-5">
          <span className="pt-1 font-mono text-sm text-muted">{m.n}</span>
          <div className="flex flex-col gap-1">
            <div className="flex flex-wrap items-baseline gap-x-3">
              <h3 className="text-lg font-semibold text-ink">{m.title}</h3>
              {m.cost === 'paid' && <span className="label text-accent">Paid</span>}
            </div>
            <p className="text-sm leading-relaxed text-ink-soft">{m.sub}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
