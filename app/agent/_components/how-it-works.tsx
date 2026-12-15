import { STEPS } from '../_content';

export function HowItWorks() {
  return (
    <section aria-labelledby='how-title' className='py-12 sm:py-16'>
      <h2 id='how-title' className='text-center text-3xl font-bold tracking-tight text-ink sm:text-4xl'>
        How it works
      </h2>
      <ol className='mt-8 flex flex-col gap-6'>
        {STEPS.map((s, i) => (
          <li key={s.title} data-testid='how-step' className='flex items-start gap-4'>
            <span
              aria-hidden='true'
              className='flex size-10 shrink-0 items-center justify-center rounded-full bg-ink text-base font-semibold text-paper'
            >
              {i + 1}
            </span>
            <div>
              <h3 className='text-lg font-semibold text-ink'>{s.title}</h3>
              <p className='mt-1 text-base leading-relaxed text-ink-soft'>{s.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
