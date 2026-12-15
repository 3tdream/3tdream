import { HERO } from '../_content';
import { CtaRow } from './cta-links';

export function Hero({ messengerUrl }: { messengerUrl: string | null }) {
  return (
    <section className='flex flex-col items-center gap-6 py-16 text-center sm:py-24'>
      <h1 className='text-4xl font-bold leading-[1.05] tracking-tight text-ink sm:text-6xl'>{HERO.headline}</h1>
      <p className='max-w-[40ch] text-lg leading-relaxed text-ink-soft sm:text-xl'>{HERO.subhead}</p>
      <CtaRow messengerUrl={messengerUrl} primaryLabel={HERO.primary} secondaryLabel={HERO.secondary} />
    </section>
  );
}
