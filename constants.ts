import { NavItem, QuizQuestion, ServiceTier, Testimonial, Founder } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Problem', href: '#problem' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Services', href: '#services' },
  { label: 'Results', href: '#results' },
  { label: 'About', href: '#about' },
];

export const SERVICE_TIERS: ServiceTier[] = [
  {
    title: 'Modern Marketing Checkup',
    price: '$500',
    originalPrice: '$2,500',
    description: 'A one-time, fixed-price audit to stop the bleeding and find clarity.',
    features: [
      'In-depth AI-Assisted Audit',
      'Plain English Report',
      'Stop/Fix/Double-Down Roadmap',
      '60-Minute Strategy Session'
    ],
    cta: 'Book Your Checkup',
    recommended: true,
  },
  {
    title: 'Roadmap + Support',
    price: '$5,000',
    description: 'The checkup plus hands-on help to start implementing the fixes.',
    features: [
      'Everything in Checkup',
      '3 Implementation Working Sessions',
      'Agency/Team Coordination',
      'Setup of Key Measurement Tools'
    ],
    cta: 'Get Support',
  },
  {
    title: 'Fractional Advisor',
    price: 'Custom / Month',
    description: 'Your long-term marketing co-pilot to navigate changes.',
    features: [
      'Quarterly Strategic Planning',
      'Monthly Performance Reviews',
      'Vendor Management',
      'Ongoing AI Integration'
    ],
    cta: 'Inquire Now',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "How confident are you that your current marketing spend is generating ROI?",
    options: [
      "Very confident - I see the data daily.",
      "Somewhat - I think it works, but I can't prove it.",
      "Not confident - It feels like a black box.",
      "I have no idea."
    ]
  },
  {
    id: 2,
    question: "When you receive marketing reports, what is your reaction?",
    options: [
      "I know exactly what to do next.",
      "It looks pretty, but I don't understand the jargon.",
      "I ignore them because they don't tie to revenue.",
      "We don't really get reports."
    ]
  },
  {
    id: 3,
    question: "How are you currently using AI in your marketing?",
    options: [
      "Integrated into our daily workflows.",
      "We're experimenting with ChatGPT sometimes.",
      "We're afraid to touch it / Don't know how.",
      "We think it's just a fad."
    ]
  },
  {
    id: 4,
    question: "What is your biggest frustration right now?",
    options: [
      "Wasted budget / High costs.",
      "Agency isn't delivering results.",
      "Lead quality is poor.",
      "Feeling behind the competition."
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "I finally understand where my money is going. No buzzwords, just clear direction.",
    author: "Mark S.",
    role: "Owner, Regional HVAC Co.",
    metric: "Cut $4k/mo in waste"
  },
  {
    quote: "We were about to fire our agency. The Checkup showed us they were actually doing okay, but our sales follow-up was broken.",
    author: "Sarah J.",
    role: "COO, Legal Firm",
    metric: "Double lead conversion"
  },
  {
    quote: "The roadmap was simple enough to stick on my wall. We refer to it every week.",
    author: "David L.",
    role: "Founder, B2B SaaS",
    metric: "Clarified 12-month strategy"
  }
];

export const FOUNDERS: Founder[] = [
  {
    name: "Henry Bestritsky",
    role: "Co-Founder & Strategy Lead",
    image: "https://images2.imgbox.com/f0/3f/cW7K8PUF_o.jpg",
    bio: "Henry spent the first 15 years of his career as a fractional CMO for high-growth service businesses. He saw the same pattern everywhere: business owners were spending thousands on SEO and PPC, but had no idea if it was actually driving revenue. After watching yet another agency confuse a client with a 40-page report full of vanity metrics, Henry decided there had to be a better way. His mission is to bring enterprise-level clarity to SMBs, translating complex data into simple, profitable decisions."
  }
];