/**
 * All personal content on the site lives in this file.
 * The page title and description are in src/index.html.
 */

/** One side of Jane's working life, shown on Home beside a photo. */
export interface WorkStory {
  title: string;
  text: string;
  image: string;
  imageAlt: string;
}

/** A milestone in the "growing up together" photos on Home, oldest first. */
export interface Milestone {
  year: string;
  title: string;
  text: string;
  image: string;
  imageAlt: string;
}

export interface Profile {
  name: string;
  jobTitle: string;
  intro: string;
  location: string;
  /** Used by the hero button and the footer. */
  linkedin: string;
  /** Path to an image in the public/ folder. It fills the hero behind the text. */
  photo: string;
  work: WorkStory[];
  credentials: string[];
  growing: {
    title: string;
    text: string;
    milestones: Milestone[];
    quote: string;
    articleUrl: string;
  };
  offTheClock: { text: string; image: string; imageAlt: string };
}

export interface Entry {
  title: string;
  /** Short detail shown with the title, such as a date, role or running time. */
  detail: string;
  summary: string;
  /** Leave out if there is nothing to link to. */
  url?: string;
  /** Path to an image in the public/ folder. Shown on the Travel and Vlogs pages only. */
  image?: string;
}

/** The pages in the header besides Home, which is built from PROFILE. */
export interface SitePage {
  /** Address of the page, for example 'travel' for /travel. */
  path: string;
  title: string;
  intro: string;
  /** Hero image in the public/ folder. */
  image: string;
  layout: 'list' | 'photos' | 'videos';
  entries: Entry[];
  /** Extra entries shown as plain rows, without images, under the main ones. */
  more?: { title: string; entries: Entry[] };
}

export const PROFILE: Profile = {
  name: 'Jane Hao',
  jobTitle: 'CFO, board director and proud mum',
  intro:
    'I have built a career in finance and governance across four countries, and grown up alongside my two boys on the way.',
  location: 'Sydney',
  linkedin: 'https://www.linkedin.com/in/6janehao/',
  photo: 'images/hero-home.jpg',
  work: [
    {
      title: 'Leading finance',
      text: 'I am CFO of Cryosite, an ASX-listed life sciences company. Much of the work sits beyond the numbers: navigating risk, balancing stakeholders and making decisions that matter to people.',
      image: 'images/home-cfo.jpg',
      imageAlt: 'Jane with four colleagues at the Cryosite conference stand',
    },
    {
      title: 'Serving on boards',
      text: 'I am a Non-Executive Director and chair the Audit & Finance Committee at Community Connections Australia, which supports people living with disability.',
      image: 'images/home-boardroom.jpg',
      imageAlt: 'Jane speaking at a boardroom table',
    },
    {
      title: 'Sharing what I learn',
      text: 'I speak, teach and mentor in English and Chinese, on professional growth, women in leadership and leading across cultures. I am also a CPA Australia NSW Divisional Councillor.',
      image: 'images/home-speaking.jpg',
      imageAlt: 'Jane speaking at a CPA Australia lectern',
    },
  ],
  credentials: ['GAICD', 'FCPA', 'MMPP', 'Executive MBA'],
  growing: {
    title: 'Growing up together',
    text: 'When I moved to Australia, my two sons were both under three. I worked full time and went to university. Every milestone since then has been shared with them.',
    milestones: [
      {
        year: '2011',
        title: 'Bachelor of Commerce',
        text: 'By the time I finished my degree, they were five and seven.',
        image: 'images/home-growing-2011.jpg',
        imageAlt: 'Jane in a graduation cap and gown with her family, her sons still small',
      },
      {
        year: '2019',
        title: 'Executive MBA',
        text: 'They were in high school, and I was back in class too.',
        image: 'images/home-growing-2019.jpg',
        imageAlt: 'Jane in graduation dress with her family, her sons now teenagers',
      },
      {
        year: '2022',
        title: 'Fellow of CPA Australia',
        text: 'Now I am the one looking up.',
        image: 'images/home-growing-2022.jpg',
        imageAlt: 'Jane on stage between her two sons, who are both taller than she is',
      },
    ],
    quote: 'Grow with our children, not just for them.',
    articleUrl: 'https://www.linkedin.com/feed/update/urn:li:share:7327181530848550913/',
  },
  offTheClock: {
    text: 'Saturdays start with a 5km parkrun. Sundays are for a slow walk in the park. The rest of the world is for exploring.',
    image: 'images/travel-bosphorus.jpg',
    imageAlt: 'Jane on a boat on the Bosphorus at sunset',
  },
};

