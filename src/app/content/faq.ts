import { MAILING_LIST } from './contest'

const CONTACT_EMAIL = 'hackathon4kidsevent@gmail.com'

export type FaqItem = { q: string; a: string; link?: { href: string; label: string } }

export const faq: FaqItem[] = [
  {
    q: 'Does it cost anything?',
    a: 'No. Hackathon4Kids classes and the coding competition are free.',
  },
  {
    q: 'Who can join?',
    a: 'Classes are for kids in grades 3 to 8. The coding competition is for grades K to 5.',
  },
  {
    q: 'Where do classes happen?',
    a: 'All classes are online.',
  },
  {
    q: 'Who teaches the classes?',
    a: 'High school students teach them. We started in 2018, when two high school students founded Hackathon4Kids.',
  },
  {
    q: 'When are the classes?',
    a: 'We have not set the schedule yet. When dates are ready, we will announce them by email. Join the mailing list to get them.',
    link: { href: MAILING_LIST, label: 'Join the mailing list' },
  },
  {
    q: 'How do I sign up?',
    a: 'Parents or guardians can join our mailing list. We only email you when a new class or competition opens.',
    link: { href: MAILING_LIST, label: 'Join the mailing list' },
  },
  {
    q: 'What happens to my email address?',
    a: 'We use it only to send Hackathon4Kids updates. We never sell it or share it.',
  },
  {
    q: 'How does the coding competition work?',
    a: 'Kids in grades K to 5 work at their own pace on Code.org, and top achievers in each age group win prizes. The competition page has the dates and sign-in steps.',
    link: { href: '/competition', label: 'See the coding competition' },
  },
  {
    q: 'How can I help or donate?',
    a: 'Email us. Donations go toward helping children who are underprivileged.',
    link: {
      href: `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Helping Hackathon4Kids')}`,
      label: CONTACT_EMAIL,
    },
  },
]
