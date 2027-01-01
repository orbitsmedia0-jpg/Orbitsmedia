export interface PillarItem {
  title: string;
  description: string;
}

export interface ServiceItem {
  index: string;
  title: string;
  description: string;
}

export interface CreatorProfile {
  id: string;
  name: string;
  handle: string;
  instagramUrl: string | null;
  niche: 'Education';
  avatar: string;
  followers: string;
  followersSort: number;
  avgReelViews: string;
  avgReelViewsSort: number;
  engagementRate: string;
  audienceLocation: string;
  audienceAge: string;
}

export interface StrategyStep {
  number: string;
  title: string;
  description: string;
}

export interface FounderProfile {
  name: string;
  role: string;
  image: string;
}

export const ABOUT_PILLARS: PillarItem[] = [
  {
    title: 'What we do',
    description:
      'We bring brands and creators together to develop meaningful collaborations, impactful campaigns and strategies that go beyond ordinary promotions.',
  },
  {
    title: 'Our vision',
    description:
      'To become a globally recognised influencer marketing agency, known for creativity, performance and long-term partnerships.',
  },
  {
    title: 'Our mission',
    description:
      'To match brands with the right creators and deliver campaigns with clear goals, original content and measurable results.',
  },
  {
    title: 'What makes us different',
    description:
      'We combine creativity, strategic thinking and a growth-driven mindset, and choose creators for audience fit over follower count.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    index: '01',
    title: 'Influencer discovery and selection',
    description: 'Creators whose audience, content and values suit your brand.',
  },
  {
    index: '02',
    title: 'Brand-influencer collaborations',
    description: "Partnerships that feel natural to a creator's followers.",
  },
  {
    index: '03',
    title: 'Campaign planning and execution',
    description: 'Goals, timelines and content plans, managed until every post is live.',
  },
  {
    index: '04',
    title: 'Promotional reels and videos',
    description: "Short videos that show your product in a creator's own voice.",
  },
  {
    index: '05',
    title: 'Influencer negotiations',
    description: 'Fees, deliverables, timelines and usage rights agreed for you.',
  },
  {
    index: '06',
    title: 'Campaign performance reporting',
    description: 'Clear reports on reach, engagement and what to improve.',
  },
];

