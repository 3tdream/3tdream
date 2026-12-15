import { FINAL, HERO } from '../_content';
import { CtaRow } from './cta-links';

export function FinalCta({ messengerUrl }: { messengerUrl: string | null }) {
  return (
    <section aria-labelledby='final-title' className='my-12 rounded-3xl bg-ink px-6 py-12 text-center text-paper sm:my-16'>
      <h2 id='final-title' className='text-3xl font-bold tracking-tight sm:text-4xl'>
        {FINAL.title}
      </h2>
      <p className='mx-auto mb-6 mt-3 max-w-[40ch] text-base leading-relaxed'>{FINAL.body}</p>
      <CtaRow messengerUrl={messengerUrl} primaryLabel={HERO.primary} secondaryLabel={HERO.secondary} />
    </section>
  );
}
