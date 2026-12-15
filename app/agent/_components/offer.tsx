import { OFFER, HERO } from '../_content';
import { CtaRow } from './cta-links';

export function Offer({ messengerUrl }: { messengerUrl: string | null }) {
  return (
    <section aria-labelledby='offer-title' className='py-12 sm:py-16'>
      <div className='flex flex-col items-center gap-4 rounded-3xl bg-paper-alt px-6 py-10 text-center sm:px-10'>
        <h2 id='offer-title' className='text-3xl font-bold tracking-tight text-ink sm:text-4xl'>
          {OFFER.title}
        </h2>
        <p className='max-w-[44ch] text-base leading-relaxed text-ink-soft'>{OFFER.body}</p>
        <p className='max-w-[44ch] text-sm leading-relaxed text-muted'>{OFFER.priceNote}</p>
        <CtaRow messengerUrl={messengerUrl} primaryLabel={HERO.primary} secondaryLabel={HERO.secondary} />
      </div>
    </section>
  );
}
