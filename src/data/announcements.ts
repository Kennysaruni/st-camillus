export type AnnouncementCategory =
  | 'Liturgy'
  | 'Development'
  | 'Jumuiya'
  | 'Groups'
  | 'General';

export interface Announcement {
  id: string;
  category: AnnouncementCategory;
  title: string;
  date: string;
  content: string;
  speaker?: string;
}

export interface BulletinArchive {
  date: string;
  size: string;
}

export const ANNOUNCEMENT_CATEGORIES: readonly ('ALL' | AnnouncementCategory)[] = [
  'ALL',
  'Liturgy',
  'Development',
  'Jumuiya',
  'Groups',
  'General',
];

export const ANNOUNCEMENTS: Announcement[] = [
  {
    id: '1',
    category: 'Development',
    title: 'Perimeter Wall & Compound Drainage Construction',
    date: 'Sunday, June 7, 2026',
    content:
      'In line with KRA 2 (Land and Church Development) of our Strategic Plan 2026-2031, construction of the perimeter security wall and compound drainage protection begins this week. Christians are encouraged to continue contributing to the Building & Development Fund to settle recurrent building costs.',
    speaker: 'LPC Development Committee',
  },
  {
    id: '2',
    category: 'Liturgy',
    title: 'Saturday Catechism & Sacramental Classes',
    date: 'Sunday, June 7, 2026',
    content:
      'Registration is open for baptismal preparation, First Holy Communion, Confirmation, and wedding catechism classes. Classes take place every Saturday at 9:00 AM at the PMC Hall under the guidance of our Parish Catechist.',
    speaker: 'Parish Catechist',
  },
  {
    id: '3',
    category: 'Groups',
    title: 'Altar Servers Weekly Rehearsals & Recruiting',
    date: 'Sunday, June 7, 2026',
    content:
      'The Altar Servers ministry is recruiting new boys and girls who have received First Holy Communion. Rehearsals and training on liturgical assistance take place every Saturday at 10:00 AM. 26 albs are ready in the vestry.',
    speaker: 'Altar Servers Coordinator',
  },
  {
    id: '4',
    category: 'Jumuiya',
    title: 'Jumuiya Mass Animation & Cleaning Rota',
    date: 'Sunday, June 7, 2026',
    content:
      'Next Sunday, June 14, Mass will be animated by St. Augustine of Hippo Jumuiya. Members of St. Augustine are requested to lead the readings and offertory. St. Leo the Great Jumuiya will be responsible for sanctuary cleaning on Saturday afternoon.',
    speaker: 'LPC Secretary',
  },
  {
    id: '5',
    category: 'Groups',
    title: 'CMA & CWA Joint Strategic Planning Meeting',
    date: 'Sunday, June 7, 2026',
    content:
      'The Catholic Men Association (CMA) and Catholic Women Association (CWA) will hold a joint meeting immediately after Mass in the PMC Hall. The agenda is the mobilization strategy for the KShs 70,000,000 adjacent land acquisition project.',
    speaker: 'Moderator / ExCo',
  },
  {
    id: '6',
    category: 'General',
    title: 'Settlement of Archdiocesan Obligations',
    date: 'Sunday, June 7, 2026',
    content:
      'We thank all parishioners for their continued support. We remind our families that we have an outstanding obligation of KShs 2,300,000 to the Archdiocese of Nairobi. Monthly family tokens can be submitted via the Parish Obligations Fund.',
    speaker: 'Church Treasurer',
  },
];

export const PAST_BULLETINS: BulletinArchive[] = [
  { date: 'Sunday, May 31, 2026', size: '1.2 MB' },
  { date: 'Sunday, May 24, 2026', size: '1.1 MB' },
  { date: 'Sunday, May 17, 2026', size: '1.4 MB' },
  { date: 'Sunday, May 10, 2026', size: '1.2 MB' },
];