export const PAGES: SitePage[] = [
  {
    path: 'community',
    title: 'Community',
    intro: 'Teaching, mentoring and volunteering across the finance profession.',
    image: 'images/hero-community.jpg',
    layout: 'list',
    entries: [
      {
        title: 'Macquarie Business School',
        detail: 'Guest lecturer, since 2026',
        summary: 'Bringing applied, real-world perspectives to MBA and finance students.',
      },
      {
        title: 'From Challenge to Change: Four Masters',
        detail: 'Facilitator and keynote',
        summary:
          'A 90-minute interactive session for Macquarie Business School students and alumni on who a CFO actually serves.',
        url: 'https://www.linkedin.com/feed/update/urn:li:activity:7521530278847115264/',
      },
      {
        title: 'CPA Australia discussion groups',
        detail: 'Member, since 2012',
        summary:
          'Committee member of the Risk Discussion Group in 2026 and the Women in Business Group in 2024.',
      },
      {
        title: 'CPA Global Mentoring Program',
        detail: 'Mentor, 2026',
        summary: 'Connecting CPA members around the world to build and share skills.',
      },
      {
        title: 'Lucy Mentoring Program',
        detail: 'Mentor, 2026',
        summary:
          'Helping female and gender-diverse students at Macquarie University build networks and confidence for their careers.',
      },
      {
        title: 'Australasian Reporting Awards',
        detail: 'Adjudicator, 2024 to 2026',
        summary:
          'Assessing annual and ESG reports from public, private and not-for-profit organisations.',
      },
    ],
  },
  {
    path: 'articles',
    title: 'Articles',
    intro: 'Reflections on leadership, mentoring and professional growth.',
    image: 'images/hero-articles.jpg',
    layout: 'list',
    entries: [
      {
        title: 'Reflection: How to Maximise the Value of Mentoring',
        detail: 'April 2026',
        summary: 'How mentoring differs from coaching, and why the mentee has to drive.',
        url: 'https://www.linkedin.com/pulse/reflection-how-maximise-value-mentoring-jane-hao-gaicd-fcpa--fpwoc/',
      },
      {
        title: 'True Courage: Dare to Win, Dare to Lose',
        detail: 'May 2025',
        summary: 'What election night speeches can teach us about winning and losing well.',
        url: 'https://www.linkedin.com/pulse/true-courage-dare-win-lose-jane-hao-239ac/',
      },
      {
        title: 'How Do We Grow as Mothers?',
        detail: 'May 2025',
        summary:
          'Raising two sons while studying and building a career, and why mothers keep growing too.',
        url: 'https://www.linkedin.com/feed/update/urn:li:share:7327181530848550913/',
      },
      {
        title: 'How Do We Thrive in the AI Age?',
        detail: 'Technology',
        summary:
          'Understanding AI, partnering with it, and investing in the strengths it cannot replace.',
        url: 'https://sites.google.com/view/jane-hao/article1',
      },
      {
        title: 'Live Well, Lead Well: Five Investments for Life and Career',
        detail: 'Life and career',
        summary:
          'Why health, social relationships, travel, education and financials all pay off at work.',
        url: 'https://sites.google.com/view/jane-hao/article3',
      },
      {
        title: 'Leadership Reflections from the Jacaranda Season',
        detail: 'Leadership',
        summary:
          'What a tree that blooms right on time says about patience and steady effort. In English and Chinese.',
        url: 'https://sites.google.com/view/jane-hao/article2',
      },
    ],
  },
  {
    path: 'travel',
    title: 'Travel',
    intro: 'Travel is an extension of life. See the world, see yourself.',
    image: 'images/hero-travel.jpg',
    layout: 'photos',
    entries: [
      {
        title: 'Edge of the World',
        detail: 'Saudi Arabia',
        summary: 'Sunset over the desert cliffs near Riyadh.',
        url: 'https://www.youtube.com/watch?v=T0aFJvwwvEQ',
        image: 'images/travel-edge-of-the-world.jpg',
      },
      {
        title: 'Hunter Valley',
        detail: 'Australia',
        summary: 'Above the valley in a hot air balloon at sunrise.',
        url: 'https://www.youtube.com/watch?v=mTb-czxsl18',
        image: 'images/travel-hunter-valley.jpg',
      },
      {
        title: 'Bosphorus',
        detail: 'Istanbul, Turkey',
        summary: 'A cruise between the banks of Europe and Asia.',
        url: 'https://www.youtube.com/watch?v=9NUoalJHb30',
        image: 'images/travel-bosphorus.jpg',
      },
      {
        title: 'Mount Kosciuszko',
        detail: 'Australia, January 2026',
        summary: "Welcoming the New Year with a family run up Australia's highest mountain.",
        url: 'https://www.linkedin.com/feed/update/urn:li:activity:7412236125320445952/',
        image: 'images/travel-mount-kosciuszko.jpg',
      },
      {
        title: 'Toledo',
        detail: 'Spain',
        summary: 'The old city above the river.',
        image: 'images/travel-toledo.jpg',
      },
      {
        title: 'Niagara Falls',
        detail: 'Canada',
        summary: 'Horseshoe Falls from above.',
        image: 'images/travel-niagara-falls.jpg',
      },
      {
        title: 'Queenstown',
        detail: 'New Zealand',
        summary: 'Looking down on the lake and the mountains.',
        image: 'images/travel-queenstown.jpg',
      },
      {
        title: 'Amsterdam',
        detail: 'Netherlands',
        summary: 'A flower-covered bicycle by the canal.',
        image: 'images/travel-amsterdam.jpg',
      },
      {
        title: 'Andorra',
        detail: 'Europe',
        summary: 'The giant letters in the town centre.',
        image: 'images/travel-andorra.jpg',
      },
      {
        title: 'Cairns',
        detail: 'Australia',
        summary: 'The lagoon on the Esplanade.',
        image: 'images/travel-cairns.jpg',
      },
    ],
    more: {
      title: 'More places, on video',
      entries: [
        {
          title: 'Lake Louise',
          detail: 'Canada',
          summary: 'Banff National Park.',
          url: 'https://www.youtube.com/watch?v=_chNGOxymkQ',
        },
        {
          title: 'Pyramids',
          detail: 'Egypt, September 2025',
          summary: 'A close look at the pyramids.',
          url: 'https://www.youtube.com/watch?v=Yf9uhU8R5l0',
        },
        {
          title: 'Sagrada Família',
          detail: 'Barcelona, Spain',
          summary: "Gaudí's basilica.",
          url: 'https://www.youtube.com/watch?v=DgGrhFPXNto',
        },
        {
          title: 'Paris Opera House',
          detail: 'France',
          summary: 'The ornate interior.',
          url: 'https://www.youtube.com/watch?v=tqJI4yj_eDE',
        },
        {
          title: 'Cologne Christmas market',
          detail: 'Germany',
          summary: 'Evening stalls beside the cathedral.',
          url: 'https://www.youtube.com/watch?v=fnL5qaJ6ajs',
        },
        {
          title: 'Topkapi Palace',
          detail: 'Istanbul, Turkey',
          summary: 'The palace built in 1478.',
          url: 'https://www.youtube.com/watch?v=h8OgeMTNBrI',
        },
        {
          title: 'Fatih',
          detail: 'Istanbul, Turkey',
          summary: 'Colourful ancient streets.',
          url: 'https://www.youtube.com/watch?v=gBk9Nb5srzs',
        },
        {
          title: 'Istanbul street scenes',
          detail: 'Istanbul, Turkey',
          summary: 'A walk through the lanes.',
          url: 'https://www.youtube.com/watch?v=8FVt052xyuA',
        },
        {
          title: "Princes' Islands",
          detail: 'Istanbul, Turkey',
          summary: 'Sea views from the islands.',
          url: 'https://www.youtube.com/watch?v=-mBP9QKAjmY',
        },
        {
          title: 'Sheikh Zayed Grand Mosque',
          detail: 'Abu Dhabi, UAE',
          summary: 'The white domes and courtyard.',
          url: 'https://www.youtube.com/watch?v=yZ0Dk5OfZ4Q',
        },
        {
          title: 'Louvre Abu Dhabi',
          detail: 'Abu Dhabi, UAE',
          summary: 'Art and architecture by the water.',
          url: 'https://www.youtube.com/watch?v=k0dlConj92s',
        },
        {
          title: 'Emirates Palace',
          detail: 'Abu Dhabi, UAE',
          summary: 'Inside the palace.',
          url: 'https://www.youtube.com/watch?v=qhRhHHfNdIQ',
        },
        {
          title: 'Dubai Mall',
          detail: 'Dubai, UAE',
          summary: 'Shopping and entertainment.',
          url: 'https://www.youtube.com/watch?v=APwVt7Qs7Wg',
        },
        {
          title: 'Thatched farmhouse',
          detail: 'Japan',
          summary: 'More than 250 years old, in a UNESCO World Heritage area.',
          url: 'https://www.youtube.com/watch?v=Ejnv21L08U8',
        },
        {
          title: 'Busan',
          detail: 'South Korea',
          summary: 'Travel highlights, including the Sky Capsule.',
          url: 'https://www.youtube.com/watch?v=XRKetDKSamA',
        },
        {
          title: 'Taoxichuan',
          detail: 'Jingdezhen, China',
          summary: 'The porcelain and ceramic art centre.',
          url: 'https://www.youtube.com/watch?v=6cbQUDygILE',
        },
        {
          title: 'Sanbao',
          detail: 'Jingdezhen, China',
          summary: 'Another side of the porcelain capital.',
          url: 'https://www.youtube.com/watch?v=OcFyk8wermE',
        },
        {
          title: 'Steam train',
          detail: 'Melbourne, Australia',
          summary: 'An old train that is still running.',
          url: 'https://www.youtube.com/watch?v=lxqKttlVGcw',
        },
        {
          title: 'Watsons Bay',
          detail: 'Sydney, Australia',
          summary: 'The ferry from Circular Quay.',
          url: 'https://www.youtube.com/watch?v=m4Ro4t-5EGU',
        },
        {
          title: 'Cherry blossom',
          detail: 'Sydney, Australia',
          summary: 'Spring in the Southern Hemisphere.',
          url: 'https://www.youtube.com/watch?v=bpkX5YD24-0',
        },
      ],
    },
  },
  {
    path: 'vlogs',
    title: 'Vlogs',
    intro: 'Short videos of art, everyday life and the things that make me curious.',
    image: 'images/hero-vlogs.jpg',
    layout: 'videos',
    entries: [
      {
        title: 'The Lume: Van Gogh',
        detail: '0:38',
        summary: 'Van Gogh in light and motion, in Melbourne.',
        url: 'https://www.youtube.com/watch?v=hQ6tNahHMg4',
        image: 'images/vlog-lume.jpg',
      },
      {
        title: 'RAAF Richmond Airshow 2025',
        detail: '0:58',
        summary: 'Marking 100 years of the RAAF Richmond base.',
        url: 'https://www.youtube.com/watch?v=tFCtX387zf0',
        image: 'images/vlog-airshow.jpg',
      },
      {
        title: 'Tiny colourful crabs',
        detail: '0:12',
        summary: 'A find at the Jingdezhen market in China.',
        url: 'https://www.youtube.com/watch?v=MD1b9rYrnmM',
        image: 'images/vlog-crabs.jpg',
      },
      {
        title: 'The A$650 cherries',
        detail: '0:56',
        summary: 'A one-kilogram box goes to auction at Sydney Fish Market.',
        url: 'https://www.youtube.com/watch?v=94W-sOgLegk',
        image: 'images/vlog-cherries.jpg',
      },
      {
        title: 'After-school football',
        detail: '0:14',
        summary: 'Training at Balcombe Heights Park.',
        url: 'https://www.youtube.com/watch?v=iZqdd60STfo',
        image: 'images/vlog-football.jpg',
      },
      {
        title: 'A rabbit and a carrot',
        detail: '0:17',
        summary: 'Simply too tasty.',
        url: 'https://www.youtube.com/watch?v=uDDceVVdsP4',
        image: 'images/vlog-rabbit.jpg',
      },
    ],
    more: {
      title: 'On LinkedIn',
      entries: [
        {
          title: '2026 Reflections',
          detail: '0:56',
          summary: 'A year of leadership, learning and contribution.',
          url: 'https://www.linkedin.com/feed/update/urn:li:activity:7540510091834400768/',
        },
        {
          title: 'Keep running, 2026!',
          detail: '0:20',
          summary: 'Starting the year at the top of Mount Kosciuszko.',
          url: 'https://www.linkedin.com/feed/update/urn:li:activity:7412236125320445952/',
        },
        {
          title: 'A Christmas tradition',
          detail: '1:43',
          summary: 'Three things my family shares with each other at the end of every year.',
          url: 'https://www.linkedin.com/feed/update/urn:li:activity:7409337023993556993/',
        },
      ],
    },
  },
];