export const CREATORS: CreatorProfile[] = [
  {
    id: 'rohit-gupta',
    name: 'Rohit Gupta',
    handle: '@_rohiit_iit',
    instagramUrl: 'https://www.instagram.com/_rohiit_iit/',
    niche: 'Education',
    avatar: '/assets/orbits/creator-20.jpg',
    followers: '3,100',
    followersSort: 3100,
    avgReelViews: '15K',
    avgReelViewsSort: 15000,
    engagementRate: '107%',
    audienceLocation: 'All over India',
    audienceAge: '15–20',
  },
  {
    id: 'anushka',
    name: 'Anushka',
    handle: '@tiwarianushkaaaa',
    instagramUrl: 'https://www.instagram.com/tiwarianushkaaaa/',
    niche: 'Education',
    avatar: '/assets/orbits/creator-22.jpg',
    followers: '1,300',
    followersSort: 1300,
    avgReelViews: '15K',
    avgReelViewsSort: 15000,
    engagementRate: '4.0–4.5%',
    audienceLocation: 'India',
    audienceAge: '18–24',
  },
  {
    id: 'pragati-bhardwaj',
    name: 'Pragati Bhardwaj',
    handle: '@pragati.bhardwaj11',
    instagramUrl: 'https://www.instagram.com/pragati.bhardwaj11/',
    niche: 'Education',
    avatar: '/assets/orbits/creator-28.jpg',
    followers: '1,010',
    followersSort: 1010,
    avgReelViews: '10,000–15,000',
    avgReelViewsSort: 12500,
    engagementRate: '7–8%',
    audienceLocation: 'India 94.8%',
    audienceAge: '18–24',
  },
  {
    id: 'awez-saifi',
    name: 'Awez Saifi',
    handle: '@Studywithawexyz',
    instagramUrl: 'https://www.instagram.com/Studywithawexyz/',
    niche: 'Education',
    avatar: '/assets/orbits/creator-29.jpg',
    followers: '400K',
    followersSort: 400000,
    avgReelViews: '300K–400K',
    avgReelViewsSort: 350000,
    engagementRate: 'To be confirmed',
    audienceLocation: 'India',
    audienceAge: '18–25',
  },
  {
    id: 'ripudaman-singh',
    name: 'Ripudaman Singh',
    handle: 'Ripudaman Siingh',
    instagramUrl: null,
    niche: 'Education',
    avatar: '/assets/orbits/creator-30.jpg',
    followers: '62,700',
    followersSort: 62700,
    avgReelViews: '60,000',
    avgReelViewsSort: 60000,
    engagementRate: 'To be confirmed',
    audienceLocation: 'India',
    audienceAge: 'Teenagers and parents',
  },
  {
    id: 'abhinav-batra',
    name: 'Abhinav Batra',
    handle: '@MathsWithAbhinav',
    instagramUrl: 'https://www.instagram.com/MathsWithAbhinav/',
    niche: 'Education',
    avatar: '/assets/orbits/creator-31.jpg',
    followers: '78,000',
    followersSort: 78000,
    avgReelViews: '100K',
    avgReelViewsSort: 100000,
    engagementRate: 'To be confirmed',
    audienceLocation: 'Haryana',
    audienceAge: '16–24',
  },
  {
    id: 'sahil-gohri',
    name: 'Sahil Gohri',
    handle: '@Crackrank',
    instagramUrl: 'https://www.instagram.com/Crackrank/',
    niche: 'Education',
    avatar: '/assets/orbits/creator-39.jpg',
    followers: '61,000',
    followersSort: 61000,
    avgReelViews: '40,000',
    avgReelViewsSort: 40000,
    engagementRate: 'To be confirmed',
    audienceLocation: 'India: Delhi, Bangalore, Mumbai, Nagpur',
    audienceAge: '18–24: 40%',
  },
  {
    id: 'sahil-hatnagar',
    name: 'Sahil Hatnagar',
    handle: 'Sahil unfiltered',
    instagramUrl: null,
    niche: 'Education',
    avatar: '/assets/orbits/creator-40.jpg',
    followers: '17K',
    followersSort: 17000,
    avgReelViews: '10K',
    avgReelViewsSort: 10000,
    engagementRate: '0.75',
    audienceLocation: 'Mostly India (97%)',
    audienceAge: '18–24: 35.1%, 13–17: 23.5%, 25–34: 19.2%; mostly men',
  },
  {
    id: 'pooja-prusty',
    name: 'Pooja Prusty',
    handle: '@puja_rants',
    instagramUrl: 'https://www.instagram.com/puja_rants/',
    niche: 'Education',
    avatar: '/assets/orbits/creator-41.jpg',
    followers: '33,789',
    followersSort: 33789,
    avgReelViews: '150K',
    avgReelViewsSort: 150000,
    engagementRate: '120%',
    audienceLocation: 'India',
    audienceAge: '18–25',
  },
  {
    id: 'shweta-arora',
    name: 'Shweta Arora',
    handle: '@iit_shwetaaa28',
    instagramUrl: 'https://www.instagram.com/iit_shwetaaa28/',
    niche: 'Education',
    avatar: '/assets/orbits/creator-42.jpg',
    followers: '31K',
    followersSort: 31000,
    avgReelViews: '20K',
    avgReelViewsSort: 20000,
    engagementRate: '75%',
    audienceLocation: 'Dhanbad, Delhi, Bangalore, Patna',
    audienceAge: '18–24',
  },
  {
    id: 'laksh-dhawan',
    name: 'Laksh Dhawan',
    handle: '@lakshwise',
    instagramUrl: 'https://www.instagram.com/lakshwise/',
    niche: 'Education',
    avatar: '/assets/orbits/creator-43.jpg',
    followers: '410',
    followersSort: 410,
    avgReelViews: '5–6K',
    avgReelViewsSort: 5500,
    engagementRate: 'To be confirmed',
    audienceLocation: 'India, mostly Delhi',
    audienceAge: '18–22',
  },
  {
    id: 'komal-kasaudhan',
    name: 'Komal Kasaudhan',
    handle: '@blush_komal',
    instagramUrl: 'https://www.instagram.com/blush_komal/',
    niche: 'Education',
    avatar: '/assets/orbits/creator-44.jpg',
    followers: '3,025',
    followersSort: 3025,
    avgReelViews: '5–10K',
    avgReelViewsSort: 7500,
    engagementRate: '4–5%',
    audienceLocation: 'India (98.6%), USA, Pakistan',
    audienceAge: '16–24: 43.5%, 25–34: 39.7%, 35–44: 10.2%',
  },
  {
    id: 'ankit-gupta',
    name: 'Ankit Gupta',
    handle: '@ankityappa',
    instagramUrl: 'https://www.instagram.com/ankityappa/',
    niche: 'Education',
    avatar: '/assets/orbits/creator-50.jpg',
    followers: '4,300+',
    followersSort: 4300,
    avgReelViews: '50–70K',
    avgReelViewsSort: 60000,
    engagementRate: '70%',
    audienceLocation: 'Bihar, Delhi, UP',
    audienceAge: '18–25',
  },
  {
    id: 'dheeraj-mourya',
    name: 'Dheeraj Mourya',
    handle: '@_dheeraj_mourya',
    instagramUrl: 'https://www.instagram.com/_dheeraj_mourya/',
    niche: 'Education',
    avatar: '/assets/orbits/creator-51.jpg',
    followers: '125K',
    followersSort: 125000,
    avgReelViews: '30K',
    avgReelViewsSort: 30000,
    engagementRate: 'To be confirmed',
    audienceLocation: 'Delhi, Mumbai, Ahmedabad',
    audienceAge: '18–24',
  },
];

