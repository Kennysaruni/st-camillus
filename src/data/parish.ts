export interface NavLink {
  label: string;
  path: string;
}

export interface PortalCard {
  title: string;
  description: string;
  linkLabel: string;
  href: string;
}

export const PARISH_INFO = {
  name: 'St. Camillus de Lellis Catholic Church',
  shortName: 'St. Camillus',
  locationShort: 'Karuguru, Ruiru',
  email: 'stcamilluskaruguru@gmail.com',
  phone: '+254 708 200 111',
  addressShort: 'Next to Royal Brain School, Karuguru, Ruiru, Kenya.',
  addressLocation: 'Karuguru, Ruiru, next to Royal Brain School',
  parentParish: "St. Peter's Catholic Parish, Kwihota",
  landParcels: 'Ruiru Kiu Block 2/4512 & 2/4513',
  localLead: 'Rev. Fr. Dominic Mwanzia (MI)',
  stats: [
    { label: 'FAMILIES', value: '200+' },
    { label: 'MEMBERS', value: '600+' },
    { label: 'JUMUIYAS', value: '11' },
  ],
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', path: '/' },
  { label: 'History', path: '/history' },
  { label: 'Leadership', path: '/leadership' },
  { label: 'Ministries', path: '/ministries' },
  { label: 'Readings', path: '/readings' },
  { label: 'Matangazo', path: '/matangazo' },
  { label: 'Schedule', path: '/schedule' },
  { label: 'Giving', path: '/giving' },
  { label: 'Strategic Plan', path: '/strategic' },
];

export const HOME_PORTAL_CARDS: PortalCard[] = [
  {
    title: 'Liturgy & Sacraments',
    description:
      'Find Sunday Mass hours, Saturday confession schedules, baptism preparations, and catechism class times.',
    linkLabel: 'View Timings & Contact →',
    href: '/schedule',
  },
  {
    title: 'Daily Readings',
    description:
      'Feed on the Word of God daily with scripture readings and reflections aligned with the Catholic liturgical calendar.',
    linkLabel: "Read Today's Word →",
    href: '/readings',
  },
  {
    title: 'Matangazo (News)',
    description:
      'Access weekly announcements read at Sunday Mass, parish updates, development notices, and weekly bulletins.',
    linkLabel: 'Weekly Announcements →',
    href: '/matangazo',
  },
  {
    title: 'Groups & Jumuiyas',
    description:
      'Connect with Catholic Men (CMA), Catholic Women (CWA), youth groups, choir, and our 11 Small Christian Communities.',
    linkLabel: 'Discover Ministries →',
    href: '/ministries',
  },
  {
    title: 'Stewardship & Vision',
    description:
      'Support our development projects (tiling, drainage, CCTV) and view our 5-Year Strategic Plan (2026–2031).',
    linkLabel: 'Support & Stewardship →',
    href: '/giving',
  },
];
