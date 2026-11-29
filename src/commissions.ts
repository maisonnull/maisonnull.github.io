// Edit prices and wording here. The home page, the Services page and the Ordering page read from this file.
// The studio is an AI studio for restaurants: four practices, each with a starting price and the tiers under it.
export type Tier = { name: string; price: string; time?: string; summary: string; includes: string[] };
export type Practice = { id: string; no: string; name: string; price: string; summary: string; items: string[]; tiers: Tier[]; link?: string };

export const practices: Practice[] = [
  {
    id: 'ordering',
    no: '01',
    name: 'Restaurant ordering',
    price: 'from S$3,800 + S$129 a month',
    summary: "Online and table ordering on the studio's own platform. Payments go straight into your account, and no order ever pays a commission.",
    items: ['Pickup, delivery and table QR ordering', 'Payments into your own HitPay or Stripe account', 'An owner dashboard for every outlet'],
    tiers: [],
    link: '/ordering/',
  },
  {
    id: 'ai',
    no: '02',
    name: 'AI Growth',
    price: 'from S$79 a month per outlet',
    summary: 'AI that answers your guests, drafts your review replies and brings regulars back, working only from your own menu and orders.',
    items: ['A WhatsApp and web concierge', 'Review replies you approve in one tap', 'Win-back and slow-day promotions'],
    tiers: [
      {
        name: 'AI Concierge',
        price: 'S$149 a month per outlet',
        summary: 'Answers hours, menu, prices and dietary questions on WhatsApp and your website, using only your live menu.',
        includes: [
          'Sends guests your ordering or table link',
          'Takes reservation and event enquiries',
          'Hands complaints, large orders and allergen questions to your staff',
          'Up to 1,000 conversations a month; no setup fee on the platform',
        ],
      },
      {
        name: 'Review Replies',
        price: 'S$79 a month per outlet',
        summary: 'Drafts a reply to every Google review in your voice. You approve each one before it is posted.',
        includes: ['One-tap approval', 'A monthly summary of what guests keep mentioning'],
      },
      {
        name: 'Win-back & Promos',
        price: 'S$199 a month per outlet',
        summary: 'Uses your order history to bring lapsed guests back and fill slow days, only for guests who opted in.',
        includes: [
          'Two WhatsApp or email campaigns a month',
          'Results shown in your owner dashboard',
          'WhatsApp message fees passed through at cost plus 20%',
        ],
      },
      {
        name: 'Growth Pack',
        price: 'S$349 a month per outlet',
        summary: 'All three, with a one-page report each month on what the AI did and what it brought in.',
        includes: ['Concierge, Review Replies and Win-back & Promos', 'A monthly value report'],
      },
    ],
  },
  {
    id: 'content',
    no: '03',
    name: 'Content Studio',
    price: 'from S$900',
    summary: 'Photos, short videos and ads made with AI from your real dishes and your real venue, then finished by hand.',
    items: ['Menu photos from your own shots', 'Short-form video and posting plans', 'Ad variations, with winners reshot by real creators'],
    tiers: [
      {
        name: 'Menu Visual Kit',
        price: 'S$900 (S$600 on the platform)',
        summary: 'Up to 30 dishes, cleaned up and styled from your own photos of the real dish, in every size you need.',
        includes: ['Sized for your website, the platform and delivery apps', 'Light, background and clean-up only: the food stays exactly as served'],
      },
      {
        name: 'Content Sprint',
        price: 'S$1,800',
        time: 'One shoot, a month of posts',
        summary: 'A half-day shoot at your venue, turned into 12 short videos with captions and a 30-day posting plan.',
        includes: ['AI editing and variations from your own footage', 'Any AI voiceover labelled as AI'],
      },
      {
        name: 'Studio Monthly',
        price: 'S$2,200 a month',
        time: 'Three-month minimum',
        summary: 'A steady stream of content: 16 short videos and 20 photos a month, with a shoot every quarter.',
        includes: ['Captions and a content calendar', 'A monthly performance report'],
      },
      {
        name: 'Studio Monthly Plus',
        price: 'S$3,800 a month',
        time: 'Three-month minimum',
        summary: '30 pieces a month, including 10 ad variations, with your paid social run for you.',
        includes: ['Ad spend is yours and billed separately', 'Winning ads reshot with real creators'],
      },
      {
        name: 'Ad Testing Pack',
        price: 'S$2,500 + creator fees',
        summary: 'Twenty versions of one ad to find what works, then the best two reshot by a real creator.',
        includes: ['Creator fees and usage rights passed through at cost', 'Sponsorship disclosed by every creator'],
      },
    ],
  },
  {
    id: 'ops',
    no: '04',
    name: 'AI Ops',
    price: 'from S$1,500',
    summary: 'For the work behind the counter: find where AI saves real hours, then build it and keep it running.',
    items: ['An audit with a written plan', 'Hands-on workshops for your team', 'Custom workflows and agents'],
    tiers: [
      {
        name: 'AI Opportunity Audit',
        price: 'S$1,500',
        summary: 'Half a day with your team, then a written plan of where AI is worth it and where it is not.',
        includes: ['Credited in full against a build within 60 days'],
      },
      {
        name: 'Team workshop',
        price: 'S$2,500',
        summary: 'A hands-on half day for up to 12 people, on the tools and habits that fit your business.',
        includes: ['Built around your own tasks, not generic demos'],
      },
      {
        name: 'Workflow or agent build',
        price: 'from S$4,500 + S$400 to S$1,200 a month',
        summary: 'A workflow or agent built into the systems you already use, with a care plan that keeps it working.',
        includes: ['Larger builds quoted from S$8,000', 'Finance and web3 work led by a specialist from the collective'],
      },
    ],
  },
];

