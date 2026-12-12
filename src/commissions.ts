// Edit prices and wording here. The home page, the Services page and the Ordering page read from this file.
// The studio is an AI studio for restaurants: three practices, each with a starting price and a short list of packages.
export type Tier = { name: string; price: string; time?: string; summary: string; includes: string[] };
export type Practice = { id: string; no: string; name: string; price: string; summary: string; items: string[]; tiers: Tier[]; link?: string; more?: string };

export const practices: Practice[] = [
  {
    id: 'ordering',
    no: '01',
    name: 'Restaurant ordering',
    price: 'from S$3,800 + S$129 a month',
    summary: "Online and table ordering on the studio's own platform. Payments go straight into your account, and no order ever pays a commission.",
    items: ['Pickup and table QR ordering, plus delivery with your own riders', 'Payments into your own HitPay or Stripe account', 'An owner dashboard for every outlet'],
    tiers: [],
    link: '/ordering/',
  },
  {
    id: 'ai',
    no: '02',
    name: 'AI Growth',
    price: 'from S$149 a month per outlet',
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
        name: 'Growth Pack',
        price: 'S$349 a month per outlet',
        summary: 'The concierge, plus review replies and win-back campaigns, with a one-page report each month on what the AI did and what it brought in.',
        includes: [
          'Everything in AI Concierge',
          'A drafted reply to every Google review, posted only after you approve it',
          'Two win-back or slow-day campaigns a month, to guests who opted in',
          'A monthly value report',
        ],
      },
    ],
  },
  {
    id: 'content',
    no: '03',
    name: 'Content Studio',
    price: 'from S$900',
    summary: 'Photos, short videos and ads made with AI from your real dishes and your real venue, then finished by hand.',
    items: ['Menu photos from your own shots', 'Short-form video and a posting plan', 'Monthly content quoted on request'],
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
    ],
    more: 'Need a steady stream every month? Monthly content plans are quoted on request.',
  },
];

// House rules: how the studio uses AI. Written into every contract.
export const houseRules = [
  { name: 'No fake people', text: "AI never poses as a customer, reviewer or member of your staff, and no one's likeness is used without their written consent." },
  { name: 'The food is real', text: 'AI can fix the light, the background and the clean-up. It never changes the dish, the portion or what is on the plate.' },
  { name: 'Answers come from your data', text: 'The concierge answers only from your live menu, hours and prices. Allergen and medical questions always go to your staff.' },
  { name: 'Labelled where it matters', text: 'AI disclosure is switched on for every TikTok and Meta ad, and paid creators disclose that they are paid.' },
  { name: 'Your guests, your data', text: 'Every chat shows a privacy notice, and promotions go only to guests who opted in, in line with the PDPA.' },
  { name: 'You approve every claim', text: 'Nothing goes out in your name until you have signed it off.' },
];

