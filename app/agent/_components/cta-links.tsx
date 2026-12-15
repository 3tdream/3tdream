import Link from 'next/link';

interface CtaLinkProps {
  messengerUrl: string | null;
  label: string;
}

const BASE =
  'inline-flex min-h-12 w-full items-center justify-center rounded-full px-6 text-base font-semibold transition-transform duration-150 active:scale-[0.98] sm:w-auto';

// Primary: opens the messenger; falls back to /contact when none is configured.
export function PrimaryCta({ messengerUrl, label }: CtaLinkProps) {
  const className = `${BASE} bg-accent text-white motion-safe:hover:-translate-y-0.5`;
  if (messengerUrl) {
    return (
      <a href={messengerUrl} target='_blank' rel='noopener noreferrer' data-testid='cta-primary' className={className}>
        {label}
      </a>
    );
  }
  return (
    <Link href='/contact' data-testid='cta-primary' className={className}>
      {label}
    </Link>
  );
}

// Secondary: rendered only when a messenger link exists, never a broken link.
export function SecondaryCta({ messengerUrl, label }: CtaLinkProps) {
  if (!messengerUrl) return null;
  return (
    <a
      href={messengerUrl}
      target='_blank'
      rel='noopener noreferrer'
      data-testid='cta-secondary'
      className={`${BASE} text-accent underline-offset-4 hover:underline`}
    >
      {label}
    </a>
  );
}

interface CtaRowProps {
  messengerUrl: string | null;
  primaryLabel: string;
  secondaryLabel: string;
  testIdSuffix?: boolean;
}

export function CtaRow({ messengerUrl, primaryLabel, secondaryLabel }: CtaRowProps) {
  return (
    <div className='flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center'>
      <PrimaryCta messengerUrl={messengerUrl} label={primaryLabel} />
      <SecondaryCta messengerUrl={messengerUrl} label={secondaryLabel} />
    </div>
  );
}