// The first restaurants to take the Growth Pack. Set enabled to false to hide it everywhere.
export const aiFounding = {
  enabled: true,
  slots: 5,
  text: 'The first 5 restaurants get the Growth Pack free for 60 days, then S$249 a month for the rest of their first year, in exchange for letting us publish the results.',
};

// House rules: how the studio uses AI. Written into every contract.
export const houseRules = [
  { name: 'No fake people', text: "AI never poses as a customer, reviewer or member of your staff, and no one's likeness is used without their written consent." },
  { name: 'The food is real', text: 'AI can fix the light, the background and the clean-up. It never changes the dish, the portion or what is on the plate.' },
  { name: 'Answers come from your data', text: 'The concierge answers only from your live menu, hours and prices. Allergen and medical questions always go to your staff.' },
  { name: 'Labelled where it matters', text: 'AI disclosure is switched on for every TikTok and Meta ad, and paid creators disclose that they are paid.' },
  { name: 'Your guests, your data', text: 'Every chat shows a privacy notice, and promotions go only to guests who opted in, in line with the PDPA.' },
  { name: 'You approve every claim', text: 'Nothing goes out in your name until you have signed it off.' },
];

// Ways to work, whatever the practice.
export const waysToWork = [
  { name: 'A fixed-price project', price: 'Quoted in writing', summary: 'Scope, price and dates agreed before work starts.' },
  { name: 'A monthly plan', price: 'From S$79 a month', summary: 'AI add-ons and content retainers, with a report every month on what they did.' },
  { name: 'Half-day blocks', price: 'S$800 a block', summary: 'For anything outside the scope, booked in fixed blocks instead of by the hour.' },
];

// The collective: specialists called in when a project needs them. Roles only, no names.
export const collective = {
  lede: "Most work is designed and built by the studio's lead, from the first sketch to launch, so nothing gets lost between the idea and what ships. When a project needs deeper expertise, specialists from the collective join it. Either way, you deal with one lead, sign one contract at a fixed price and pay one invoice.",
  roles: [
    { name: 'Web3', text: 'On-chain products, wallet sign-in and smart-contract front ends.' },
    { name: 'Finance', text: 'Products that handle money: payments, reporting and dashboards.' },
    { name: 'Agency partnerships', text: 'White-label work for agencies, and extra hands on a deadline.' },
  ],
};