// The collective: specialists called in when a project needs them. Roles only, no names.
export const collective = {
  lede: "Most work is designed and built by the studio's lead, from the first sketch to launch, so nothing gets lost between the idea and what ships. When a project needs deeper expertise, specialists from the collective join it. Either way, you deal with one lead, sign one contract at a fixed price and pay one invoice.",
  roles: [
    { name: 'Food photography and video', text: 'Photographers and creators for shoots at your venue, and for reshooting the ads that work.' },
    { name: 'Payments and POS', text: 'Integration specialists for HitPay, Stripe, your POS and the delivery apps on larger setups.' },
    { name: 'Privacy and compliance', text: 'A PDPA review of your chats, consent and customer data before anything goes live.' },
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
      live: 'Live in about 4 weeks',
      summary: 'Your own ordering site for pickup, and for delivery if you run your own riders.',
      includes: [
        'A landing page for the restaurant',
        'Pickup orders online, and delivery orders for your own riders or drivers',
        'PayNow and cards through your own HitPay or Stripe account',
        'A menu you edit yourself',
        'New orders on any phone or tablet, with a sound alert',
        'An owner dashboard: sales by hour, day, item and channel, and repeat customers',
      ],
    },
    {
      name: 'Dine-in + Online',
      setup: 'S$6,800',
      monthly: 'S$199 a month per outlet',
      live: 'Live in about 6 weeks',
      summary: 'Everything in Order Online, plus ordering at the table.',
      includes: [
        'Table QR ordering: guests order and pay from their seat',
        'A kitchen screen instead of paper tickets: every order on one tablet, with timers, and one tap to mark it ready',
        'Sales by table and by outlet on the dashboard',
      ],
    },
    {
      name: 'Group',
      setup: 'from S$12,000',
      monthly: 'S$349 a month, plus S$99 per extra outlet',
      live: 'Timeline set in the written scope, usually 8 to 12 weeks',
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
  text: 'The first 3 restaurants get 30% off the ordering setup, in exchange for letting us publish how it went.',
};

// Common questions. Edit freely; the Services page lists them in this order.
export const faq = [
  {
    q: 'Can I use the AI add-ons without the ordering platform?',
    a: "Not yet. They work from the platform's live menu, hours and orders, which is what keeps their answers right. Content Studio works for any restaurant.",
  },
  {
    q: 'Will my guests know they are talking to AI?',
    a: 'Yes. The concierge says it is an assistant, shows a privacy notice, and hands over to your staff for anything it cannot answer from your own data.',
  },
  {
    q: 'How long does it take?',
    a: 'Ordering goes live in about 4 weeks for Order Online and 6 weeks for Dine-in + Online, once we have your menu, photos and payment account. AI add-ons are switched on once your outlet is live. Every project, including content shoots, gets its dates in the written scope before anything starts.',
  },
  {
    q: 'Do I own the work?',
    a: 'Yes. Your accounts, customer data, footage and files are yours. If you ever leave, you take them with you.',
  },
  {
    q: 'Can you help with something not listed here?',
    a: 'Often, yes, if it is for a restaurant: AI for the work behind the counter, a custom workflow, or a team session on AI tools. Describe it in a sentence and we will quote it in writing.',
  },
  {
    q: 'How does payment work?',
    a: 'Half when the scope is agreed, half at launch, by bank transfer or PayNow. Two rounds of design changes are included, and the first payment is not refundable once work has started. Monthly plans are billed monthly, with a 3-month minimum.',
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
    q: 'How long does it take to go live?',
    a: 'About 4 weeks for Order Online and 6 weeks for Dine-in + Online. Group timelines are set in the scope, usually 8 to 12 weeks. The clock starts once we have your menu, prices, logo and photos, and your HitPay or Stripe account is open. The launch date is written into the scope before work starts.',
  },
  {
    q: 'What does the monthly fee cover?',
    a: 'Hosting, security updates, payment and platform upkeep, bug fixes, and support. Menu, price and hours changes you make yourself, any time. New features or redesigns are quoted separately.',
  },
  {
    q: 'What if something breaks during service?',
    a: 'Message the support contact you get at launch. If online ordering is down, we reply the same day, between 10am and 10pm. Everything else gets a reply within 2 working days. If ordering is ever down, guests can still order at the counter.',
  },
  {
    q: 'Is there a contract, and can I cancel?',
    a: 'The monthly plan has a 3-month minimum, then runs month to month. Cancel any time after that with 30 days of notice. When you leave, you keep your domain, your payment account and an export of your menu, orders and customers.',
  },
  {
    q: 'What is the kitchen screen?',
    a: 'A tablet in the kitchen that replaces paper tickets. Every order, from a table QR code, pickup or delivery, appears as a ticket with the table number or pickup name, each item, its options and any notes. Cooks tap a ticket to start it and tap again when it is ready, and the guest sees it is ready on their order page. A ticket changes colour when it has waited too long, and the dashboard records how long orders take. Order Online has the simpler version: new orders pop up on a phone or tablet with a sound alert, without tickets or timers.',
  },
  {
    q: 'Do I need to buy any hardware?',
    a: 'No special hardware. New orders and the kitchen screen run in a browser on any phone or tablet you already have. Receipt printers can be added on Dine-in and Group, quoted separately.',
  },
  {
    q: 'How does payment for the setup work?',
    a: 'Half when the scope is agreed, half at launch, by bank transfer or PayNow. The setup includes two rounds of design changes. The first payment is not refundable once work has started.',
  },
];
