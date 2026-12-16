import {
  Heart,
  Music,
  ShieldCheck,
  Smile,
  Sparkles,
  Users,
  type LucideIcon,
} from 'lucide-react';

import serversImg from '../assets/Alter Servers.jpeg';
import choirImg from '../assets/Choir.jpeg';
import cmaImg from '../assets/CMA1.jpeg';
import cwaImg from '../assets/CWA.jpeg';
import mymImg from '../assets/MYM Current Group.jpeg';
import pmcImg from '../assets/PMC.jpeg';
import singlesImg from '../assets/Singles for Christ.jpeg';
import welfareImg from '../assets/Welfare.jpeg';

export interface MinistryGroup {
  id: string;
  name: string;
  count: string;
  icon: LucideIcon;
  image: string;
  desc: string;
}

export const MINISTRY_GROUPS: MinistryGroup[] = [
  {
    id: 'choir',
    name: 'St. Michael the Archangel Choir',
    count: '35 Members',
    icon: Music,
    image: choirImg,
    desc: 'The musical heart of St. Camillus Catholic Church. The choir leads the congregation in worship through a vibrant blend of Swahili hymns, traditional Catholic music, and contemporary praise—bringing joy, reverence, and deep spiritual engagement to every Sunday Mass and parish celebration.',
  },
  {
    id: 'cwa',
    name: 'Catholic Women Association (CWA)',
    count: '66 Members',
    icon: Heart,
    image: cwaImg,
    desc: 'A pillar of faith, fellowship, and charity. The CWA unites women in prayer, mutual accompaniment, and active service. They play a primary role in nurturing family values, supporting parish projects, and advancing the spiritual formation of women in the community.',
  },
  {
    id: 'cma',
    name: 'Catholic Men Association (CMA)',
    count: '67 Members',
    icon: ShieldCheck,
    image: cmaImg,
    desc: 'Brings together the men of St. Camillus in a brotherhood of faith, accountability, and service. The CMA model Christian values in families and community life, actively contributing to church projects, land development, and mobilization of building resources.',
  },
  {
    id: 'pmc',
    name: 'Pontifical Missionary Children (PMC)',
    count: '120 Children',
    icon: Smile,
    image: pmcImg,
    desc: 'One of our largest and most vibrant groups. PMC forms children in the Catholic faith through Saturday catechism, mission awareness, joyful assemblies, and charity. A dedicated PMC Hall was built on the church grounds to serve this crucial ministry.',
  },
  {
    id: 'servers',
    name: 'Altar Servers',
    count: 'Active Ministry (26 Albs)',
    icon: Sparkles,
    image: serversImg,
    desc: 'Visible ministers at every Sunday liturgy, assisting the priest at the altar with reverence, focus, and devotion. Formed in the meaning of the sacraments, they represent youthful dedication to sacred worship.',
  },
  {
    id: 'welfare',
    name: 'Social Welfare Program',
    count: '100+ Members',
    icon: Users,
    image: welfareImg,
    desc: 'Living out the spirit of St. Camillus by bringing practical care and compassion to those in need. Drawn from all Jumuiyas, the welfare program provides financial, emotional, and social support to families during bereavement, illness, and periods of hardship.',
  },
  {
    id: 'mym',
    name: 'Missionary Youth Movement (MYM)',
    count: '35 Members',
    icon: Users,
    image: mymImg,
    desc: 'Empowers young people (including Youth Serving Christ / YSC - 23 members) to be active witnesses of the Gospel in schools, workplaces, and neighborhoods. Channels youth energy into mission outreaches, retreat weekends, and leadership development.',
  },
  {
    id: 'singles',
    name: 'Singles & Couples for Christ',
    count: '15 Singles / 20 Couples',
    icon: Heart,
    image: singlesImg,
    desc: 'Provides structured faith communities for unmarried parishioners and married couples. Focuses on vocational discernment, strengthening Christian marriages, shared scripture reflection, and mutual fellowship to build resilient Catholic families.',
  },
];

export const JUMUIYAS: string[] = [
  'St. Vincent De Paul',
  'St. Augustine of Hippo',
  'St. Ignatius of Loyola',
  'St. Leo the Great',
  'St. John Vianney',
  'St. Faustina (Kowalska)',
  'St. Jane Frances (de Chantal)',
  'St. Rose of Lima',
  'St. Ann & Joachim',
  'St. Ambrose of Milan',
  'St. Bonaventure',
];
