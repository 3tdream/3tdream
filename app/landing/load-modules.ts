import { promises as fs } from 'fs';
import path from 'path';

export interface CourseModule {
  slug: string;
  n: string;
  title: string;
  sub: string;
  cost: 'free' | 'paid' | null;
}

// Repo data, not prose. Source of truth for the module list.
const MODULES_PATH = path.join(process.cwd(), 'content', 'courses', 'bridge-agent', 'modules.json');
// Numbered modules only ('00-two-shapes.md' .. '08-operate-it.md'). Excludes README.md.
const NUMBERED_FILE = /^\d{2}-/;

/**
 * Modules in order: the order field if present, else array index; tiebreak slug ASC.
 * Returns null when the file is missing, unparsable, or yields no valid entries.
 * Never throws, so /landing still renders 200.
 */
export async function loadCourseModules(): Promise<CourseModule[] | null> {
  let raw: unknown;
  try {
    raw = JSON.parse(await fs.readFile(MODULES_PATH, 'utf-8'));
  } catch {
    return null;
  }
  const list = Array.isArray(raw) ? raw : (raw as { modules?: unknown } | null)?.modules;
  if (!Array.isArray(list)) return null;

  const rows: { order: number; module: CourseModule }[] = [];
  list.forEach((entry: unknown, index: number) => {
    if (!entry || typeof entry !== 'object') return;
    const e = entry as Record<string, unknown>;
    if (typeof e.file !== 'string' || !NUMBERED_FILE.test(e.file)) return;
    if (typeof e.slug !== 'string' || typeof e.n !== 'string' || typeof e.title !== 'string' || typeof e.sub !== 'string') return;
    const cost = e.cost === 'free' || e.cost === 'paid' ? e.cost : null;
    rows.push({
      order: typeof e.order === 'number' ? e.order : index,
      module: { slug: e.slug, n: e.n, title: e.title, sub: e.sub, cost },
    });
  });
  if (rows.length === 0) return null;

  rows.sort((a, b) => a.order - b.order || (a.module.slug < b.module.slug ? -1 : a.module.slug > b.module.slug ? 1 : 0));
  return rows.map((r) => r.module);
}
