// Static copy and config for /agent. No API calls.

// OPERATOR INPUT (Q3): https link to the messenger chat (e.g. a WhatsApp chat link).
// null = not configured: the secondary CTA is hidden and the primary CTA falls back to /contact.
export const MESSENGER_URL: string | null = null;

export const AGENT_FONT_STACK = 'system-ui, -apple-system, "Segoe UI", sans-serif';

export function resolveMessengerUrl(raw: string | null): string | null {
  if (!raw) return null;
  try {
    const url = new URL(raw);
    return url.protocol === 'https:' ? url.toString() : null;
  } catch {
    return null;
  }
}

export interface AgentItem {
  title: string;
  body: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const HERO = {
  headline: 'An AI agent for everyone.',
  subhead: 'Tell it what you need in plain words, and it helps you get it done, one step at a time.',
  primary: 'Buy',
  secondary: 'Message us',
} as const;

export const BENEFITS: readonly AgentItem[] = [
  { title: 'Plain words are enough', body: 'Describe what you need the way you would to a friend. You do not need to learn special commands.' },
  { title: 'Help with everyday tasks', body: 'It can help you plan, write, sort, and look things up, so you skip the steps you would do one by one.' },
  { title: 'You stay in charge', body: 'You decide what it helps with, and you can pause it at any time.' },
];

export const STEPS: readonly AgentItem[] = [
  { title: 'Tell it your goal', body: 'Write what you want in your own words.' },
  { title: 'Review the plan', body: 'The agent suggests steps. You read them, then say yes or change them.' },
  { title: 'Get it done together', body: 'It works through the steps with you and reports back as it goes.' },
];

export const OFFER = {
  title: 'Get started',
  body: 'Send us a message and we will walk you through how to begin.',
  priceNote: 'Pricing is shared in our chat, so you know what to expect before you decide.',
} as const;

export const FAQ: readonly FaqItem[] = [
  { question: 'Do I need technical skills?', answer: 'No. If you can send a text message, you can use the agent.' },
  { question: 'What can I ask it to do?', answer: 'Everyday tasks such as planning, writing, and finding information. Ask in your own words.' },
  { question: 'How is my information handled?', answer: 'Message us with your questions and we will answer them directly before you decide.' },
  { question: 'How do I buy?', answer: 'Press Buy and send us a message. We will reply to start the conversation.' },
  { question: 'Can I stop using it?', answer: 'Yes. You are always in control, and you can pause the agent whenever you like.' },
];

export const FINAL = {
  title: 'Ready when you are.',
  body: 'Send us a message and start today.',
} as const;
