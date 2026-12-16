// API: POST /api/checkout (via BuyCourseButton, hero and final CTA). POST /api/lead (via LeadForm).
import type { Metadata } from 'next';
import { BuyCourseButton } from '@/components/buy-course-button';
import { LeadForm } from '@/components/lead-form';
import { COURSE_PRODUCT, SANDBOX_URL, priceLabel } from '@/lib/course-product';
import { loadCourseModules } from './load-modules';
import { ModuleList } from './module-list';

const BUY_LABEL = `Buy for ${priceLabel()}`;

export const metadata: Metadata = {
  title: 'Build a Bridge Agent: course and repository',
  description:
    'Read numbers off a desktop application nobody will give you an API for. A course and private repository for building a bridge agent.',
};

const H2 = 'display text-3xl font-extrabold sm:text-4xl';
const BODY = 'text-lg leading-relaxed text-ink-soft';
const CTA_WRAP = 'w-full max-w-xs';

export default async function LandingPage() {
  const modules = await loadCourseModules();

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-24 px-6 py-24 sm:py-32">
      <section className="flex flex-col items-center gap-8 text-center">
        <h1 className="display text-5xl font-extrabold text-balance sm:text-7xl">Build a bridge agent</h1>
        <p className="max-w-xl text-xl text-balance text-ink-soft sm:text-2xl">
          Read numbers off a desktop application nobody will give you an API for.
        </p>
        <div className={CTA_WRAP}>
          <BuyCourseButton label={BUY_LABEL} />
        </div>
      </section>

      <section aria-labelledby="problem-heading" className="flex flex-col gap-4">
        <h2 id="problem-heading" className={H2}>Why it is hard</h2>
        <p className={BODY}>
          The numbers you need sit inside a desktop application with no API. The network drops while the machine is working. The machine needs a credential it can fetch on its own, and nobody is watching when it runs.
        </p>
      </section>

      <section aria-labelledby="solution-heading" className="flex flex-col gap-4">
        <h2 id="solution-heading" className={H2}>What the course covers</h2>
        <p className={BODY}>
          The course is written from a working system: capture a window, survive an unreliable network, give the machine an identity, read the screen, decide what to trust, deliver, and operate it when you are not looking.
        </p>
        <p className={BODY}>
          The free sandbox, a synthetic screen and its scorer, is{' '}
          <a href={SANDBOX_URL} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-4">
            MIT-licensed on GitHub
          </a>{' '}
          and needs no account.
        </p>
      </section>

      <section aria-labelledby="included-heading" className="flex flex-col gap-4">
        <h2 id="included-heading" className={H2}>What you get</h2>
        <p className={BODY}>{COURSE_PRODUCT.description}</p>
        {modules && <ModuleList modules={modules} />}
      </section>

      <section aria-labelledby="final-heading" className="flex flex-col items-center gap-6 text-center">
        <h2 id="final-heading" className={H2}>Get the repository</h2>
        <div className={CTA_WRAP}>
          <BuyCourseButton label={BUY_LABEL} />
        </div>
      </section>

      <section aria-labelledby="lead-heading" className="flex flex-col gap-6">
        <h2 id="lead-heading" className={H2}>Questions first?</h2>
        <LeadForm />
      </section>
    </main>
  );
}