export const STRATEGY_STEPS: StrategyStep[] = [
  {
    number: '1',
    title: 'Understanding brand requirements',
    description: 'Your product, audience, goals, budget and timeline.',
  },
  {
    number: '2',
    title: 'Selecting suitable influencers',
    description: 'A shortlist by audience fit, niche and engagement, approved by you.',
  },
  {
    number: '3',
    title: 'Script and content approval',
    description: 'Creators draft, you review before anything goes live.',
  },
  {
    number: '4',
    title: 'Promotional content publishing',
    description: 'Posted on an agreed schedule, with paid partnerships disclosed.',
  },
  {
    number: '5',
    title: 'Performance tracking',
    description: 'Reach, views, engagement and clicks, followed by a report.',
  },
];

export const WHY_CHOOSE_US: PillarItem[] = [
  {
    title: 'Relevant influencer network',
    description: 'Creators matched to your category.',
  },
  {
    title: 'Targeted audience reach',
    description: 'Campaigns aimed at people likely to care about your product.',
  },
  {
    title: 'Professional coordination',
    description: 'We handle briefs, schedules and follow-ups.',
  },
  {
    title: 'End-to-end campaign management',
    description: 'One team from first brief to final report.',
  },
  {
    title: 'Transparent communication',
    description: 'Regular updates on progress, costs and results.',
  },
];

export const CONTACT_INFO = {
  email: 'business@orbitsmedia.in',
  whatsappPrimary: {
    display: '+91 88199 12145',
    href: 'https://wa.me/918819912145',
    raw: '918819912145',
  },
  whatsappSecondary: {
    display: '+91 62658 20277',
    href: 'https://wa.me/916265820277',
    raw: '916265820277',
  },
  instagram: {
    display: '@orbitsmedia.in',
    href: 'https://www.instagram.com/orbitsmedia.in',
  },
  website: {
    display: 'orbitsmedia.in',
    href: 'https://orbitsmedia.in/',
  },
};

export const FOUNDERS: FounderProfile[] = [
  {
    name: 'Rudraksh Bhargava',
    role: 'Co-founder. Strategy, growth and brand development.',
    image: '/assets/orbits/founder-1.png',
  },
  {
    name: 'Darsheel Jain',
    role: 'Co-founder. Creativity, marketing and operations.',
    image: '/assets/orbits/founder-2.png',
  },
];