// Restaurant ordering: one platform, set up for each restaurant. Prices are per outlet,
// and no package takes a commission on orders.
export const ordering = {
  summary: 'Online and table ordering for restaurants, with payments going straight into your own account and no commission on any order.',
  packages: [
    {
      name: 'Order Online',
      setup: 'S$3,800',
      monthly: 'S$129 a month per outlet',
      summary: 'Your own ordering site for pickup and delivery.',
      includes: [
        'A landing page for the restaurant',
        'Pickup and delivery orders online',
        'PayNow and cards through your own HitPay or Stripe account',
        'A menu you edit yourself',
        'An owner dashboard: sales by hour, day, item and channel, and repeat customers',
      ],
    },
    {
      name: 'Dine-in + Online',
      setup: 'S$6,800',
      monthly: 'S$199 a month per outlet',
      summary: 'Everything in Order Online, plus ordering at the table.',
      includes: [
        'Table QR ordering: guests order and pay from their seat',
        'A kitchen screen that shows new orders as they arrive',
        'Sales by table and by outlet on the dashboard',
      ],
    },
    {
      name: 'Group',
      setup: 'from S$12,000',
      monthly: 'S$349 a month, plus S$99 per extra outlet',
      summary: 'Everything in Dine-in + Online, for restaurants with several outlets.',
      includes: [
        'A loyalty programme',
        'Sync with your POS and delivery apps',
        'One dashboard across every outlet',
      ],
    },
  ],
  notes: [
    'No commission on any package. You pay only HitPay or Stripe card and PayNow fees, straight to them.',
    'The studio never holds your money: payments settle directly into your own account.',
    'Privacy handled: a privacy notice, marketing consent and data deletion on request, in line with the PDPA.',
  ],
};

// Founding commissions: a launch offer for the first few clients, in exchange for
// permission to show the work. Set enabled to false to hide it everywhere.
export const founding = {
  enabled: true,
  discount: '30% off',
  slots: 3,
  terms: 'in exchange for permission to feature the finished work as a case study, and a short honest testimonial',
};

// What every commission comes with, whatever the size.
export const included = [
  { name: 'A fixed price, in writing', text: 'Scope, price and dates are agreed before work starts. No surprise invoices.' },
  { name: 'You own all of it', text: 'Accounts, data, footage and files are yours from day one.' },
  { name: 'A report every month', text: 'One page on what the AI did and what it brought in, so the value is never a guess.' },
  { name: 'House rules in the contract', text: 'No fake people, no faked food, and nothing goes out without your sign-off.' },
  { name: 'Built for phones first', text: 'Your guests order, chat and scroll on their phones, so that is where it is designed first.' },
];

// Common questions. Edit freely; the Services page lists them in this order.
export const faq = [
  {
    q: 'Can I use the AI add-ons without the ordering platform?',
    a: "Not yet. They work from the platform's live menu, hours and orders, which is what keeps their answers right. Content Studio and AI Ops work for any business.",
  },
  {
    q: 'Will my guests know they are talking to AI?',
    a: 'Yes. The concierge says it is an assistant, shows a privacy notice, and hands over to your staff for anything it cannot answer from your own data.',
  },
  {
    q: 'Do you make AI influencer or avatar ads?',
    a: 'No. AI is used to try many versions of an ad quickly. The ones that work are reshot with real creators, who disclose that they are paid.',
  },
  {
    q: 'How long does it take?',
    a: 'AI add-ons are switched on once your outlet is live on the ordering platform. Content sprints, ordering setups and builds get their dates in the written scope before anything starts.',
  },
  {
    q: 'Do I own the work?',
    a: 'Yes. Your accounts, customer data, footage and files are yours. If you ever leave, you take them with you.',
  },
  {
    q: 'Do you still build websites?',
    a: 'Only as part of the ordering platform, as part of an AI build, or as care for existing clients.',
  },
  {
    q: 'Who works on my project?',
    a: "The studio's lead designs and builds most projects from start to finish. When one needs web3, finance or agency expertise, a specialist from the collective joins it. You still deal with one lead, one contract and one invoice.",
  },
  {
    q: 'How does payment work?',
    a: 'Half when the scope is agreed, half at launch, by bank transfer or PayNow. Monthly plans are billed monthly.',
  },
];

// Questions for the Ordering page.
export const orderingFaq = [
  {
    q: 'Do you take a cut of orders?',
    a: 'No. Payments go straight from your customers into your own HitPay or Stripe account, and you pay only their card and PayNow fees. The studio charges a fixed setup fee and a fixed monthly fee, never a commission.',
  },
  {
    q: 'Is it built from scratch for each restaurant?',
    a: 'No. Every restaurant runs on the same ordering platform, set up with its own menu, outlets, look and payment account. That keeps it reliable and the monthly fee fixed.',
  },
  {
    q: 'Who owns the customer data?',
    a: 'You do. Orders and customer details belong to the restaurant, with a privacy notice, marketing consent and deletion on request handled in line with the PDPA.',
  },
  {
    q: 'How does payment for the setup work?',
    a: 'Half when the scope is agreed, half at launch, by bank transfer or PayNow.',
  },
];
