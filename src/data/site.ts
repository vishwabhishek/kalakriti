// Central content configuration for Kalakriti Talks.
// Toggle `comingSoonMode: true` to serve the Coming Soon launch screen at `/`.

export type Episode = {
  slug: string;
  number: string;
  title: string;
  duration: string;
  durationSeconds: number;
  category: 'Entrepreneurship' | 'Personal Growth' | 'Mindset' | 'Creativity' | 'Life Stories';
  summary: string;
  guest: {
    name: string;
    role: string;
    bio: string;
  };
  publishedAt: string;
  image: string;
  imageAlt: string;
  audioUrl?: string;
  keyTakeaways: string[];
  chapters: { time: string; title: string }[];
  placeholder?: boolean;
};

export type BlogPost = {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  excerpt: string;
  episodeRef: string;
  body: string[];
  placeholder?: boolean;
};

export const site = {
  name: 'Kalakriti Talks',
  tagline: 'Where Minds Meet.',
  subTagline: 'Real Conversations. Fresh Perspectives.',
  url: 'https://kalakrititalks.com',
  description:
    'Kalakriti Talks is a platform for real conversations, fresh perspectives, and stories that inspire. Listen. Learn. Grow.',
  comingSoonMode: false,
  contact: {
    email: 'hello@kalakrititalks.com',
    phone: '+91 12345 67890',
    location: 'India',
  },
  navLinks: [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about' },
    { label: 'Episodes', href: '/episodes' },
    { label: 'Topics', href: '/topics' },
    { label: 'Guests', href: '/guests' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' },
  ],
  quickLinks: [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about' },
    { label: 'Episodes', href: '/episodes' },
    { label: 'Guests', href: '/guests' },
    { label: 'Contact', href: '/contact' },
  ],
  categories: [
    'Entrepreneurship',
    'Personal Growth',
    'Mindset',
    'Creativity',
    'Life Stories',
  ] as const,
  socials: [
    { id: 'instagram', label: 'Instagram', href: 'https://instagram.com' },
    { id: 'twitter', label: 'Twitter', href: 'https://x.com' },
    { id: 'linkedin', label: 'LinkedIn', href: 'https://linkedin.com' },
    { id: 'youtube', label: 'YouTube', href: 'https://youtube.com' },
  ],
  hero: {
    titleLine1: 'Where',
    titleLine2: 'Minds Meet.',
    description:
      'Kalakriti Talks is a platform for real conversations, fresh perspectives, and stories that inspire. Listen. Learn. Grow.',
    primaryCta: 'Listen Now',
    secondaryCta: 'Explore Episodes',
    studioImage: '/images/hero-studio.jpg',
    studioImageAlt:
      'Kalakriti Talks podcast studio condenser microphone, headphones, and branded royal blue mug',
  },
  about: {
    headingLine1: 'ABOUT',
    headingLine2: 'KALAKRITI TALKS',
    description:
      'We bring together thinkers, creators, entrepreneurs, and changemakers from different walks of life to share ideas that matter.',
    cta: 'Know More About Us',
    pillars: [
      {
        id: 'conversations',
        title: 'Meaningful Conversations',
        description: 'Deep talks with inspiring people.',
      },
      {
        id: 'perspectives',
        title: 'Diverse Perspectives',
        description: 'Different voices, one platform.',
      },
      {
        id: 'ideas',
        title: 'Ideas That Inspire',
        description: 'Stories and insights that spark change.',
      },
      {
        id: 'everywhere',
        title: 'Available Everywhere',
        description: 'Listen on your favorite platforms.',
      },
    ],
  },
  featured: {
    headingLine1: 'FEATURED',
    headingLine2: 'EPISODES',
    description: 'Real stories. Raw conversations. Timeless lessons.',
    cta: 'View All Episodes',
  },
  listenEverywhere: {
    headingLine1: 'LISTEN',
    headingLine2: 'EVERYWHERE',
    description: 'Tune in on your favorite platforms and never miss an episode.',
    cta: 'View All Platforms',
    primaryPlatforms: [
      {
        id: 'spotify',
        name: 'Spotify',
        href: 'https://open.spotify.com',
        tagline: 'Stream full audio & video episodes',
      },
      {
        id: 'apple',
        name: 'Apple Podcasts',
        href: 'https://podcasts.apple.com',
        tagline: 'Subscribe on iPhone, iPad & Mac',
      },
      {
        id: 'google',
        name: 'Google Podcasts',
        href: 'https://podcasts.google.com',
        tagline: 'Listen directly across Android & web',
      },
      {
        id: 'youtube',
        name: 'YouTube',
        href: 'https://www.youtube.com',
        tagline: 'Watch studio video interviews in 4K',
      },
      {
        id: 'amazon',
        name: 'Amazon Music',
        href: 'https://music.amazon.com/podcasts',
        tagline: 'Ad-free podcast streaming & Alexa',
      },
    ],
    morePlatforms: [
      { name: 'JioSaavn', href: 'https://www.jiosaavn.com', note: 'Popular across India' },
      { name: 'Gaana Podcasts', href: 'https://gaana.com', note: 'Curated audio stories' },
      { name: 'Pocket Casts', href: 'https://pocketcasts.com', note: 'Smart chapters & trim silence' },
      { name: 'Overcast', href: 'https://overcast.fm', note: 'Smart Speed for iOS listeners' },
      { name: 'Castbox', href: 'https://castbox.fm', note: 'Community episode comments' },
      { name: 'RSS Direct Feed', href: '/episodes', note: 'Copy feed for any podcast app' },
    ],
  },
  newsletter: {
    heading: 'STAY CONNECTED',
    description:
      'Subscribe to our newsletter for updates on new episodes, guests and more.',
    placeholder: 'Enter your email',
    cta: 'Subscribe',
  },
  comingSoon: {
    titleTop: 'COMING',
    titleBottom: 'SOON',
    tagline: 'Real Conversations. Fresh Perspectives.',
    accent: 'Stay tuned!',
    description:
      'Kalakriti Talks is almost here with inspiring stories, diverse voices, and ideas that spark change. Something meaningful is on the way.',
    notifyHeading: 'Be the first to know!',
    notifySub: 'Subscribe to get notified when we launch.',
    notifyPlaceholder: 'Enter your email',
    notifyCta: 'Notify Me',
    mobilePill: 'NEW EPISODES. INSPIRING STORIES. MEANINGFUL IMPACT.',
    mobileFollowLabel: 'Follow us and be the first to listen!',
  },
  copyright: '© 2024 Kalakriti Talks. All Rights Reserved.',
};

// Placeholder guests/episodes expand upon the 3 featured episodes shown in the design mockup.
export const episodes: Episode[] = [
  {
    slug: 'the-journey-from-dreams-to-reality',
    number: 'EP. 23',
    title: 'The Journey from Dreams to Reality',
    duration: '45:12',
    durationSeconds: 2712,
    category: 'Entrepreneurship',
    summary: 'An inspiring conversation about passion, struggles and success.',
    guest: {
      name: 'Aarav Mehta',
      role: 'Founder & Product Builder',
      bio: 'Built two design-led consumer brands from a single-room studio into nationwide teams.',
    },
    publishedAt: 'November 28, 2024',
    image: '/images/episodes/ep-23.jpg',
    imageAlt: 'Aarav Mehta speaking into a studio condenser microphone during EP. 23',
    keyTakeaways: [
      'Why early conviction matters more than having a polished five-year plan.',
      'Navigating the quiet valley between initial excitement and repeatable traction.',
      'How to protect creative standards while scaling operations.',
    ],
    chapters: [
      { time: '00:00', title: 'Introduction & early beginnings' },
      { time: '09:40', title: 'The first setback that changed everything' },
      { time: '24:15', title: 'Turning small wins into lasting momentum' },
      { time: '38:05', title: 'Advice for builders starting from zero' },
    ],
    placeholder: true,
  },
  {
    slug: 'building-a-brand-that-matters',
    number: 'EP. 22',
    title: 'Building a Brand That Matters',
    duration: '38:47',
    durationSeconds: 2327,
    category: 'Creativity',
    summary: 'Insights on branding, purpose and staying authentic.',
    guest: {
      name: 'Nandini Kulkarni',
      role: 'Brand Strategist & Creative Director',
      bio: 'Advises independent studios and emerging founders on voice, culture, and visual identity.',
    },
    publishedAt: 'November 14, 2024',
    image: '/images/episodes/ep-22.jpg',
    imageAlt: 'Nandini Kulkarni smiling during a podcast studio conversation in EP. 22',
    keyTakeaways: [
      'Why memorable brands choose a clear point of view instead of chasing everyone.',
      'Storytelling rituals that make customers feel genuinely seen.',
      'Balancing timeless identity craft with fast-moving digital channels.',
    ],
    chapters: [
      { time: '00:00', title: 'What authenticity really means in branding' },
      { time: '11:20', title: 'Finding a brand voice people recognize' },
      { time: '26:50', title: 'When to evolve without losing your soul' },
    ],
    placeholder: true,
  },
  {
    slug: 'mindset-habits-and-personal-growth',
    number: 'EP. 21',
    title: 'Mindset, Habits & Personal Growth',
    duration: '52:19',
    durationSeconds: 3139,
    category: 'Mindset',
    summary: 'Simple habits that can transform your life.',
    guest: {
      name: 'Rohan Deshmukh',
      role: 'Author & Performance Coach',
      bio: 'Researches deliberate daily routines, focus architecture, and sustainable creative output.',
    },
    publishedAt: 'October 31, 2024',
    image: '/images/episodes/ep-21.jpg',
    imageAlt: 'Rohan Deshmukh recording an episode on mindset and habits in EP. 21',
    keyTakeaways: [
      'Designing frictionless morning systems that survive busy weeks.',
      'Why identity shifts sustain habits longer than willpower.',
      'Reframing boredom and stillness as fuel for original thinking.',
    ],
    chapters: [
      { time: '00:00', title: 'Why motivation fades and systems endure' },
      { time: '16:30', title: 'The 20-minute daily reset ritual' },
      { time: '37:10', title: 'Protecting deep focus in noisy feeds' },
    ],
    placeholder: true,
  },
  {
    slug: 'quiet-craft-in-a-loud-world',
    number: 'EP. 20',
    title: 'Quiet Craft in a Loud World',
    duration: '41:08',
    durationSeconds: 2468,
    category: 'Creativity',
    summary: 'Why patience, taste, and depth still outlast overnight trends.',
    guest: {
      name: 'Meera Krishnan',
      role: 'Independent Filmmaker & Editor',
      bio: 'Directs documentary shorts exploring everyday artisans and regional music traditions.',
    },
    publishedAt: 'October 17, 2024',
    image: '/images/episodes/ep-20.jpg',
    imageAlt: 'Studio microphones framed for an intimate podcast conversation in EP. 20',
    keyTakeaways: [
      'Training your eye and ear through deliberate slower observation.',
      'Building a body of work that compounds across years, not algorithm cycles.',
    ],
    chapters: [
      { time: '00:00', title: 'Listening before filming' },
      { time: '19:45', title: 'Editing for emotional truth' },
    ],
    placeholder: true,
  },
  {
    slug: 'rebuilding-after-burnout',
    number: 'EP. 19',
    title: 'Rebuilding Confidence After Burnout',
    duration: '47:34',
    durationSeconds: 2854,
    category: 'Personal Growth',
    summary: 'Honest reflections on slowing down, resetting boundaries, and starting fresh.',
    guest: {
      name: 'Kabir Malhotra',
      role: 'Design Lead & Educator',
      bio: 'Mentors mid-career designers transitioning toward sustainable independent practice.',
    },
    publishedAt: 'October 3, 2024',
    image: '/images/episodes/ep-19.jpg',
    imageAlt: 'Studio recording equipment set up for a deep-dive personal growth talk in EP. 19',
    keyTakeaways: [
      'Early warning signs of chronic exhaustion most builders miss.',
      'Practical steps to rebuild curiosity without guilt.',
    ],
    chapters: [
      { time: '00:00', title: 'Recognizing the crash before it happens' },
      { time: '22:10', title: 'Redefining ambition on your own terms' },
    ],
    placeholder: true,
  },
  {
    slug: 'stories-from-small-town-founders',
    number: 'EP. 18',
    title: 'Stories from Small-Town Founders',
    duration: '49:50',
    durationSeconds: 2990,
    category: 'Life Stories',
    summary: 'How resourcefulness and community shape resilient Indian entrepreneurs.',
    guest: {
      name: 'Priya Nair',
      role: 'Community Builder & Angel Operator',
      bio: 'Backs regional founders building cultural, craft, and education startups outside metros.',
    },
    publishedAt: 'September 19, 2024',
    image: '/images/episodes/ep-18.jpg',
    imageAlt: 'Podcast studio desk during a life-stories conversation in EP. 18',
    keyTakeaways: [
      'Why constraints often sharpen clarity faster than abundant capital.',
      'Creating local ecosystems where first-time founders can thrive.',
    ],
    chapters: [
      { time: '00:00', title: 'Growing up far from startup hubs' },
      { time: '27:00', title: 'Community trust as an unfair advantage' },
    ],
    placeholder: true,
  },
];

export const blogPosts: BlogPost[] = [
  {
    slug: 'why-long-form-conversations-still-matter',
    title: 'Why Long-Form Conversations Still Matter in a Short-Clip Era',
    category: 'Mindset',
    readTime: '4 min read',
    date: 'December 2, 2024',
    episodeRef: 'EP. 23',
    excerpt:
      'When every feed rewards hot takes under 30 seconds, sitting down for 45 unhurried minutes unlocks the nuance where real learning happens.',
    body: [
      'Most public conversations today are optimized for speed. A sharp soundbite travels quickly, yet it rarely captures the doubt, false starts, and patient craft behind real work.',
      'At Kalakriti Talks, our studio rule is simple: ask better follow-up questions and give guests room to finish a complex thought without rushing toward a slogan.',
      'Listeners tell us the moments that stay with them are rarely the rehearsed wins. They are the candid pauses in minute thirty-two when a guest explains what almost made them quit.',
    ],
    placeholder: true,
  },
  {
    slug: 'five-brand-questions-before-you-launch',
    title: 'Five Questions to Answer Before You Design Your Brand',
    category: 'Creativity',
    readTime: '5 min read',
    date: 'November 18, 2024',
    episodeRef: 'EP. 22',
    excerpt:
      'Distilled from our studio conversation with Nandini Kulkarni on clarity, visual restraint, and building trust with your first thousand listeners.',
    body: [
      'Before picking colors or launching campaigns, strong brands get honest about one question: what would feel conspicuously missing if we disappeared tomorrow?',
      'A clear visual system then acts like a good studio room. It removes distraction so the people and ideas inside can carry the energy.',
    ],
    placeholder: true,
  },
  {
    slug: 'designing-a-sustainable-creative-morning',
    title: 'Designing a Sustainable Creative Routine Without Burnout',
    category: 'Personal Growth',
    readTime: '4 min read',
    date: 'November 4, 2024',
    episodeRef: 'EP. 21',
    excerpt:
      'Practical habit cues from Rohan Deshmukh on protecting your best thinking hours before opening notifications.',
    body: [
      'High-output creators rarely rely on heroic bursts of discipline. Instead, they shrink the distance between waking up and doing one small meaningful piece of work.',
      'Start with twenty distraction-free minutes dedicated to your own curiosity before reacting to anyone else’s inbox.',
    ],
    placeholder: true,
  },
];
