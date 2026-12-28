import pipeline from '../assets/connectpro/pipeline.png'
import queue from '../assets/connectpro/queue.png'
import inboxAiAssistant from '../assets/connectpro/inbox-ai-assistant.png'
import connectproLogo from '../assets/connectpro/connectpro-logo.svg'

export { connectproLogo }

export const liveUrl = 'https://appconnectpro.app/home'

export const featured = {
  badge: 'Live in Production',
  eyebrow: 'Featured product',
  title: 'ConnectPro',
  tagline: 'A WhatsApp sales platform for teams.',
  overview:
    'ConnectPro brings WhatsApp conversations, contacts, follow-ups, and the sales pipeline into one shared workspace. I built it in my spare time with AI agents, and it’s live in production.',
  chips: ['WhatsApp inbox', 'Sales pipeline', 'Campaigns', 'English, Português, Español'] as const,
  image: {
    src: pipeline,
    imageAlt: 'ConnectPro sales pipeline board with deal stages and illustrative deal cards.',
    width: 1200,
    height: 675,
  },
}

export const detail = {
  badge: 'Live in Production',
  eyebrow: 'Featured product · WhatsApp sales platform',
  title: 'ConnectPro',
  lead: 'ConnectPro is a WhatsApp sales platform. Leads talk on WhatsApp, the conversation lands in a shared team inbox, and follow-ups and deals stay organized through to close.',
  whatItIs: [
    'ConnectPro is a multi-tenant SaaS product for sales teams that sell over WhatsApp. The lead talks on WhatsApp, and the conversation lands in the ConnectPro inbox, where the team can reply, follow up, and keep the deal moving. Contacts, approved message templates, a sales pipeline, and a daily queue of next actions sit in the same workspace, so follow-up doesn’t get lost after a quote.',
    'The product ships in English, Portuguese, and Spanish, with light and dark themes and a layout that works on mobile.',
  ],
  howItWasBuilt: [
    'I built ConnectPro in my spare time, working with AI agents. I set the product direction and architecture, split the work into specs, and used agents to implement, test, and review changes. I reviewed and approved what shipped.',
    'It’s a TypeScript monorepo: a Next.js web app, a Fastify API, Firebase Authentication, and Firestore, with PostgreSQL for analytics. The interface is localized in three languages, and changes go through automated tests and CI before release.',
  ],
  highlights: [
    'Shared WhatsApp inbox: leads talk on WhatsApp, and the team replies from ConnectPro.',
    'Contacts and leads in one workspace, with CSV import.',
    'Sales pipeline: deals move by stage, and a lost deal asks for a reason.',
    'Today’s queue: the same deals as the pipeline, grouped by what to do now.',
    'Approved message templates for sales follow-up.',
    'Campaigns and scheduled sends for teams on higher plans.',
    'AI assistant that can draft replies for a person to review and send, or reply on its own when autopilot is on.',
    'Team seats and roles, so more than one person can work the same inbox.',
    'English, Portuguese, and Spanish interface.',
  ],
  details: [
    { label: 'Status', value: 'Live in production' },
    { label: 'Built', value: 'Spare time, with AI agents' },
    { label: 'Role', value: 'Founder & Forward Deployed Engineer' },
    { label: 'Languages', value: 'English, Português, Español' },
  ],
  stack: ['TypeScript', 'Next.js', 'React', 'Fastify', 'Firebase', 'Firestore', 'PostgreSQL', 'Turborepo'],
  screensNote:
    'Product screens with illustrative data. The interface is available in English, Portuguese, and Spanish.',
  bottomHeading: 'See ConnectPro live',
  bottomLine: 'Open the English version of the live app, or go back to the rest of my work.',
}

export const gallery = [
  {
    src: pipeline,
    caption: 'Sales pipeline: deals grouped by stage, with the selected deal’s timeline on the right.',
    alt: 'ConnectPro pipeline board in Portuguese with columns for new, simulation sent, and negotiation, plus a deal detail panel. Illustrative data.',
    width: 1200,
    height: 675,
  },
  {
    src: queue,
    caption: 'Today’s queue: the next action up front, with SLA, unanswered, and completed counters.',
    alt: 'ConnectPro Today’s queue screen in Portuguese showing the next action card, status counters, and a list of deals to follow up. Illustrative data.',
    width: 1200,
    height: 675,
  },
  {
    src: inboxAiAssistant,
    caption:
      'Inbox with the AI assistant: a suggested reply waits for a person to send, edit, or discard it, and a handoff view shows when a person is needed.',
    alt: 'ConnectPro inbox in Portuguese with an AI-suggested reply and buttons to send, edit, or discard, next to an AI assistant context panel. Illustrative data.',
    width: 1200,
    height: 675,
  },
]
