export type Agent = {
  id: string
  name: string
  role: string
  phone: string
  email: string
  bio: string
  image: string
}

export const agents: Agent[] = [
  {
    id: 'daniel-morgan',
    name: 'Daniel Morgan',
    role: 'Managing Director',
    phone: '+1 (555) 246-7890',
    email: 'daniel@horizonproperties.com',
    bio: 'Daniel founded Horizon in 2004 after a decade in architecture and development. He leads the firm’s private client practice and advises on long-term portfolio strategy.',
    image: 'photo-1560250097-0b93528c311a',
  },
  {
    id: 'olivia-carter',
    name: 'Olivia Carter',
    role: 'Luxury Property Advisor',
    phone: '+1 (555) 246-7891',
    email: 'olivia@horizonproperties.com',
    bio: 'Olivia represents buyers and sellers across coastal California, with a reputation for discretion and an instinct for architecture that will hold its value.',
    image: 'photo-1573496359142-b8d87734a5a2',
  },
  {
    id: 'james-wilson',
    name: 'James Wilson',
    role: 'Investment Consultant',
    phone: '+1 (555) 246-7892',
    email: 'james@horizonproperties.com',
    bio: 'James works with families and funds on income-producing property, underwriting every acquisition with the same discipline he applies to his own portfolio.',
    image: 'photo-1519085360753-af0119f7cbe7',
  },
  {
    id: 'sophia-bennett',
    name: 'Sophia Bennett',
    role: 'Senior Property Specialist',
    phone: '+1 (555) 246-7893',
    email: 'sophia@horizonproperties.com',
    bio: 'Sophia guides clients through the detail of a purchase — from first viewing to closing — and is known for her calm, exacting approach to negotiation.',
    image: 'photo-1580489944761-15a19d654956',
  },
]

export type Service = {
  number: string
  title: string
  summary: string
  detail: string
}

export const services: Service[] = [
  {
    number: '01',
    title: 'Luxury Home Sales',
    summary: 'Representation for exceptional homes, from first viewing to final signature.',
    detail:
      'We represent a small number of properties at any time, allowing each home to be positioned, photographed and introduced with real care. Our advisors handle valuation, private previews and negotiation with equal discretion.',
  },
  {
    number: '02',
    title: 'Property Investment',
    summary: 'Income-producing assets selected for enduring value.',
    detail:
      'From single residences to small portfolios, we underwrite each opportunity on fundamentals — location, yield, holding cost and exit — and stay involved through acquisition and management.',
  },
  {
    number: '03',
    title: 'Property Marketing',
    summary: 'Editorial campaigns that present architecture as it deserves.',
    detail:
      'Architectural photography, film and considered copy, placed with the right publications and introduced to our private buyer network. Every campaign is built around the character of the property.',
  },
  {
    number: '04',
    title: 'Real Estate Advisory',
    summary: 'Independent counsel on buying, holding and selling.',
    detail:
      'A confidential advisory service for clients weighing a move, a restructure or a long-term hold. We provide market context, comparative analysis and a clear recommendation — with no agenda beyond the client’s.',
  },
  {
    number: '05',
    title: 'Property Valuation',
    summary: 'Precise, evidence-led appraisals for private owners.',
    detail:
      'Detailed appraisals grounded in comparable sales, replacement cost and current demand, prepared for owners, trustees and lenders who need a defensible number.',
  },
  {
    number: '06',
    title: 'Relocation Services',
    summary: 'A single point of contact for a seamless move.',
    detail:
      'Neighbourhood guidance, school introductions, legal and tax coordination, and the practical details of settling in — arranged quietly and on your timeline.',
  },
]

export type Pillar = {
  title: string
  text: string
}

export const pillars: Pillar[] = [
  {
    title: 'Curated Portfolio',
    text: 'A deliberately small collection of homes and investments, each selected on architecture, location and long-term value.',
  },
  {
    title: 'Discreet Advisory',
    text: 'Private previews, confidential negotiations and counsel that puts your interests ahead of the transaction.',
  },
  {
    title: 'End-to-End Service',
    text: 'From first conversation to keys in hand — valuation, legal coordination, finance and relocation handled in one place.',
  },
]

export const stats = [
  { value: '18', label: 'Years of Expertise' },
  { value: '1,200+', label: 'Homes Placed' },
  { value: '$2.4B', label: 'Portfolio Value' },
  { value: '98%', label: 'Client Retention' },
]

export const values = [
  {
    title: 'Integrity',
    text: 'We give the same advice we would give our own family — including when it is not to buy.',
  },
  {
    title: 'Transparency',
    text: 'Clear fees, honest valuations and full disclosure at every stage of the transaction.',
  },
  {
    title: 'Client Satisfaction',
    text: 'Most of our work comes from referral. We measure success by relationships, not closings.',
  },
]

export const processSteps = [
  {
    number: '01',
    title: 'Conversation',
    text: 'We begin with your brief — the life you are planning, the numbers that matter and the timeline you have in mind.',
  },
  {
    number: '02',
    title: 'Curation',
    text: 'A short, considered selection of properties and opportunities, presented privately with full context.',
  },
  {
    number: '03',
    title: 'Completion',
    text: 'Negotiation, due diligence and coordination through to completion — handled by one advisor throughout.',
  },
]

export const site = {
  phone: '+1 (555) 246-7890',
  phoneHref: 'tel:+15552467890',
  email: 'hello@horizonproperties.com',
  address: '18 Meridian Row, Austin, TX 78701',
  hours: 'Monday – Friday, 9am – 6pm',
  social: {
    instagram: 'https://www.instagram.com',
    linkedin: 'https://www.linkedin.com',
    facebook: 'https://www.facebook.com',
  },
}

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Properties', to: '/properties' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Team', to: '/team' },
  { label: 'Contact', to: '/contact' },
]
