import { FAQ } from '../_content';

export function Faq() {
  return (
    <section aria-labelledby='faq-title' className='py-12 sm:py-16'>
      <h2 id='faq-title' className='text-center text-3xl font-bold tracking-tight text-ink sm:text-4xl'>
        Questions
      </h2>
      <div className='mt-8 divide-y divide-ink/15 border-y border-ink/15'>
        {FAQ.map((f) => (
          <details key={f.question} data-testid='faq-item' className='group py-4'>
            <summary className='flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden'>
              {f.question}
              <span aria-hidden='true' className='text-accent transition-transform duration-150 group-open:rotate-45'>
                +
              </span>
            </summary>
            <p className='mt-2 text-base leading-relaxed text-ink-soft'>{f.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
