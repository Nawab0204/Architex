export const SITE = {
  brandName: 'ARCHITEX',
  domain: 'raarchitex.com',
  tagline: 'Architecture · Design · Engineering',
  intro:
    'ARCHITEX provides residential architectural services for UK homeowners, from initial consultation and concept design to planning, technical drawings and Building Regulations.',
  contact: {
    email: 'studio@architex.co.uk',
    phoneDisplay: '0121 285 4140',
    phoneHref: 'tel:01212854140',
    whatsappNumber: '441212854140',
    whatsappHref:
      'https://wa.me/441212854140?text=Hello%20ARCHITEX%2C%20I%20would%20like%20to%20book%20a%20consultation%20to%20discuss%20my%20project.',
    addressLine1: 'Victoria House, 114–116 Colmore Row',
    addressLine2: 'Birmingham B3 3BD, United Kingdom',
    hours: [
      { days: 'Monday to Friday', time: '08:30 – 17:30' },
      { days: 'Saturday', time: 'By appointment' },
      { days: 'Sunday and Bank Holidays', time: 'Closed' },
    ],
  },
  madeBy: {
    label: 'Botlytices',
    href: 'https://botlytices.com/',
  },
  navLinks: [
    {
      label: 'Services',
      href: '/services',
      children: [
        { label: 'Architecture & Design', href: '/services/architecture-and-design' },
        { label: 'Planning & Permissions', href: '/services/planning-and-permissions' },
        { label: 'Technical Design', href: '/services/technical-design' },
      ],
    },
    { label: 'Projects', href: '/projects' },
    { label: 'Studio', href: '/studio' },
    { label: 'Contact', href: '/contact' },
  ],
  copyrightYear: 2026,
} as const;
