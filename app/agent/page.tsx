import type { Metadata } from 'next';
import { AGENT_FONT_STACK, MESSENGER_URL, resolveMessengerUrl } from './_content';
import { Hero } from './_components/hero';
import { Benefits } from './_components/benefits';
import { HowItWorks } from './_components/how-it-works';
import { Offer } from './_components/offer';
import { Faq } from './_components/faq';
import { FinalCta } from './_components/final-cta';

export const metadata: Metadata = {
  title: 'AI agent for everyone',
  description: 'An AI helper you can talk to in plain words. Message us to get started.',
};

// Statically rendered Server Component; no data fetching.
export default function AgentPage() {
  const messengerUrl = resolveMessengerUrl(MESSENGER_URL);
  return (
    <div style={{ fontFamily: AGENT_FONT_STACK }} className='mx-auto w-full max-w-2xl overflow-x-hidden px-4 sm:px-6'>
      <Hero messengerUrl={messengerUrl} />
      <Benefits />
      <HowItWorks />
      <Offer messengerUrl={messengerUrl} />
      <Faq />
      <FinalCta messengerUrl={messengerUrl} />
    </div>
  );
}
