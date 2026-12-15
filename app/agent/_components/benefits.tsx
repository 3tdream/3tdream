import { BENEFITS } from '../_content';

export function Benefits() {
  return (
    <section aria-labelledby='benefits-title' className='py-12 sm:py-16'>
      <h2 id='benefits-title' className='sr-only'>
        Why people like it
      </h2>
      <ul className='flex flex-col gap-4'>
        {BENEFITS.map((b) => (
          <li key={b.title} data-testid='benefit-block' className='rounded-3xl bg-paper-alt p-6 sm:p-8'>
            <h3 className='text-xl font-semibold text-ink'>{b.title}</h3>
            <p className='mt-2 text-base leading-relaxed text-ink-soft'>{b.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
