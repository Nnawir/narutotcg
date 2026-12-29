export type ImageAsset = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export const newsCategories = ['Official News', 'Card Reveals', 'Products', 'Events', 'Rules'] as const;

export type NewsCategory = (typeof newsCategories)[number];

export type NewsArticle = {
  slug: string;
  title: string;
  summary: string;
  category: NewsCategory;
  publishedAt?: string;
  updatedAt?: string;
  sourceLabel: string;
  sourceUrl: string;
  featured: boolean;
  showContents?: boolean;
  showStandfirst?: boolean;
  image?: ImageAsset;
  imageOverlayText?: string;
  previewImage?: ImageAsset;
  confirmedFacts: string[];
  sections: Array<{
    heading: string;
    tocLabel?: string;
    paragraphs: string[];
    image?: ImageAsset;
    additionalImages?: ImageAsset[];
    rewards?: Array<{ name: string; description: string; image: ImageAsset }>;
    cardIds?: string[];
    table?: { headers: string[]; rows: string[][] };
    tables?: Array<{ heading: string; headers: string[]; rows: string[][] }>;
    afterImageParagraphs?: string[];
    closingNavigation?: {
      before: string;
      firstLabel: string;
      between: string;
      secondLabel: string;
      firstHref: string;
      secondHref: string;
      after?: string;
    };
    cta?: { prefix: string; label: string; href: string; suffix?: string };
    eventLinks?: Array<{ title: string; date: string; href: string }>;
    links?: Array<{ label: string; href: string; prefix?: string; suffix?: string }>;
  }>;
  relatedCardIds: string[];
  relatedGuideSlugs: string[];
};

export type TimelineItem = {
  id: string;
  title: string;
  summary: string;
  type: 'Official news' | 'Event' | 'Roadmap';
  /** ISO date used only to place the item. `dateLabel` is the official wording shown to visitors. */
  date: string;
  dateLabel: string;
  sourceUrl: string;
  articleSlug?: string;
  showSource?: boolean;
  linkable?: boolean;
};

export type CardPrinting = {
  id: string;
  label: string;
  image?: ImageAsset;
  sourceLabel?: string;
  sourceUrl?: string;
};

export type Card = {
  id: string;
  slug: string;
  name: string;
  setCode: string;
  setName: string;
  image: ImageAsset;
  confirmedFields: Array<{ label: string; value: string }>;
  revealedAt?: string;
  updatedAt: string;
  sourceLabel: string;
  sourceUrl: string;
  printings: CardPrinting[];
  relatedNewsSlugs: string[];
  relatedGuideSlugs: string[];
};

export type GuideSection = {
  id: string;
  heading: string;
  paragraphs: string[];
  callout?: { label: string; text: string };
  bullets?: string[];
  steps?: string[];
  table?: GuideTable;
  image?: { src: string; alt: string };
  statBlocks?: Array<{
    label: string;
    image: { src: string; alt: string };
    stats: Array<{ name: string; description: string }>;
  }>;
  cards?: Array<{ text: string; image: { src: string; alt: string } }>;
  links?: Array<{ label: string; href: string }>;
  subsections?: Array<{
    id?: string;
    heading: string;
    paragraphs?: string[];
    bullets?: string[];
    steps?: string[];
    table?: GuideTable;
  }>;
};

type GuideTable = {
  headers: string[];
  rows: string[][];
  images?: Array<Array<{ src: string; alt: string } | undefined>>;
  examples?: Array<{ label: string; image: { src: string; alt: string } } | undefined>;
};

export type Guide = {
  slug: string;
  title: string;
  summary: string;
  category: 'Start Here' | 'Rules' | 'Core Mechanics' | 'First Deck' | 'Glossary';
  difficulty: string;
  readingTime: string;
  verifiedAt: string;
  image?: ImageAsset;
  sections: GuideSection[];
  officialResources: Array<{ label: string; url: string }>;
  relatedCardIds: string[];
  relatedGuideSlugs: string[];
  order: number;
};

export type CardSet = {
  code: string;
  slug: string;
  name: string;
  releaseInformation?: string;
  sourceLabel: string;
  sourceUrl: string;
  cardIds: string[];
  relatedNewsSlugs: string[];
};

type N01CardAsset = [id: string, filename: string, width: number, height: number];

const n01Cards: Card[] = (
  [
    ['N01-001', 'N01-001.webp', 600, 831],
    ['N01-002', 'N01-002.webp', 600, 806],
    ['N01-003', 'N01-003.webp', 600, 807],
    ['N01-004', 'N01-004.webp', 600, 838],
    ['N01-005', 'N01-005.webp', 600, 884],
    ['N01-006', 'N01-006.webp', 600, 857],
    ['N01-007', 'N01-007.webp', 600, 838],
    ['N01-008', 'N01-008.webp', 600, 838],
    ['N01-009', 'N01-009.webp', 600, 831],
    ['N01-010', 'N01-010.webp', 600, 853],
    ['N01-011', 'N01-011.webp', 600, 838],
    ['N01-012', 'N01-012.webp', 600, 826],
    ['N01-013', 'N01-013.webp', 600, 838],
    ['N01-014', 'N01-014.webp', 600, 835],
    ['N01-015', 'N01-015.webp', 600, 838],
    ['N01-016', 'N01-016.webp', 600, 831],
    ['N01-017', 'N01-017.webp', 600, 834],
    ['N01-018', 'N01-018.webp', 600, 837],
    ['N01-019', 'N01-019.webp', 600, 850],
    ['N01-020', 'N01-020.webp', 600, 835],
    ['N01-021', 'N01-021.webp', 600, 832],
    ['N01-022', 'N01-022.webp', 600, 830],
    ['SAMPLE-1', 'SAMPLE-1.webp', 600, 838],
    ['SAMPLE-2', 'SAMPLE-2.webp', 600, 838],
    ['SAMPLE-3', 'SAMPLE-3.webp', 600, 838],
    ['SAMPLE-4', 'SAMPLE-4.webp', 600, 838],
    ['SAMPLE-5', 'SAMPLE-5.webp', 600, 838],
    ['SAMPLE-6', 'SAMPLE-6.webp', 600, 838],
    ['SAMPLE-7', 'SAMPLE-7.webp', 600, 838],
    ['SAMPLE-8', 'SAMPLE-8.webp', 600, 838],
    ['SAMPLE-9', 'SAMPLE-9.webp', 600, 838],
    ['SAMPLE-10', 'SAMPLE-10.webp', 600, 838],
    ['SAMPLE-11', 'SAMPLE-11.webp', 600, 838],
    ['SAMPLE-12', 'SAMPLE-12.webp', 600, 838],
    ['SAMPLE-19', 'SAMPLE-19.webp', 480, 670],
    ['SAMPLE-20', 'SAMPLE-20.webp', 480, 670],
    ['SAMPLE-21', 'SAMPLE-21.webp', 480, 670],
    ['SAMPLE-22', 'SAMPLE-22.webp', 480, 670],
    ['SAMPLE-23', 'SAMPLE-23.webp', 480, 670],
    ['SAMPLE-24', 'SAMPLE-24.webp', 480, 670],
    ['SAMPLE-25', 'SAMPLE-25.webp', 480, 670],
  ] satisfies N01CardAsset[]
).map(([id, filename, width, height]) => ({
  id,
  slug: id.toLowerCase(),
  name: id,
  setCode: 'N01',
  setName: 'N01',
  image: {
    src: `/Cards/N01/${filename}`,
    alt: `${id} card`,
    width,
    height,
  },
  confirmedFields: [],
  updatedAt: '2026-09-23',
  sourceLabel: 'NarutoCardGuide card archive',
  sourceUrl: '/cards-list/',
  printings: [],
  relatedNewsSlugs: [],
  relatedGuideSlugs: [],
}));

const bandaiEventsImage: ImageAsset = {
  src: '/assets/visuals/naruto-tcg-bandai-events.webp',
  alt: 'Naruto and Sasuke featured in NARUTO CARD GAME event artwork',
  width: 500,
  height: 500,
};

export const news: NewsArticle[] = [
  {
    slug: 'naruto-card-game-first-official-products-revealed',
    title: 'NARUTO CARD GAME First Official Products Revealed!',
    summary:
      'The first official NARUTO CARD GAME products have been revealed, including three Starter Decks and the NT-01 Booster Pack.',
    category: 'Products',
    publishedAt: '2026-10-25',
    sourceLabel: 'NARUTO CARD GAME official product information reveal',
    sourceUrl: 'https://www.naruto-cardgame.com/en/welcome/',
    featured: true,
    image: {
      src: '/Cards/N01/SAMPLE-22.webp',
      alt: 'NARUTO CARD GAME official product information artwork',
      width: 480,
      height: 670,
    },
    imageOverlayText: 'Official Products Revealed!',
    showContents: true,
    confirmedFacts: [
      'The worldwide release is scheduled for June 25, 2027.',
      'Three Starter Decks are planned: Naruto ST01, Sasuke ST02 and Gaara ST03.',
      'Each Starter Deck has an MSRP of $16.99.',
      'The NT-01 Booster Pack has an MSRP of $4.99.',
    ],
    sections: [
      {
        heading: 'The first official products',
        paragraphs: [
          'It is official, Shinobi! The first NARUTO CARD GAME Starter Decks and the NT-01 Booster Pack have been revealed, including their contents, configuration and prices.',
          'The worldwide release is scheduled for June 25, 2027. The first products will introduce the game with three themed Starter Decks and the Enter Naruto Uzumaki booster set.',
        ],
      },
      {
        heading: 'Three Starter Decks',
        paragraphs: [
          'The first wave of Starter Decks brings three iconic characters to the forefront: Naruto Uzumaki in ST01, Sasuke Uchiha in ST02 and Gaara in ST03. Each deck is listed at an MSRP of $16.99.',
        ],
        cardIds: ['SAMPLE-19', 'SAMPLE-20', 'SAMPLE-21'],
        table: {
          headers: ['Starter Deck', 'Leader', 'MSRP'],
          rows: [
            ['ST01', 'Naruto Uzumaki', '$16.99'],
            ['ST02', 'Sasuke Uchiha', '$16.99'],
            ['ST03', 'Gaara', '$16.99'],
          ],
        },
      },
      {
        heading: 'What each Starter Deck includes',
        paragraphs: [
          'Each Starter Deck includes the core materials needed to begin playing, along with bonus products for the first release.',
        ],
        table: {
          headers: ['Contents', 'Quantity'],
          rows: [
            ['Card deck', '50 cards'],
            ['Chakra Cards', '5'],
            ['Summon Card', '1'],
            ['Life Counter', '1'],
            ['Bonus Pack', '1'],
            ['NT-01 Booster Pack', '1, English version'],
          ],
        },
      },
      {
        heading: 'Booster Pack NT-01 — Enter Naruto Uzumaki',
        paragraphs: [
          'The first booster release is titled Enter Naruto Uzumaki (NT-01). Each pack contains 12 cards and is listed at an MSRP of $4.99.',
          'The configuration is listed as 24 booster packs per display box and 12 display boxes per case. The set will feature characters from Naruto and Naruto Shippuden, multiple rarities, chase cards and exclusive Leader Cards that are not included in the Starter Decks.',
        ],
        cardIds: ['SAMPLE-22', 'SAMPLE-23', 'SAMPLE-24', 'SAMPLE-25'],
        table: {
          headers: ['Booster detail', 'Information'],
          rows: [
            ['Product', 'Enter Naruto Uzumaki (NT-01)'],
            ['MSRP', '$4.99 per booster pack'],
            ['Cards per pack', '12'],
            ['Packs per display box', '24'],
            ['Display boxes per case', '12'],
          ],
        },
      },
      {
        heading: 'Keep exploring',
        paragraphs: [
          'Stay informed about future announcements and discover the cards revealed so far as the June 2027 launch approaches.',
        ],
        links: [
          {
            prefix: 'Follow the latest updates in',
            label: 'News',
            suffix: ' and explore the revealed cards in',
            href: '/news/',
          },
          { prefix: '', label: 'Cards List', suffix: '.', href: '/cards-list/' },
        ],
      },
    ],
    relatedCardIds: [],
    relatedGuideSlugs: [],
  },
  {
    slug: 'starter-deck-update-product-information-slides',
    title: 'Starter Deck Update: Product Details Circulating Online',
    summary:
      'Unconfirmed product-information slides appear to list the Starter Deck contents, release date and pricing for the NARUTO CARD GAME.',
    category: 'Products',
    publishedAt: '2026-10-22',
    sourceLabel: 'Unconfirmed product-information slides circulating online',
    sourceUrl: 'https://www.naruto-cardgame.com/en/welcome/',
    featured: true,
    image: {
      src: '/Cards/N01/SAMPLE-21.webp',
      alt: 'SAMPLE-21 Gaara Starter Deck artwork',
      width: 480,
      height: 670,
    },
    imageOverlayText: 'Starter Deck Update!',
    showContents: true,
    confirmedFacts: [
      'The product details in this article come from slides circulating online and have not been officially confirmed by Bandai.',
      'The slides appear to list a June 25, 2027 release date and a $16.99 MSRP for each Starter Deck.',
      'The NT-01 Booster Pack slide appears to list a $4.99 MSRP, 12 cards per pack, 24 packs per display box and 12 display boxes per case.',
    ],
    sections: [
      {
        heading: 'Starter Deck update',
        paragraphs: [
          'The slides appear to list each Starter Deck with a 50-card deck, 5 Chakra Cards, 1 Summon Card, 1 Life Counter, 1 Bonus Pack and 1 NT-01 Booster Pack.',
          'They also list a June 25, 2027 release date and a $16.99 MSRP. A separate slide lists the NT-01 Booster Pack at $4.99, with 12 cards per pack, 24 packs per display box and 12 display boxes per case.',
        ],
      },
      {
        heading: 'Starter Deck product information',
        paragraphs: [
          'The first slide appears to cover Naruto ST01, Sasuke ST02 and Gaara ST03. Here is a precise transcription of the product details shown on the circulating slide.',
        ],
        image: {
          src: '/assets/visuals/product_information_1.webp',
          alt: 'Unconfirmed Starter Deck product-information slide',
          width: 958,
          height: 509,
        },
        table: {
          headers: ['Product detail', 'Information shown on the slide'],
          rows: [
            ['Products', 'Naruto ST01, Sasuke ST02 and Gaara ST03'],
            ['Release date', 'June 25, 2027'],
            ['MSRP', '$16.99'],
            ['Contents', '50-card deck'],
            ['Included cards', '5 Chakra Cards and 1 Summon Card'],
            ['Accessories', '1 Life Counter'],
            ['Packs included', '1 Bonus Pack and 1 NT-01 Booster Pack'],
          ],
        },
      },
      {
        heading: 'NT-01 Booster Pack information',
        paragraphs: [
          'The second product-information slide appears to describe the NT-01 Booster Pack configuration and sales points.',
        ],
        image: {
          src: '/assets/visuals/product_information_2.webp',
          alt: 'Unconfirmed NT-01 Booster Pack product-information slide',
          width: 961,
          height: 512,
        },
        table: {
          headers: ['Booster detail', 'Information shown on the slide'],
          rows: [
            ['Product', 'Enter! Naruto Uzumaki! (NT-01)'],
            ['Release date', 'June 25, 2027'],
            ['MSRP', '$4.99 per pack'],
            ['Pack configuration', '12 cards per pack'],
            ['Display box', '24 packs per display box'],
            ['Case configuration', '12 display boxes per case'],
          ],
        },
      },
      {
        heading: 'Unconfirmed product details',
        paragraphs: [
          '⚠️ These details have not been officially confirmed by Bandai. Treat everything shown in the slides as unconfirmed until Bandai publishes the final product information.',
          'Release dates, contents, prices and pack configurations may change before release. This article will be updated when official information becomes available. Explore the cards revealed so far in [[CARDS_LIST]] to see what is available for the game.',
        ],
      },
    ],
    relatedCardIds: [],
    relatedGuideSlugs: [],
  },
  {
    slug: 'naruto-card-game-first-game-demo-cheat-sheet',
    title: 'Your First Game Cheat Sheet',
    summary:
      'A quick reference for learning the NARUTO CARD GAME and getting ready to play with the Demo Decks at upcoming events.',
    category: 'Rules',
    publishedAt: '2026-10-19',
    sourceLabel: 'NARUTO CARD GAME preview rules and demo reports',
    sourceUrl: 'https://www.naruto-cardgame.com/en/welcome/',
    featured: true,
    image: {
      src: '/assets/visuals/cheat_sheet.webp',
      alt: 'NARUTO CARD GAME first game demo cheat sheet',
      width: 1024,
      height: 1300,
    },
    imageOverlayText: 'Your First Game Cheat Sheet!',
    showContents: false,
    showStandfirst: false,
    confirmedFacts: [],
    sections: [
      {
        heading: 'Your first game cheat sheet',
        paragraphs: [
          'Get ready for your first NARUTO CARD GAME demo with this quick cheat sheet: the goal, setup, turn flow, Support timing, combat and chain resolution, all in one place.',
          'It is designed to help new players learn the basics quickly and take their first steps with the Naruto and Sasuke Demo Decks during upcoming demo events. Keep it nearby before your game, use it as a quick reminder between turns, and share it with your demo partner. See the [[ROADMAP]] for the next events.',
          'Save this reference so you can check the basics before you play.',
        ],
        image: {
          src: '/assets/visuals/cheat_sheet.webp',
          alt: 'NARUTO CARD GAME first game demo cheat sheet with core rules and turn flow',
          width: 1024,
          height: 1300,
        },
        afterImageParagraphs: [
          'This overview is based on preview rules and demo reports. Details may change before the official release.',
        ],
        closingNavigation: {
          before: 'Ready to learn more ? Start with the',
          firstLabel: 'Beginner Guides',
          between: 'or read the complete rules in',
          secondLabel: 'Complete Naruto Card Game Rules',
          firstHref: '/beginner-guides/',
          secondHref: '/beginner-guides/complete-naruto-card-game-rules/',
          after: '.',
        },
      },
    ],
    relatedCardIds: [],
    relatedGuideSlugs: [],
  },
  {
    slug: 'sakura-alternative-art-revealed',
    title: 'Sakura Alternative Art Revealed!',
    summary: 'A beautiful new Sakura Haruno artwork has been revealed for the NARUTO CARD GAME.',
    category: 'Card Reveals',
    publishedAt: '2026-10-19',
    sourceLabel: 'NARUTO CARD GAME official artwork reveal',
    sourceUrl: 'https://www.naruto-cardgame.com/en/welcome/',
    featured: true,
    image: {
      src: '/Cards/N01/SAMPLE-9.webp',
      alt: 'Sakura Haruno alternative NARUTO CARD GAME artwork',
      width: 600,
      height: 838,
    },
    imageOverlayText: 'Sakura Art Revealed!',
    showContents: false,
    showStandfirst: false,
    confirmedFacts: [],
    sections: [
      {
        heading: 'New Sakura art revealed',
        paragraphs: [
          'New Sakura art has been revealed! This beautiful alternative artwork gives Sakura Haruno a striking new look for the NARUTO CARD GAME.',
          'Now we just have to wait and see what effects Sakura is going to bring to the game.',
        ],
        image: {
          src: '/Cards/N01/SAMPLE-9.webp',
          alt: 'Sakura Haruno alternative NARUTO CARD GAME artwork',
          width: 600,
          height: 838,
        },
        closingNavigation: {
          before: 'Want to keep exploring ? Discover the latest announcements in',
          firstLabel: 'News',
          between: 'and browse the full collection in',
          secondLabel: 'Cards List',
          firstHref: '/news/',
          secondHref: '/cards-list/',
          after: '.',
        },
      },
    ],
    relatedCardIds: [],
    relatedGuideSlugs: [],
  },
  {
    slug: 'chakra-set-not-available-at-bcg-fest-2026-2027',
    title: 'Chakra Set Not Available at BCG Fest',
    summary:
      'Bandai has corrected its previous announcement: the Premium Card Collection Vol.00 — CHAKRA Set will not be sold at the Orlando or London BANDAI CARD GAMES Fest events.',
    category: 'Official News',
    publishedAt: '2026-10-25',
    sourceLabel: 'NARUTO CARD GAME BANDAI CARD GAMES Fest correction update',
    sourceUrl: 'https://www.naruto-cardgame.com/en/welcome/',
    featured: false,
    image: bandaiEventsImage,
    imageOverlayText: 'CHAKRA Set Update!',
    confirmedFacts: [
      'The CHAKRA Set will not be available for purchase at BANDAI CARD GAMES Fest 26–27 in Orlando or London.',
      'The CHAKRA Set remains listed for Premier Demo Event Waves 1 and 2.',
      'The Official Playmat Naruto vs. Sasuke remains listed for both BANDAI CARD GAMES Fest events.',
    ],
    sections: [
      {
        heading: 'A correction to the BCG Fest announcement',
        paragraphs: [
          'Bandai has officially corrected its previous announcement regarding the Premium Card Collection Vol.00 — CHAKRA Set. The product will not be available for purchase at BANDAI CARD GAMES Fest 26–27 in Orlando or London.',
          'This is disappointing news for collectors who were looking forward to getting these exclusive cards at the international Fest events. Additional international purchasing opportunities may be announced later.',
        ],
      },
      {
        heading: 'What is still available',
        paragraphs: [
          'The Premium Card Collection Vol.00 — CHAKRA Set remains listed for purchase during Premier Demo Event Waves 1 and 2. The Official Playmat Naruto vs. Sasuke is still listed for both BANDAI CARD GAMES Fest events.',
        ],
      },
      {
        heading: 'Premium Card Collection Vol.00 — CHAKRA Set',
        paragraphs: [
          'Here is the currently revealed artwork from the CHAKRA Set. The collection includes five Chakra Cards and one Summon Card, but these cards will not be sold at the Orlando or London BCG Fest events.',
        ],
        cardIds: ['PCC0-S-001', 'PCC0-C-005', 'PCC0-C-001', 'PCC0-C-002', 'PCC0-C-003', 'PCC0-C-004'],
      },
      {
        heading: 'Stay up to date',
        paragraphs: [
          'Keep an eye on future announcements for any new international purchasing opportunities and event updates.',
        ],
        links: [
          {
            prefix: 'See the latest updates in',
            label: 'News',
            suffix: ' and follow upcoming events on the',
            href: '/news/',
          },
          { prefix: '', label: 'Roadmap', suffix: '.', href: '/news/#roadmap' },
        ],
      },
    ],
    relatedCardIds: [],
    relatedGuideSlugs: [],
  },
  {
    slug: 'official-demo-events-announced-worldwide-premier-demo-event',
    title: 'Premier Demo Events Announced Worldwide!',
    summary:
      'Official NARUTO CARD GAME demo events are coming worldwide, with two event waves, Naruto and Sasuke Demo Decks, and exclusive merchandise.',
    category: 'Events',
    publishedAt: '2026-10-14',
    sourceLabel: 'NARUTO CARD GAME official demo event announcement',
    sourceUrl: 'https://www.naruto-cardgame.com/en/welcome/',
    featured: true,
    image: {
      src: '/assets/visuals/naruto-tcg-bandai-events.webp',
      alt: 'NARUTO CARD GAME Bandai events artwork',
      width: 500,
      height: 500,
    },
    imageOverlayText: 'Premier Demo Deck Event!',
    showContents: true,
    confirmedFacts: [
      'Wave 1 runs from February 5 to 19, 2027.',
      'Wave 2 runs from February 19 to March 5, 2027.',
      'Registration is planned to open in January 2027 through the BANDAI TCG+ app.',
      'The official worldwide launch is scheduled for June 2027.',
    ],
    sections: [
      {
        heading: 'Two waves of demo events',
        paragraphs: [
          'The first NARUTO CARD GAME demo events are coming worldwide in two waves. Wave 1 will run from February 5–19, 2027, followed by Wave 2 from February 19 to March 5, 2027.',
          'Events will take place at participating stores listed through BANDAI TCG+. More location details are coming soon.',
        ],
      },
      {
        heading: 'Naruto vs. Sasuke : Choose your deck !',
        paragraphs: [
          'Players will be able to choose between the Naruto Uzumaki Demo Deck and the Sasuke Uchiha Demo Deck. The events are designed to help new players discover the rules, experience the battle system, and face other Shinobi.',
        ],
        cardIds: ['N01-001', 'N01-012'],
        links: [
          {
            prefix: 'Learn how to play the Demo Decks in',
            label: 'Deck Guides',
            suffix: '.',
            href: '/deck-guides/',
          },
        ],
      },
      {
        heading: 'How to participate',
        paragraphs: [
          'Applications will be handled through the BANDAI TCG+ app, with registration planned to open in January 2027. Applications must be submitted using your own BANDAI TCG+ account. Multiple accounts and applications submitted on behalf of another person are prohibited.',
        ],
      },
      {
        heading: 'Official merchandise revealed',
        paragraphs: [
          'The Premium Card Collection Vol.00 — CHAKRA Set will be available during Wave 1 and Wave 2 with a $20 USD MSRP. The Official Playmat Naruto vs. Sasuke will be available during Wave 1 with a $40 USD MSRP.',
          'Both products are also planned to be available at BANDAI CARD GAMES Fest 26–27 in Orlando and London. Merchandise availability may vary between event waves and locations. Participants will have purchasing opportunities, with additional public sales possible if stock remains.',
        ],
        rewards: [
          {
            name: 'CHAKRA Card — PCC0-C-001',
            description: 'Premium Card Collection Vol.00 — CHAKRA Set.',
            image: {
              src: '/Cards/Chakra cards/PCC0-C-001.webp',
              alt: 'PCC0-C-001 CHAKRA card',
              width: 480,
              height: 670,
            },
          },
          {
            name: 'CHAKRA Card — CP-002',
            description: 'Premium Card Collection Vol.00 — CHAKRA Set.',
            image: {
              src: '/Cards/Chakra cards/PCC0-C-002.webp',
              alt: 'CP-002 CHAKRA card',
              width: 480,
              height: 670,
            },
          },
          {
            name: 'CHAKRA Card — CP-003',
            description: 'Premium Card Collection Vol.00 — CHAKRA Set.',
            image: {
              src: '/Cards/Chakra cards/PCC0-C-003.webp',
              alt: 'CP-003 CHAKRA card',
              width: 480,
              height: 670,
            },
          },
          {
            name: 'CHAKRA Card — CP-004',
            description: 'Premium Card Collection Vol.00 — CHAKRA Set.',
            image: {
              src: '/Cards/Chakra cards/PCC0-C-004.webp',
              alt: 'CP-004 CHAKRA card',
              width: 480,
              height: 670,
            },
          },
          {
            name: 'CHAKRA Card — CP-005',
            description: 'Premium Card Collection Vol.00 — CHAKRA Set.',
            image: {
              src: '/Cards/Chakra cards/PCC0-C-005.webp',
              alt: 'CP-005 CHAKRA card',
              width: 480,
              height: 670,
            },
          },
          {
            name: 'Naruto Summon Card',
            description: 'Premium Card Collection Vol.00 — CHAKRA Set.',
            image: {
              src: '/Cards/Summon cards/PCC0-S-001.webp',
              alt: 'PCC0-S-001 Naruto Summon card',
              width: 600,
              height: 838,
            },
          },
          {
            name: 'Official Naruto vs. Sasuke Playmat',
            description: 'Official playmat arriving for the demo event merchandise lineup.',
            image: {
              src: '/assets/visuals/playmat.webp',
              alt: 'Official Naruto vs. Sasuke playmat',
              width: 642,
              height: 360,
            },
          },
        ],
      },
      {
        heading: '11 NARUTO CARD GAME preview events confirmed across Japan',
        paragraphs: [],
        table: {
          headers: ['Month', 'Date', 'Location', 'Store'],
          rows: [
            ['January 2027', 'January 16', 'Tokyo', 'Dragon Star Ikebukuro Store'],
            ['January 2027', 'January 17', 'Saitama', 'Hobby Station Omiya Store'],
            ['January 2027', 'January 23', 'Hiroshima', 'Lepton Sun Mall Store'],
            ['January 2027', 'January 24', 'Fukuoka', 'Yellow Submarine Magicers Fukuoka Store'],
            ['January 2027', 'January 31', 'Tokyo', 'Card Lab Ikebukuro Store'],
            ['February 2027', 'February 7', 'Osaka', 'Card Box Nihonbashi Store'],
            ['February 2027', 'February 11', 'Ehime', 'Card Game Shop Oretan Matsuyama Store'],
            ['February 2027', 'February 14', 'Sendai', 'Full Comp PLAYERSCENTER Sendai Ekimae Store'],
            ['March 2027', 'March 14', 'Kyoto', 'GIRAFULL Kyoto Store'],
            ['March 2027', 'March 20', 'Aichi', 'Trading Card Game Shop 193 Osu Store'],
            ['March 2027', 'March 21', 'Hokkaido', 'Tournament Center Batroco Sapporo Odori'],
          ],
        },
        links: [
          {
            prefix: 'Explore the',
            label: 'Roadmap',
            suffix: ' and discover the next events.',
            href: '/news/#roadmap',
          },
        ],
      },
    ],
    relatedCardIds: [],
    relatedGuideSlugs: [],
  },
  {
    slug: 'spiel-essen-2026-event-information',
    title: 'SPIEL Essen Event Information',
    summary: 'Bandai announced NARUTO CARD GAME Tutorial Sessions at SPIEL Essen in Germany.',
    category: 'Events',
    publishedAt: '2026-09-04',
    sourceLabel: 'NARUTO CARD GAME Official Website — SPIEL Essen Event Information',
    sourceUrl: 'https://www.naruto-cardgame.com/en/news/spielessen-2026.php',
    featured: true,
    image: bandaiEventsImage,
    confirmedFacts: [
      'SPIEL Essen runs from October 22 to 25, 2026.',
      'The event is at Messe Essen, Germany.',
      'Bandai lists a NARUTO CARD GAME Tutorial Session.',
    ],
    sections: [
      {
        heading: 'What is happening',
        paragraphs: [
          'NARUTO CARD GAME is scheduled to appear at SPIEL Essen, taking place from October 22 to 25, 2026. Bandai lists the event at Messe Essen in Essen, Germany.',
          'The announced activity is a Tutorial Session, giving visitors an opportunity to learn how to play. Participation is free, but admission to SPIEL Essen is required.',
        ],
      },
      {
        heading: 'Tutorial Session',
        paragraphs: [
          'Bandai has not yet published the procedure for taking part in the SPIEL Essen Tutorial Sessions. Demo decks will not be available to take home.',
          'Each person may participate in one Tutorial Session during SPIEL Essen. See the Participation Rewards section below for the conditions and reward listed for eligible participants.',
        ],
      },
      {
        heading: 'Participation Rewards',
        paragraphs: [
          'Eligible Tutorial Session participants who are registered to the NARUTO TCG UPDATES CHANNEL on BANDAI TCG+ and complete the questionnaire after their session may receive one CP-001 Chakra Card. The participation gift is limited to one per person and is not automatically given to every SPIEL Essen visitor.',
        ],
        rewards: [
          {
            name: 'CP-001 Chakra Card',
            description:
              'The Tutorial Session participation gift, limited to one card per person when the stated conditions are met.',
            image: {
              src: '/Cards/Chakra cards/CP-001.webp',
              alt: 'CP-001 Chakra Card',
              width: 600,
              height: 833,
            },
          },
        ],
      },
      {
        heading: 'Logo Sticker Giveaway',
        paragraphs: [
          'The NARUTO CARD GAME Logo Sticker is a separate giveaway, not part of the CP-001 Tutorial Session participation gift. Bandai describes it for visitors who meet the event conditions, such as following an official social channel or registering to the NARUTO TCG UPDATES CHANNEL on BANDAI TCG+.',
        ],
        rewards: [
          {
            name: 'NARUTO CARD GAME Logo Sticker',
            description:
              'A separate event giveaway for visitors who meet the stated social-channel or BANDAI TCG+ conditions.',
            image: {
              src: '/assets/visuals/Logo sticker Ny CC 26.webp',
              alt: 'NARUTO CARD GAME Logo Sticker',
              width: 448,
              height: 145,
            },
          },
        ],
      },
      {
        heading: 'Gifts and merchandise',
        paragraphs: [
          'The NARUTO CARD GAME Official Playmat, marked as arriving in 2027, is also listed at a $35 MSRP plus tax. Purchase details will be announced later, and quantities are limited each day.',
        ],
      },
    ],
    relatedCardIds: [],
    relatedGuideSlugs: [],
  },
  {
    slug: 'paris-games-week-2026-event-information',
    title: 'Paris Games Week Event Information',
    summary: 'Bandai announced NARUTO CARD GAME Tutorial Sessions at Paris Games Week in France.',
    category: 'Events',
    publishedAt: '2026-09-04',
    sourceLabel: 'NARUTO CARD GAME Official Website — Paris Games Week Event Information',
    sourceUrl: 'https://www.naruto-cardgame.com/en/news/parisgamesweek-2026.php',
    featured: false,
    image: bandaiEventsImage,
    confirmedFacts: [
      'Paris Games Week runs from October 22 to 25, 2026.',
      'The event is at Paris Expo Porte de Versailles, France.',
      'Bandai lists a NARUTO CARD GAME Tutorial Session.',
    ],
    sections: [
      {
        heading: 'What is happening',
        paragraphs: [
          'NARUTO CARD GAME is scheduled to appear at Paris Games Week from October 22 to 25, 2026, at Paris Expo Porte de Versailles in Paris, France.',
          'Bandai has announced free Tutorial Sessions at the show. Visitors will still need Paris Games Week admission to access the activities.',
        ],
      },
      {
        heading: 'Tutorial Session',
        paragraphs: [
          'Information on how to participate in the Tutorial Sessions has not yet been announced by Bandai. Demo decks will not be available to take home.',
          'One Tutorial Session is permitted per person during Paris Games Week. See Participation Rewards below for the conditions and reward listed for eligible participants.',
        ],
      },
      {
        heading: 'Participation Rewards',
        paragraphs: [
          'Eligible Tutorial Session participants who are registered to the NARUTO TCG UPDATES CHANNEL on BANDAI TCG+ and complete the questionnaire after their session may receive one CP-001 Chakra Card. The participation gift is limited to one per person and is not automatically given to every Paris Games Week visitor.',
        ],
        rewards: [
          {
            name: 'CP-001 Chakra Card',
            description:
              'The Tutorial Session participation gift, limited to one card per person when the stated conditions are met.',
            image: {
              src: '/Cards/Chakra cards/CP-001.webp',
              alt: 'CP-001 Chakra Card',
              width: 600,
              height: 833,
            },
          },
        ],
      },
      {
        heading: 'Logo Sticker Giveaway',
        paragraphs: [
          'The NARUTO CARD GAME Logo Sticker is a separate giveaway, not part of the CP-001 Tutorial Session participation gift. It is listed for visitors who follow an official NARUTO CARD GAME social channel or register to the NARUTO TCG UPDATES CHANNEL on BANDAI TCG+.',
        ],
        rewards: [
          {
            name: 'NARUTO CARD GAME Logo Sticker',
            description:
              'A separate event giveaway for visitors who meet the stated social-channel or BANDAI TCG+ conditions.',
            image: {
              src: '/assets/visuals/Logo sticker Ny CC 26.webp',
              alt: 'NARUTO CARD GAME Logo Sticker',
              width: 448,
              height: 145,
            },
          },
        ],
      },
      {
        heading: 'What else is listed',
        paragraphs: [
          'Bandai also lists the NARUTO CARD GAME Official Playmat, arriving in 2027, at a $35 MSRP plus tax. It is limited to one per person and available in limited daily quantities; purchase information is still to come.',
        ],
      },
    ],
    relatedCardIds: [],
    relatedGuideSlugs: [],
  },
  {
    slug: 'lucca-comics-games-2026-event-information',
    title: 'NARUTO CARD GAME Is Coming to Lucca Comics & Games 2026',
    summary:
      'Official demo sessions, an exclusive participant gift and limited NARUTO CARD GAME merchandise are heading to Lucca, in Italy.',
    category: 'Events',
    publishedAt: '2026-10-22',
    sourceLabel: 'NARUTO CARD GAME Official Website — Lucca Comics & Games Event Information',
    sourceUrl: 'https://www.naruto-cardgame.com/en/news/lucca-2026.php',
    featured: false,
    image: bandaiEventsImage,
    imageOverlayText: 'Lucca Comics & Games 2026!',
    confirmedFacts: [],
    sections: [
      {
        heading: 'The shinobi invasion continues',
        paragraphs: [
          'Get ready, Italy ! NARUTO CARD GAME is heading to Lucca Comics & Games, bringing official demo sessions, an exclusive promotional gift and special merchandise ahead of the worldwide launch in 2027.',
          'The event takes place from October 28 to November 1, 2026 at Piazza Santa Maria in Lucca, Italy. Festival admission is required for all NARUTO CARD GAME activities.',
        ],
      },
      {
        heading: 'How and when to register',
        paragraphs: [
          'Experience the game before its official release through free hands-on tutorial sessions. Registration is handled through BANDAI TCG+ on a first-come, first-served basis, and each person may register for one session only.',
          'Tutorial sessions are for on-site play only: the demo decks cannot be taken home. Registration opens on October 14, 2026 at 11:00 AM CEST through BANDAI TCG+.',
        ],
        links: [
          {
            prefix: 'Learn how to play the demo decks in',
            label: 'Deck Guides',
            suffix: '.',
            href: '/deck-guides/',
          },
        ],
      },
      {
        heading: 'Exclusive participant gift',
        paragraphs: [
          'Eligible participants can receive a CP-001 Chakra Card and an official Logo Sticker after completing the required steps. Participants must be registered to the NARUTO TCG UPDATES CHANNEL on TCG+ and complete the survey after their tutorial session.',
          'Promotional items are limited to one set per person and are not automatically given to every festival visitor.',
        ],
        image: {
          src: '/Cards/Chakra cards/CP-001.webp',
          alt: 'CP-001 Chakra Card participant gift',
          width: 600,
          height: 833,
        },
        additionalImages: [
          {
            src: '/assets/visuals/Logo sticker Ny CC 26.webp',
            alt: 'Official NARUTO CARD GAME Logo Sticker',
            width: 800,
            height: 800,
          },
        ],
      },
      {
        heading: 'Official playmat',
        paragraphs: [
          'The official NARUTO CARD GAME playmat will be available for purchase during Lucca Comics & Games 2026 at $35 plus tax. Quantities are limited each day, with a maximum of one playmat per person throughout the event.',
          'Purchase reservation tickets are released one week before each event day. Reservations for October 28 open on October 21, and reservations for October 29 open on October 22. The same process continues for each remaining event day.',
          'Each ticket reserves a specific time slot to purchase one playmat on site on the corresponding date. One playmat maximum is allowed per person.',
        ],
        image: {
          src: '/assets/visuals/playmat_lucca.webp',
          alt: 'Official NARUTO CARD GAME Lucca playmat',
          width: 1200,
          height: 675,
        },
      },
      {
        heading: 'Everything you need to know',
        paragraphs: [],
        table: {
          headers: ['Topic', 'Information'],
          rows: [
            ['Dates', 'October 28–November 1, 2026'],
            ['Location', 'Piazza Santa Maria, Lucca, Italy'],
            [
              'Tutorial sessions',
              'Free official sessions; registration through BANDAI TCG+; one session per person',
            ],
            ['Participant gift', 'CP-001 Chakra Card + Logo Sticker for eligible participants'],
            ['Playmat', '$35 + tax; limited daily quantities; one per person'],
            ['Admission', 'Lucca Comics & Games festival admission is required'],
          ],
        },
        links: [
          {
            prefix: 'Explore the',
            label: 'Roadmap',
            suffix: ' to discover upcoming and other NARUTO CARD GAME events.',
            href: '/news/#roadmap',
          },
        ],
      },
    ],
    relatedCardIds: [],
    relatedGuideSlugs: [],
  },
  {
    slug: 'bandai-card-games-fest-london-2027',
    title: 'BANDAI CARD GAMES Fest London 2027',
    summary: 'Bandai announced a London BANDAI CARD GAMES Fest with a NARUTO CARD GAME Tutorial Session.',
    category: 'Events',
    publishedAt: '2026-08-28',
    sourceLabel: 'NARUTO CARD GAME Official Website — BANDAI CARD GAMES Fest 26-27 in LONDON',
    sourceUrl: 'https://www.naruto-cardgame.com/en/news/bcgfes26-27-london.php',
    featured: false,
    image: bandaiEventsImage,
    confirmedFacts: [
      'The event dates are January 15 to 17, 2027.',
      'The venue is ExCeL London.',
      'Bandai lists a Tutorial Session as a main event.',
    ],
    sections: [
      {
        heading: 'Event details',
        paragraphs: [
          'BANDAI CARD GAMES Fest 26-27 in London is scheduled for January 15 to 17, 2027 at ExCeL London, Hall 1–11. The venue address is Royal Victoria Dock, 1 Western Gateway, London E16 1XL.',
          'Bandai lists a pre-registration tournament ticket as required for admission. The event page also cautions that details may be changed or cancelled without notice.',
        ],
      },
      {
        heading: 'NARUTO CARD GAME activity',
        paragraphs: [
          'The official event information lists a Tutorial Session among the main events. It is the NARUTO CARD GAME activity currently confirmed for the London Fest.',
          'Additional event commemorative items are marked as coming soon; no further NARUTO CARD GAME event format or participation details are published on the announcement page at this time.',
        ],
      },
      {
        heading: 'Before attending',
        paragraphs: [
          'Bandai directs attendees to read the BANDAI CARD GAMES Official Events Disclaimer before joining. The official Fest site remains the reference for later updates and registration information.',
        ],
      },
    ],
    relatedCardIds: [],
    relatedGuideSlugs: [],
  },
  {
    slug: 'new-york-comic-con-2026-event-information',
    title: 'New York Comic Con 2026 Event Information',
    summary:
      'NARUTO CARD GAME Tutorial Sessions, merchandise information and a NARUTO panel are announced for New York Comic Con.',
    category: 'Events',
    publishedAt: '2026-08-07',
    sourceLabel: 'NARUTO CARD GAME Official Website — New York Comic Con 2026 Event Information',
    sourceUrl: 'https://www.naruto-cardgame.com/en/news/nycc-2026.php',
    featured: false,
    image: bandaiEventsImage,
    confirmedFacts: [
      'New York Comic Con runs from October 8 to 11, 2026.',
      'The NARUTO CARD GAME booth is #2705 at the Javits Center.',
      'Bandai lists Tutorial Sessions and the NARUTO: What’s Next? panel on October 10.',
    ],
    sections: [
      {
        heading: 'Event details',
        paragraphs: [
          'NARUTO CARD GAME is scheduled to appear at New York Comic Con from October 8 to 11, 2026. Bandai lists Booth #2705 at the Javits Center, 429 11th Avenue, New York, NY.',
          'New York Comic Con admission is required for the activities. The NARUTO CARD GAME Tutorial Sessions are free, but a session ticket is required.',
        ],
      },
      {
        heading: 'Tutorial Sessions',
        paragraphs: [
          'Tutorial Session tickets will be distributed each morning on a first-come, first-served basis at the BANDAI Namco Naruto Booth #3001. Bandai notes that the Tutorial Sessions themselves take place at the separate BANDAI CARD GAMES Booth #2705.',
          'Demo decks will not be available to take home. One Tutorial Session is allowed per person during the event. See Participation Rewards below for the conditions and items listed for eligible participants.',
        ],
      },
      {
        heading: 'Participation Rewards',
        paragraphs: [
          'According to Bandai, participants eligible for the Tutorial Sessions may receive these participation rewards if they are registered to the NARUTO TCG UPDATES CHANNEL on BANDAI TCG+ and complete the questionnaire after the session. These conditions apply; the rewards are not automatically given to every visitor.',
        ],
        rewards: [
          {
            name: 'CP-001 Chakra Card',
            description: 'A promotional Chakra card listed as a Tutorial Session participation reward.',
            image: {
              src: '/Cards/Chakra cards/CP-001.webp',
              alt: 'CP-001 Chakra Card',
              width: 600,
              height: 833,
            },
          },
          {
            name: 'NARUTO CARD GAME Logo Sticker',
            description: 'A NARUTO CARD GAME logo sticker listed as a Tutorial Session participation reward.',
            image: {
              src: '/assets/visuals/Logo sticker Ny CC 26.webp',
              alt: 'NARUTO CARD GAME Logo Sticker',
              width: 448,
              height: 145,
            },
          },
        ],
      },
      {
        heading: 'Merchandise and panel',
        paragraphs: [
          'A retail ticket is required for the NARUTO CARD GAME Official Playmat, marked as arriving in 2027 with a $35 MSRP plus tax. Retail tickets are scheduled to be distributed each morning at Booth #2705, subject to limited daily quantities.',
          'Bandai also lists the NARUTO: What’s Next? panel for Saturday, October 10 at the Empire Stage on North-Level 5. The panel is announced to include updates on NARUTO, the NARUTO CARD GAME and other projects.',
        ],
      },
    ],
    relatedCardIds: [],
    relatedGuideSlugs: [],
  },
  {
    slug: 'pax-aus-2026-event-information',
    title: 'PAX Aus 2026 Event Information',
    summary: 'Bandai announced NARUTO CARD GAME Tutorial Sessions at PAX Aus in Melbourne.',
    category: 'Events',
    publishedAt: '2026-08-07',
    sourceLabel: 'NARUTO CARD GAME Official Website — PAX Aus 2026 Event Information',
    sourceUrl: 'https://www.naruto-cardgame.com/en/news/paxaus-2026.php',
    featured: false,
    image: bandaiEventsImage,
    confirmedFacts: [
      'PAX Aus runs from October 9 to 11, 2026.',
      'The event takes place at the Melbourne Convention and Exhibition Centre.',
      'Tutorial Session registration is announced through TCG+ on a first-come, first-served basis.',
    ],
    sections: [
      {
        heading: 'Event details',
        paragraphs: [
          'NARUTO CARD GAME is scheduled to appear at PAX Aus from October 9 to 11, 2026 at the Melbourne Convention and Exhibition Centre in South Wharf, Victoria.',
          'PAX Aus admission is required for the activities. Bandai lists the NARUTO CARD GAME Tutorial Sessions as free.',
        ],
      },
      {
        heading: 'Tutorial Session registration',
        paragraphs: [
          'Bandai says registration takes place through TCG+ and opens on a first-come, first-served basis at 11:00 AM AEST on Sunday, September 20. Players may register for a maximum of one event.',
          'Demo decks will not be available to take home. The page warns that attempts to bypass the one-event limit may result in exclusion from the demo events.',
        ],
      },
      {
        heading: 'Participation Rewards',
        paragraphs: [
          'According to Bandai, participants eligible for the Tutorial Sessions may receive these participation rewards if they are registered to the NARUTO TCG UPDATES CHANNEL on BANDAI TCG+ and complete the questionnaire after their session. These conditions apply; the rewards are not automatically given to every PAX Aus visitor.',
        ],
        rewards: [
          {
            name: 'CP-001 Chakra Card',
            description: 'A promotional Chakra card listed as a Tutorial Session participation reward.',
            image: {
              src: '/Cards/Chakra cards/CP-001.webp',
              alt: 'CP-001 Chakra Card',
              width: 600,
              height: 833,
            },
          },
          {
            name: 'NARUTO CARD GAME Logo Sticker',
            description: 'A NARUTO CARD GAME logo sticker listed as a Tutorial Session participation reward.',
            image: {
              src: '/assets/visuals/Logo sticker Ny CC 26.webp',
              alt: 'NARUTO CARD GAME Logo Sticker',
              width: 448,
              height: 145,
            },
          },
        ],
      },
      {
        heading: 'Playmat raffle',
        paragraphs: [
          'Tutorial Session participants can also enter a raffle for a chance to purchase the NARUTO CARD GAME Official Playmat. The raffle gives an opportunity to buy the playmat; it is not a free participation reward.',
          'Bandai says the raffle takes place after the final Tutorial Session each day. The playmat is marked as arriving in 2027 with a $35 MSRP plus tax, and is limited to one per person in limited daily quantities.',
        ],
      },
    ],
    relatedCardIds: [],
    relatedGuideSlugs: [],
  },
  {
    slug: 'premium-card-collection-vol-00-chakra-set-revealed',
    title: 'NARUTO Card Collection Vol.00 Revealed',
    summary:
      'The NARUTO Card Game Premium Card Collection Vol.00 — CHAKRA Set reveals five Chakra cards and a Naruto Summon card.',
    category: 'Card Reveals',
    publishedAt: '2026-10-11',
    sourceLabel: 'NARUTO CARD GAME official product reveal',
    sourceUrl: 'https://www.naruto-cardgame.com/en/welcome/',
    featured: true,
    image: {
      src: '/Cards/Summon cards/PCC0-S-001.webp',
      alt: 'PCC0-S-001 NARUTO CARD GAME Summon card artwork',
      width: 600,
      height: 838,
    },
    imageOverlayText: 'Premium Cards Revealed!',
    showContents: false,
    showStandfirst: false,
    confirmedFacts: [],
    sections: [
      {
        heading: 'CHAKRA Set',
        paragraphs: [
          'New Chakra cards have been revealed for the NARUTO Card Game Premium Card Collection Vol.00 — CHAKRA Set, and the artwork looks incredible.',
          'This premium collection features five Chakra cards starring Naruto, Sasuke, Sakura, Kakashi and Gaara, plus a Naruto Summon card. The set brings together some of the most recognisable characters from the NARUTO universe in a special first collection.',
        ],
      },
      {
        heading: 'The revealed cards',
        paragraphs: [
          'Here is the revealed artwork from the CHAKRA Set. Click any card to zoom in and explore the illustration.',
        ],
        cardIds: ['PCC0-C-002', 'PCC0-C-003', 'PCC0-C-004', 'PCC0-C-005', 'PCC0-S-001'],
      },
      {
        heading: 'Official Naruto VS Sasuke Playmat',
        paragraphs: [
          'The same product reveal also showcases the Official Playmat — Naruto vs. Sasuke. The playmat features the two rivals facing off in a dynamic blue-and-orange composition and is listed as arriving in 2027.',
        ],
        image: {
          src: '/assets/news/official-playmat-naruto-sasuke.png',
          alt: 'Official Naruto VS Sasuke NARUTO CARD GAME playmat artwork',
          width: 642,
          height: 360,
        },
      },
      {
        heading: 'Advance-sale merchandise',
        paragraphs: [
          'The playmat is presented alongside the Premium Card Collection Vol.00 as advance-sale merchandise for the NARUTO CARD GAME Advance Trial Events and selected BANDAI CARD GAMES Fest 26-27 venues. Further sales details are expected to be announced through the official website and social media.',
        ],
        closingNavigation: {
          before: 'Want to keep exploring ? Discover the full card collection in',
          firstLabel: 'Cards List',
          between: 'and follow the latest announcements in',
          secondLabel: 'News',
          firstHref: '/cards-list/',
          secondHref: '/news/',
          after: '.',
        },
      },
    ],
    relatedCardIds: [],
    relatedGuideSlugs: [],
  },
  {
    slug: 'enter-naruto-uzumaki-first-set-revealed',
    title: '"Here Comes Naruto Uzumaki!" First Set Revealed !',
    summary: 'The first NARUTO CARD GAME set has a name: ENTER: NARUTO UZUMAKI.',
    category: 'Card Reveals',
    publishedAt: '2026-10-11',
    sourceLabel: 'NARUTO CARD GAME official product reveal',
    sourceUrl: 'https://www.naruto-cardgame.com/en/welcome/',
    featured: true,
    image: {
      src: '/Cards/N01/SAMPLE-23.webp',
      alt: 'SAMPLE-23 Naruto Card Game artwork',
      width: 480,
      height: 670,
    },
    imageOverlayText: 'First Set Revealed!',
    showContents: false,
    showStandfirst: false,
    confirmedFacts: [],
    sections: [
      {
        heading: 'The first set has a name',
        paragraphs: [
          'The first NARUTO CARD GAME set has a name: "Here Comes Naruto Uzumaki!" This first edition introduces a new collection of artwork featuring iconic characters from across the NARUTO universe, including Naruto, Deidara and Sasuke.',
          'The reveal gives us an early look at the visual identity of the set, with new illustrations that bring both familiar heroes and formidable opponents to the game.',
        ],
        cardIds: ['SAMPLE-22', 'SAMPLE-23', 'SAMPLE-24', 'SAMPLE-25'],
        closingNavigation: {
          before: 'Want to keep exploring ? Read the',
          firstLabel: 'Three Starter Decks reveal',
          between: 'and discover the full card collection in',
          secondLabel: 'Cards List',
          firstHref: '/news/three-starter-decks-revealed-2027/',
          secondHref: '/cards-list/',
          after: '.',
        },
      },
    ],
    relatedCardIds: [],
    relatedGuideSlugs: [],
  },
  {
    slug: 'three-starter-decks-revealed-2027',
    title: 'Three Starter Decks Revealed for 2027',
    summary:
      'Naruto, Sasuke or Gaara — the first three NARUTO CARD GAME Starter Decks have been revealed for 2027.',
    category: 'Card Reveals',
    publishedAt: '2026-10-11',
    sourceLabel: 'NARUTO CARD GAME official roadmap and reveal information',
    sourceUrl: 'https://www.naruto-cardgame.com/en/welcome/',
    featured: true,
    image: {
      src: '/Cards/N01/SAMPLE-19.webp',
      alt: 'SAMPLE-19 Naruto Starter Deck card artwork',
      width: 480,
      height: 670,
    },
    imageOverlayText: 'New Starter Decks!',
    showContents: false,
    confirmedFacts: [],
    sections: [
      {
        heading: 'The first three Starter Decks are revealed',
        paragraphs: [
          'The first three NARUTO CARD GAME Starter Decks have been revealed, giving new players three iconic ninja to start with. The announcement is the first look at the products planned for the game’s 2027 launch year.',
          'Starter Deck 01 puts Naruto Uzumaki at the center. Starter Deck 02 features Sasuke Uchiha. Starter Deck 03 is led by Gaara of the Desert. All three decks are coming in 2027, with more product details to follow as they are officially revealed.',
        ],
        cardIds: ['SAMPLE-19', 'SAMPLE-20', 'SAMPLE-21'],
        closingNavigation: {
          before: 'Want to keep exploring ? Discover the full card collection in',
          firstLabel: 'Cards List',
          between: 'and follow the latest announcements in',
          secondLabel: 'News',
          firstHref: '/cards-list/',
          secondHref: '/news/',
          after: '.',
        },
      },
    ],
    relatedCardIds: [],
    relatedGuideSlugs: [],
  },
  {
    slug: 'jump-festa-2027-leaders-revealed',
    title: 'Jump Festa 2027: Everything Bandai Announced for the Naruto Card Game',
    summary:
      'Gaara, Sasuke and Naruto arrive as new Starter Deck Leaders, alongside six Leader artworks from ENTER: Naruto Uzumaki.',
    category: 'Card Reveals',
    publishedAt: '2026-12-19',
    sourceLabel: 'NARUTO CARD GAME Jump Festa 2027 reveal',
    sourceUrl: 'https://www.naruto-cardgame.com/en/welcome/',
    featured: true,
    image: {
      src: '/Cards/ST03/ST03-001.webp',
      alt: 'Gaara ST03-001 NARUTO CARD GAME Leader card artwork',
      width: 480,
      height: 670,
    },
    imageOverlayText: 'Jump Festa 2027 Leaders!',
    showContents: false,
    confirmedFacts: [],
    sections: [
      {
        heading: 'Three Starter Deck Leaders showcased',
        paragraphs: [
          'Gaara, Sasuke and Naruto have officially been showcased at Jump Festa 2027, each bringing a different strategy to NARUTO CARD GAME.',
          'Gaara ST03-001 focuses on Summon Card activation. Sasuke ST02-001 supports card draw and hand management. Naruto ST01-001 boosts Character Power.',
        ],
        cardIds: ['ST03-001', 'ST02-001', 'ST01-001'],
        cta: {
          prefix: 'Explore the revealed cards in',
          label: 'Cards List',
          href: '/cards-list/',
          suffix: '.',
        },
      },
      {
        heading: 'ENTER: Naruto Uzumaki Leader reveal',
        paragraphs: [
          'Booster Pack 01 ENTER: Naruto Uzumaki will feature six Leader cards to collect, with six new official NARUTO CARD GAME artworks revealed at Jump Festa 2027.',
          'The revealed Leaders are Naruto Uzumaki, Jiraiya, Sakura Haruno, Shikamaru Nara, Deidara and Orochimaru.',
          'Card names, numbers and effects have not been revealed yet. The worldwide launch is scheduled for June 2027.',
        ],
        image: {
          src: '/assets/visuals/N01_leaders.webp',
          alt: 'ENTER: Naruto Uzumaki Booster Pack Leader artwork reveal',
          width: 1024,
          height: 1024,
        },
      },
      {
        heading: 'April: the Limited Starter Set',
        paragraphs: [
          'The Limited Starter Set contains the Naruto ST-01 and Sasuke ST-02 Starter Decks, exclusive sleeves and a promo card pack. Buying it also grants access to the Super Pre-Release Events at select stores. Bandai has not published the price or the participating stores yet.',
        ],
        image: {
          src: '/assets/visuals/lz-naruto-card-game-super-pre-release-event-avril-2027.webp',
          alt: 'Limited Starter Set for the April 2027 Super Pre-Release Event',
          width: 1024,
          height: 1024,
        },
        cta: {
          prefix: 'Explore the cards already revealed in',
          label: 'Cards List',
          href: '/cards-list/',
          suffix: '.',
        },
      },
      {
        heading: 'After the launch',
        paragraphs: [
          'Bandai plans to release one booster every three months: Booster Pack 02 in September 2027, Booster Pack 03 in December 2027 and Booster Pack 04 in March 2028.',
        ],
        image: {
          src: '/assets/visuals/Roadmap_jump_festa_2027.webp',
          alt: 'NARUTO CARD GAME Championship and Booster Pack roadmap revealed at Jump Festa 2027',
          width: 1024,
          height: 1024,
        },
        table: {
          headers: ['Date', 'Release', 'Product'],
          rows: [
            ['9 Apr 2027', 'Limited Starter Set', 'ST-01 + ST-02'],
            ['25 Jun 2027', 'Starter Decks', 'ST-01, ST-02, ST-03'],
            ['25 Jun 2027', 'ENTER: Naruto Uzumaki', 'NT-01'],
            ['Sept 2027', 'Booster Pack 2', 'NT-02'],
            ['Dec 2027', 'Booster Pack 3', 'NT-03'],
            ['Mar 2028', 'Booster Pack 4', 'NT-04'],
          ],
        },
        cta: {
          prefix: 'See the complete release calendar in',
          label: 'Every Date You Need: From First Demos to Grand Finals',
          href: '/news/naruto-card-game-full-calendar-2027-2028/',
          suffix: '.',
        },
      },
    ],
    relatedCardIds: [],
    relatedGuideSlugs: [],
  },
  {
    slug: 'demo-decks-10-changes-gen-con-jump-festa',
    title: 'New Damage, New Effects: The Demo Decks Have Changed!',
    summary:
      'Ten cards differ between the Gen Con 2026 English demo decks and the decks handed out at Jump Festa 2027 in Japan, bringing new damage values, effects and artwork.',
    category: 'Card Reveals',
    publishedAt: '2026-12-21',
    sourceLabel: 'NARUTO CARD GAME Demo Deck comparison',
    sourceUrl: '/news/',
    featured: true,
    image: {
      src: '/assets/visuals/demo_decks_10_changes.png',
      alt: 'NARUTO CARD GAME Demo Decks: 10 changes between Gen Con 2026 and Jump Festa 2027',
      width: 1466,
      height: 1073,
    },
    showContents: false,
    confirmedFacts: [],
    sections: [
      {
        heading: 'Gen Con 2026 vs Jump Festa 2027',
        paragraphs: [
          'Ten cards are different between the first English demo decks shown at Gen Con 2026 and the demo decks handed out in Japan at Jump Festa 2027.',
          'Naruto and Sasuke EX now deal 4 damage, Gamabunta and Manda rise from 2 to 3 damage, Kakashi and Shisui have cheaper Life costs, Suigetsu has a new effect, and Ino, Jugo and Sakura feature new artwork or stat changes.',
          'The English print of these updated versions has not been shown yet.',
        ],
      },
      {
        heading: 'Naruto Uzumaki EX — damage and summon cost changed',
        paragraphs: [
          'Before: Cost 1 Character plus 1 Character with 10 or more Power. Damage 3.',
          'Now: Cost 2 Characters with 10 or more Power. Rush and the On Summon effect remain unchanged, but the damage increases to 4.',
        ],
        image: {
          src: '/Cards/N01/N01-003.webp',
          alt: 'Naruto Uzumaki EX N01-003 card',
          width: 480,
          height: 670,
        },
      },
      {
        heading: 'Sasuke Uchiha EX — no more K.O., one attacker is stopped',
        paragraphs: [
          'Before: Cost 1 Character plus 1 {The Taka} Character. On Summon, K.O. 1 Character. Damage 3.',
          'Now: Any 2 of your Characters can pay the cost, with no {The Taka} requirement. Rush remains, while On Summon now prevents 1 Leader or Character from attacking during your opponent’s next turn. Damage increases to 4.',
        ],
        image: {
          src: '/Cards/N01/N01-014.webp',
          alt: 'Sasuke Uchiha EX N01-014 card',
          width: 480,
          height: 670,
        },
      },
      {
        heading: 'Gamabunta EX — Jiraiya can come from the deck',
        paragraphs: [
          'Before: On Summon, summon 1 non-EX Naruto, Jiraiya or Minato from the trash only. Damage 2.',
          'Now: On Summon, summon up to 1 Jiraiya from your deck or trash. Naruto and Minato can no longer be summoned. The cost stays the same, and damage increases to 3.',
        ],
        image: { src: '/Cards/N01/N01-005.webp', alt: 'Gamabunta EX N01-005 card', width: 480, height: 670 },
      },
      {
        heading: 'Manda EX — one more damage',
        paragraphs: ['Before: Damage 2.', 'Now: Damage 3. The cost and effect remain unchanged.'],
        image: { src: '/Cards/N01/N01-022.webp', alt: 'Manda EX N01-022 card', width: 480, height: 670 },
      },
      {
        heading: 'Kakashi Hatake — Lightning Blade costs 1 Life',
        paragraphs: [
          'Before: Lightning Blade negates the opponent’s card, then reduces your Life by 2.',
          'Now: It still negates the opponent’s card, but the Life cost is reduced to 1.',
        ],
        image: {
          src: '/Cards/N01/N01-009.webp',
          alt: 'Kakashi Hatake N01-009 card',
          width: 480,
          height: 670,
        },
      },
      {
        heading: 'Shisui Uchiha — no more Chakra lock',
        paragraphs: [
          'Before: Koto Amatsukami negates the opponent’s card, then prevents you from turning your CHAKRA face-up until the end of your next turn.',
          'Now: It negates the opponent’s card, then reduces your Life by 1. Your CHAKRA is no longer locked.',
        ],
        image: { src: '/Cards/N01/N01-016.webp', alt: 'Shisui Uchiha N01-016 card', width: 480, height: 670 },
      },
      {
        heading: 'Suigetsu Hozuki — a new top-deck effect',
        paragraphs: [
          'Before: Water Transformation Jutsu (Quick) chose 1 Character, summoned Suigetsu, and made that Character unaffected by the opponent’s Supports this turn.',
          'Now: Suigetsu enters, then you look at the top card of your deck and put it on top or on the bottom. The protection effect is gone.',
        ],
        image: {
          src: '/Cards/N01/N01-021.webp',
          alt: 'Suigetsu Hozuki N01-021 card',
          width: 480,
          height: 670,
        },
      },
      {
        heading: 'Ino Yamanaka — new art, no effect, new stats',
        paragraphs: [
          'Before: 5 Power / 8 HP with the Ino-Shika-Cho effect. With Shikamaru and Choji on the field, all three gained Rush and +5 Power. Damage 2.',
          'Now: 7 Power / 7 HP with no effect. Damage increases to 3, and the artwork is new.',
        ],
        image: { src: '/Cards/N01/N01-011.webp', alt: 'Ino Yamanaka N01-011 card', width: 480, height: 670 },
      },
      {
        heading: 'Jugo — new art, no effect, higher damage',
        paragraphs: [
          'Before: 9 Power / 7 HP. When Attacking, reveal the top card of your deck; a non-EX Sasuke or {The Taka} card could be summoned. Damage 2.',
          'Now: 7 Power / 7 HP with no effect, but damage increases to 3.',
        ],
        image: { src: '/Cards/N01/N01-019.webp', alt: 'Jugo N01-019 card', width: 480, height: 670 },
      },
      {
        heading: 'Sakura Haruno — new art, one less damage',
        paragraphs: [
          'Before: Damage 2 with the Gen Con 2026 artwork.',
          'Now: Damage 1 with new Jump Festa 2027 artwork.',
        ],
        image: { src: '/Cards/N01/N01-020.webp', alt: 'Sakura Haruno N01-020 card', width: 480, height: 670 },
        cta: {
          prefix: 'Compare the revealed cards in',
          label: 'Cards List',
          href: '/cards-list/',
          suffix: '.',
        },
      },
    ],
    relatedCardIds: [],
    relatedGuideSlugs: [],
  },
  {
    slug: 'naruto-card-game-full-calendar-2027-2028',
    title: 'Every Date You Need: From First Demos to Grand Finals',
    summary:
      'Save the full NARUTO CARD GAME calendar, from January 2027 demo registrations and the first in-store sessions to the June launch, Championship qualifiers and the March 2028 Grand Finals.',
    category: 'Events',
    publishedAt: '2026-12-22',
    sourceLabel: 'NARUTO CARD GAME event and release calendar',
    sourceUrl: '/news/',
    featured: true,
    image: {
      src: '/assets/visuals/demo_deck_set.webp',
      alt: 'NARUTO CARD GAME Demo Deck set',
      width: 869,
      height: 715,
    },
    imageOverlayText: 'Full Calendar 2027–2028',
    showContents: true,
    confirmedFacts: [],
    sections: [
      {
        heading: 'Wave 1 and Wave 2 : January to March 2027',
        tocLabel: 'January to March 2027 · Waves 1 and 2 demos',
        paragraphs: [
          'Wave 1 runs from February 5 to February 19, 2027, and Wave 2 runs from February 19 to March 5, 2027. Registration is planned to open on BANDAI TCG+ in January, with free Demo Deck distribution beginning from January through March.',
          'Check the tables below to find the participating events closest to you. Store schedules may differ by location, so confirm the details on BANDAI TCG+ before attending.',
        ],
        image: {
          src: '/assets/visuals/demo_deck_set.webp',
          alt: 'NARUTO CARD GAME Demo Deck set for in-store demos',
          width: 869,
          height: 715,
        },
        tables: [
          {
            heading: 'Asia',
            headers: ['Date', 'Store', 'Localisation'],
            rows: [
              ['Japan', 'Dragon Star Ikebukuro', 'Tokyo', 'Jan 16'],
              ['Japan', 'Hobby Station Omiya', 'Saitama', 'Jan 17'],
              ['Japan', 'Lepton Sun Mall', 'Hiroshima', 'Jan 23'],
              ['Japan', 'Yellow Submarine Magicers Fukuoka', 'Fukuoka', 'Jan 24'],
              ['Japan', 'Card Lab Ikebukuro', 'Tokyo', 'Jan 31'],
              ['Japan', 'Card Box Nihonbashi', 'Osaka', 'Feb 7'],
              ['Japan', 'Oretan Matsuyama', 'Ehime', 'Feb 11'],
              ['Japan', 'Fullcomp PLAYERSCENTER Sendai Ekimae', 'Sendai', 'Feb 14'],
              ['Japan', 'GIRAFULL Kyoto', 'Kyoto', 'Mar 14'],
              ['Japan', 'TCG Shop 193 Osu', 'Aichi', 'Mar 20'],
              ['Japan', 'Tournament Center Batroco Sapporo Odori', 'Hokkaido', 'Mar 21'],
              ['Hong Kong', 'TOP 3 CARD GAME', 'Cheung Sha Wan', 'Jan 11 · 19:30'],
              ['Hong Kong', 'KEZ TCG SHOP', 'Hung Hom', 'Jan 14 · 20:30'],
              ['Hong Kong', 'Battle Phase', 'Kwai Chung', 'Jan 24 · 14:30'],
              ['Hong Kong', 'Carder Toysplace', 'San Po Kong', 'Jan 31 · 15:00'],
              ['Hong Kong', 'T.O.Y.C. Infinity', 'Central', 'Jan 31 & Feb 21 · 15:00'],
              ['Hong Kong', 'BTS X 番長', 'Kwun Tong', 'Feb 13 · 16:00'],
              ['Hong Kong', '異次元卓遊社', 'Tin Hau', 'Feb 14 · 16:00'],
              ['Philippines', 'PopCulture Community', 'Quezon City', 'Jan 19 · 19:30'],
              ['Philippines', 'Courtside Galleria', 'Quezon City', 'Feb 7 · 13:00'],
              ['Indonesia', 'Raku Hobby Shop', 'Surabaya', 'Jan 24 · 14:30'],
              ['Indonesia', 'Gattchaa Hobby Store', 'Batam', 'Feb 7 · 15:00'],
              ['Thailand', 'Quest Boardgame', 'Bangkok', 'Jan 9 · 11:00'],
              ['Thailand', 'Nx Gallery – Esplanade', 'Bangkok', 'Jan 9 · 11:00'],
              ['Thailand', 'Kluea TCG', 'Bangkok', 'Jan 9 · 13:00'],
              ['Thailand', 'Shiny Card', 'Bangkok', 'Jan 9 · 19:00'],
              ['Thailand', 'Fullhouse', 'Nonthaburi', 'Jan 15 · 18:00'],
              ['Thailand', 'Halouis Home', 'Bangkok', 'Jan 16 · 12:00'],
              ['Thailand', 'GH_Cardgames', 'Bangkok', 'Jan 16 · 14:00'],
              ['Thailand', 'BFT Rare Finds Trading', 'Bangkok', 'Jan 30 · 14:30'],
              ['Malaysia', 'Pixbros Trading', 'Pulau Pinang', 'Jan 9 · 15:00'],
              ['Malaysia', 'Card Genesis Sdn. Bhd.', 'Kuching', 'Jan 9 · 20:00'],
              ['Malaysia', 'Toysbar', 'Petaling Jaya', 'Jan 10 · 13:00'],
              ['Malaysia', 'DeckOutDen Enterprise', 'Kajang', 'Jan 17 · 14:00'],
              ['Malaysia', 'GAMER MISI', 'Johor', 'Jan 24 · 20:30'],
              ['Singapore', 'Ah Kit Shop', 'Singapore', 'Jan 16 · 12:00'],
              ['Singapore', 'Happyland Collectibles', 'Singapore', 'Jan 16 · 16:00'],
              ['Singapore', 'SC Collection', 'Singapore', 'Jan 22 · 19:30'],
              ['Singapore', 'Kouriten SG', 'Singapore', 'Feb 13 · 14:00'],
              ['Taiwan', '玩樂基地 OrionGame Base', 'Taipei', 'Jan 30 · 16:00'],
              ['Taiwan', 'New Age Card Shop', 'Hsinchu', 'Feb 9 · 13:30'],
              ['Taiwan', 'Yakima House', 'New Taipei', 'Feb 16 · 19:30'],
            ],
          },
          {
            heading: 'Europe',
            headers: ['Date', 'Store', 'Localisation'],
            rows: [
              ['Italy', 'Nel Multiverso', 'Caronno Pertusella', 'Feb 6, 10 & 17 · Wave 1'],
              ['Germany', 'KTCards', 'Kaltenkirchen', 'Feb 13 & 16 · Wave 1'],
              ['Netherlands', 'Play Our Games*', 'Netherlands', 'Feb 9, 12 & 14 · Wave 1'],
              ['Spain', 'Elius', 'Gandia', 'Date TBA · Wave 1'],
              ['Spain', 'Estalia', 'Córdoba, Andalusia', 'Date TBA · Wave 1'],
              ['Spain', 'TCGmanShop', 'Gijón', 'Feb 6, 14 & 19 · Wave 1'],
              ['Spain', 'Dragonctstore', 'Cartagena', 'Feb 11, 15 & 18 · Wave 1'],
              ['Italy', 'Defcon 2.0', 'Castellanza', 'Feb 19 & 26 · Wave 2'],
              ['Spain', 'La Torre Karin Store', 'Zaragoza', 'Feb 20 & 27 · Wave 2'],
              ['Spain', 'Va de Jocs', 'Mataró', 'Feb 20 & 27 · Wave 2'],
              ['Netherlands', 'TCG Kings', 'Roosendaal', 'Feb 20 & 27 · Wave 2'],
              ['Italy', 'MillenniuM Store', 'Concorezzo', 'Feb 21 & 28 · Wave 2'],
              ['Italy', 'Toon Kingdom', 'Catania', 'Date TBA · Wave 2'],
              ['Portugal', 'My TCG Academia', 'Torres Vedras', 'Mar 20'],
              ['Spain', 'Toreka Games', 'Granollers', 'Mar 20'],
            ],
          },
          {
            heading: 'Americas',
            headers: ['Date', 'Store', 'Localisation'],
            rows: [
              ['Brazil', 'Cartas e Dados', 'Florianópolis', 'Feb 20 & 21 · Wave 2'],
              ['Brazil', 'Rockandaxe', 'Goiânia', 'Mar 3 · Wave 2'],
              ['USA', 'Waffles and Enthusiasm', 'Conshohocken, PA', 'Feb 19 & 26 · 7 PM'],
              ['USA', 'XP Store', 'Flowery Branch, GA', 'Feb 19 & 24 · 19:00'],
              ['Canada', "Wizard's Tower", 'Nepean, Ontario', 'Feb 24 & Mar 2 · Time TBA'],
              ['USA', 'Pop Stop Poke Shop', 'Bradley Beach, NJ', 'Feb 21 · 3 PM'],
              ['USA', 'Cosmic Destroyers', 'Milwaukee, WI', 'Date TBA'],
              ['USA', 'Legends', 'USA', 'Date TBA'],
              ['Chile', 'The Mulligan TCG', 'Chile', 'Date TBA'],
              ['Chile', 'Tea Coffee & Games', 'Providencia, Santiago', 'March 2027'],
              ['Ecuador', 'Glitch City', 'Guayaquil', 'Apr 3'],
            ],
          },
        ],
      },
      {
        heading: 'April 2027 : Super Pre-Release Event',
        tocLabel: 'April 2027 · Super Pre-Release Event',
        paragraphs: [
          'The Super Pre-Release Event begins in April 2027. Participants can get the Limited Starter Set featuring Naruto and Sasuke early, together with a special Summon Card for participants.',
        ],
        image: {
          src: '/assets/visuals/lz-naruto-card-game-super-pre-release-event-avril-2027.webp',
          alt: 'NARUTO CARD GAME Super Pre-Release Event April 2027 announcement',
          width: 1024,
          height: 1024,
        },
      },
      {
        heading: 'June 25, 2027 : worldwide release',
        tocLabel: 'June 25, 2027 · Worldwide release',
        paragraphs: [
          'Booster Pack NT-01 ENTER: Naruto Uzumaki and the three Starter Decks release worldwide on June 25, 2027.',
        ],
        image: {
          src: '/assets/visuals/display_n01.webp',
          alt: 'NARUTO CARD GAME NT-01 ENTER: Naruto Uzumaki display',
          width: 1024,
          height: 1024,
        },
      },
      {
        heading: 'June 26, 2027 : Japan release and Jump Festa reveals',
        tocLabel: 'June 26, 2027 · Japan release and Jump Festa',
        paragraphs: [
          'The Japan release follows on June 26, 2027. The launch period also connects to the Jump Festa 2027 reveals, including a brand-new illustration by Masashi Kishimoto.',
          'The first four Booster Pack release dates and the competitive Championship Roadmap have also been revealed: NT-01 in June 2027, NT-02 in September 2027, NT-03 in December 2027 and NT-04 in March 2028.',
        ],
        image: {
          src: '/assets/visuals/lz-naruto-card-game-illustration-masashi-kishimoto-booster-01.webp',
          alt: 'New original Masashi Kishimoto illustration for NARUTO CARD GAME Booster Pack 01',
          width: 1024,
          height: 1024,
        },
        cardIds: ['SAMPLE-19', 'SAMPLE-20', 'SAMPLE-21'],
      },
      {
        heading: 'August 2027 : Championship qualifiers begin',
        tocLabel: 'August 2027 · Championship qualifiers',
        paragraphs: [
          'Championship qualifiers begin in August 2027, starting the competitive road toward the NARUTO CARD GAME World Championship.',
        ],
      },
      {
        heading: 'September 2027 to March 2028 : Booster Pack releases',
        tocLabel: 'September 2027 to March 2028 · Booster Pack releases',
        paragraphs: [
          'The next booster releases are scheduled throughout the competitive season: NT-02 in September 2027, NT-03 in December 2027 and NT-04 in March 2028.',
        ],
        table: {
          headers: ['Product', 'Planned release'],
          rows: [
            ['NT-01 ENTER: Naruto Uzumaki', 'June 25, 2027 worldwide · June 26 in Japan'],
            ['NT-02', 'September 2027'],
            ['NT-03', 'December 2027'],
            ['NT-04', 'March 2028'],
          ],
        },
      },
      {
        heading: 'March 2028 : Grand Finals',
        tocLabel: 'March 2028 · Grand Finals',
        paragraphs: [
          'The Grand Finals take place in March 2028, closing the first Championship cycle and crowning the first NARUTO CARD GAME World Champion.',
        ],
        closingNavigation: {
          before: 'Keep following the latest event updates in',
          firstLabel: 'News',
          between: 'and explore the revealed cards in',
          secondLabel: 'Cards List',
          firstHref: '/news/',
          secondHref: '/cards-list/',
          after: '.',
        },
      },
    ],
    relatedCardIds: [],
    relatedGuideSlugs: [],
  },
];

export const quickUpdates: NewsArticle[] = [
  {
    slug: 'orochimaru-sword-of-kusanagi-card-reveal',
    title: 'Orochimaru Card Reveal',
    summary: 'A new NARUTO CARD GAME card featuring Orochimaru and the Sword of Kusanagi has been revealed.',
    category: 'Card Reveals',
    publishedAt: '2026-10-30',
    sourceLabel: 'NARUTO CARD GAME quick update',
    sourceUrl: '/news/#roadmap',
    featured: false,
    previewImage: {
      src: '/Cards/N01/SAMPLE-1.webp',
      alt: 'Orochimaru with the Sword of Kusanagi NARUTO CARD GAME card',
      width: 480,
      height: 670,
    },
    confirmedFacts: [],
    sections: [],
    relatedCardIds: [],
    relatedGuideSlugs: [],
  },
  {
    slug: 'itachi-uchiha-card-reveal',
    title: 'Itachi Uchiha Card Reveal',
    summary: 'Another Itachi Uchiha card has been revealed for the NARUTO CARD GAME.',
    category: 'Card Reveals',
    publishedAt: '2026-10-30',
    sourceLabel: 'NARUTO CARD GAME quick update',
    sourceUrl: '/news/#roadmap',
    featured: false,
    previewImage: {
      src: '/Cards/N01/SAMPLE-6.webp',
      alt: 'Itachi Uchiha NARUTO CARD GAME card',
      width: 480,
      height: 670,
    },
    confirmedFacts: [],
    sections: [],
    relatedCardIds: [],
    relatedGuideSlugs: [],
  },
  {
    slug: 'dubai-tabletop-me-2026-quick-update',
    title: 'NARUTO CARD GAME Is Coming to Dubai',
    summary:
      'NARUTO CARD GAME is heading to @tabletop.me 2026 in Dubai from November 6–8, 2026, with free official tutorial sessions and on-site registration.',
    category: 'Events',
    publishedAt: '2026-10-26',
    sourceLabel: 'NARUTO CARD GAME quick update',
    sourceUrl: '/news/#roadmap',
    featured: false,
    confirmedFacts: [],
    sections: [],
    relatedCardIds: [],
    relatedGuideSlugs: [],
  },
];

export const roadmapArticles: NewsArticle[] = [
  {
    slug: 'tutorial-sessions-roadmap',
    title: 'Tutorial Sessions: October 2026 to early 2027',
    summary:
      'Bandai’s official roadmap confirms Tutorial Sessions at events around the world from October 2026 into early 2027.',
    category: 'Official News',
    sourceLabel: 'NARUTO CARD GAME Official Website — Roadmap',
    sourceUrl: 'https://www.naruto-cardgame.com/en/welcome/',
    featured: false,
    confirmedFacts: [
      'The roadmap schedules Tutorial Sessions from October 2026 into early 2027.',
      'Bandai says Tutorial Sessions will be held at events around the world.',
      'The roadmap does not give one shared registration process or a final complete event list.',
    ],
    sections: [
      {
        heading: 'Tutorial Sessions Explained',
        paragraphs: [
          'Bandai’s NARUTO CARD GAME roadmap lists Tutorial Sessions from October 2026 into early 2027, before the planned Summer 2027 worldwide release. These sessions are intended to let players discover the NARUTO CARD GAME and learn how it works before launch.',
          'The roadmap says the sessions will be held at events around the world. Event-specific participation rules and promotional items can differ, so they should not be treated as general Tutorial Session rules.',
        ],
      },
      {
        heading: 'Tutorial Session Events',
        paragraphs: [
          'These event articles collect the Tutorial Session information currently confirmed on NarutoCardGuide. Open an event article for its local schedule, registration details and any rewards or promotions specifically announced for that event.',
        ],
        eventLinks: [
          {
            title: 'New York Comic Con 2026',
            date: 'October 8–11, 2026',
            href: '/news/new-york-comic-con-2026-event-information/',
          },
          {
            title: 'PAX Aus 2026',
            date: 'October 9–11, 2026',
            href: '/news/pax-aus-2026-event-information/',
          },
          {
            title: 'SPIEL Essen',
            date: 'October 22–25, 2026',
            href: '/news/spiel-essen-2026-event-information/',
          },
          {
            title: 'Paris Games Week',
            date: 'October 22–25, 2026',
            href: '/news/paris-games-week-2026-event-information/',
          },
          {
            title: 'Lucca Comics & Games',
            date: 'October 28–November 1, 2026',
            href: '/news/lucca-comics-games-2026-event-information/',
          },
          {
            title: 'BANDAI CARD GAMES Fest 26-27 in London',
            date: 'January 15–17, 2027',
            href: '/news/bandai-card-games-fest-london-2027/',
          },
        ],
      },
      {
        heading: 'Rewards and Event Conditions',
        paragraphs: [
          'Rewards and participation conditions may vary by event. Some event announcements list a CP-001 Chakra Card, a Logo Sticker or another promotion, while other events may not list the same items. No single reward is confirmed for every Tutorial Session.',
          'Bandai has not published a single global registration process, a complete worldwide list of Tutorial Sessions, or the full early-2027 schedule on the roadmap page.',
        ],
      },
      {
        heading: 'Tutorial Sessions Timeline',
        paragraphs: [
          'October 2026 → Late 2026 → Early 2027 → Worldwide Release: Summer 2027',
          'The currently listed events begin in October 2026 and continue through the London event in January 2027. The roadmap provides the broader early-2027 period, but does not give additional exact Tutorial Session dates.',
        ],
        links: [
          {
            label: 'Read the NARUTO CARD GAME Worldwide Release – Summer 2027 article →',
            href: '/news/naruto-card-game-worldwide-release-summer-2027/',
          },
        ],
      },
    ],
    relatedCardIds: [],
    relatedGuideSlugs: [],
  },
  {
    slug: 'naruto-card-game-worldwide-release-summer-2027',
    title: 'NARUTO CARD GAME Worldwide Release – Summer 2027',
    summary:
      'The NARUTO CARD GAME is confirmed for a simultaneous worldwide release in Summer 2027; Bandai has not announced the exact release date yet.',
    category: 'Official News',
    sourceLabel: 'NARUTO CARD GAME Official Website — Roadmap',
    sourceUrl: 'https://www.naruto-cardgame.com/en/welcome/',
    featured: false,
    confirmedFacts: [
      'NARUTO CARD GAME is scheduled for a worldwide release in Summer 2027.',
      'Bandai has confirmed a simultaneous worldwide release.',
      'An exact release date has not yet been announced.',
    ],
    sections: [
      {
        heading: 'Worldwide Release Confirmed',
        paragraphs: [
          'Bandai has confirmed that NARUTO CARD GAME will receive a simultaneous worldwide release in Summer 2027. This means the planned launch is global rather than limited to Japan or one specific region.',
          'A worldwide release is an important milestone because players in different regions are being included in the same announced launch window. The exact launch details are still to be confirmed by Bandai.',
        ],
      },
      {
        heading: 'Release Window',
        paragraphs: [
          'Summer 2027 is the confirmed release window for the NARUTO CARD GAME.',
          'Bandai has not announced an exact release date or a specific month. This page will be updated when an official date is published.',
        ],
      },
      {
        heading: 'What We Know So Far',
        paragraphs: [
          'The confirmed information is that NARUTO CARD GAME is planned for a simultaneous worldwide release in Summer 2027. No region-specific launch difference has been announced in the roadmap information currently available.',
          'The current announcement confirms the release window and global launch approach, but does not yet provide a complete launch product or purchasing plan.',
        ],
      },
      {
        heading: "What Hasn't Been Announced Yet",
        paragraphs: [
          'Bandai has not yet announced the exact release date, launch products, prices, card lists, store availability, or pre-order information for the worldwide release. This article will only add those details when they are officially confirmed.',
        ],
      },
      {
        heading: 'Road to Release',
        paragraphs: [
          'Bandai’s roadmap schedules Tutorial Sessions and events from 2026 into early 2027 ahead of the worldwide release. These activities are part of the announced path toward launch, but they do not add an earlier release date.',
          '2026 / early 2027 → Tutorial Sessions & events → Summer 2027 → Worldwide release',
        ],
      },
    ],
    relatedCardIds: [],
    relatedGuideSlugs: [],
  },
];

export const timelineItems: TimelineItem[] = [
  ...news
    .filter((article): article is NewsArticle & { publishedAt: string } => Boolean(article.publishedAt))
    .map((article) => ({
      id: `news-${article.slug}`,
      title: article.title,
      summary: article.summary,
      type: 'Official news' as const,
      date: article.publishedAt,
      dateLabel: article.publishedAt,
      sourceUrl: article.sourceUrl,
      articleSlug: article.slug,
    })),
  {
    id: 'nycc-2026',
    title: 'New York Comic Con 2026',
    summary:
      'Tutorial Sessions are listed by Bandai; the official roadmap says new information will be revealed here.',
    type: 'Event',
    date: '2026-10-08',
    dateLabel: 'October 8–11, 2026',
    sourceUrl: 'https://www.naruto-cardgame.com/en/news/nycc-2026.php',
    articleSlug: 'new-york-comic-con-2026-event-information',
  },
  {
    id: 'pax-aus-2026',
    title: 'PAX Aus 2026',
    summary: 'Bandai lists NARUTO CARD GAME Tutorial Sessions at PAX Aus in Melbourne.',
    type: 'Event',
    date: '2026-10-09',
    dateLabel: 'October 9–11, 2026',
    sourceUrl: 'https://www.naruto-cardgame.com/en/news/paxaus-2026.php',
    articleSlug: 'pax-aus-2026-event-information',
  },
  {
    id: 'premier-demo-events-2027',
    title: 'Premier Demo Events & Demo Deck Distribution',
    summary:
      'January 2027: BANDAI TCG+ sign-ups are planned to open, with free Demo Deck distribution running from January through March ahead of Waves 1 and 2.',
    type: 'Roadmap',
    date: '2027-01-01',
    dateLabel: 'Q1 2027',
    sourceUrl: '',
    articleSlug: 'naruto-card-game-full-calendar-2027-2028',
  },
  {
    id: 'demo-waves-2027',
    title: 'In-Store Demo Waves 1 & 2',
    summary:
      'Wave 1 runs from February 5 to 19, 2027, followed by Wave 2 from February 19 to March 5, with participating stores across Europe and the Americas.',
    type: 'Roadmap',
    date: '2027-02-05',
    dateLabel: 'February 5–March 5, 2027',
    sourceUrl: '',
    articleSlug: 'naruto-card-game-full-calendar-2027-2028',
  },
  {
    id: 'spiel-essen-2026',
    title: 'SPIEL Essen 2026',
    summary: 'NARUTO CARD GAME Tutorial Sessions at Messe Essen, Germany.',
    type: 'Event',
    date: '2026-10-22',
    dateLabel: 'October 22–25, 2026',
    sourceUrl: 'https://www.naruto-cardgame.com/en/news/spielessen-2026.php',
    articleSlug: 'spiel-essen-2026-event-information',
  },
  {
    id: 'paris-games-week-2026',
    title: 'Paris Games Week 2026',
    summary: 'NARUTO CARD GAME Tutorial Sessions at Paris Expo Porte de Versailles, France.',
    type: 'Event',
    date: '2026-10-22',
    dateLabel: 'October 22–25, 2026',
    sourceUrl: 'https://www.naruto-cardgame.com/en/news/parisgamesweek-2026.php',
    articleSlug: 'paris-games-week-2026-event-information',
  },
  {
    id: 'lucca-2026',
    title: 'Lucca Comics & Games 2026',
    summary: 'NARUTO CARD GAME Tutorial Sessions in Lucca, Italy.',
    type: 'Event',
    date: '2026-10-28',
    dateLabel: 'October 28–November 1, 2026',
    sourceUrl: 'https://www.naruto-cardgame.com/en/news/lucca-2026.php',
    articleSlug: 'lucca-comics-games-2026-event-information',
  },
  {
    id: 'tabletop-me-dubai-2026',
    title: 'NARUTO CARD GAME at @tabletop.me 2026',
    summary:
      'Free tutorial sessions at The Concourse Convention Center, Dubai Outlet Mall, Dubai, UAE. On-site registration is planned; festival admission is required.',
    type: 'Event',
    date: '2026-11-06',
    dateLabel: 'November 6–8, 2026',
    sourceUrl: 'https://www.instagram.com/tabletop.me/',
    showSource: false,
    linkable: false,
  },
  {
    id: 'bandai-card-games-fest-orlando-2027',
    title: 'BANDAI CARD GAMES Fest 26-27 in Orlando',
    summary:
      'Orange County Convention Center, Orlando, FL. Pre-registration required; tournament participants only.',
    type: 'Event',
    date: '2027-01-07',
    dateLabel: 'January 7–10, 2027',
    sourceUrl: 'https://maps.app.goo.gl/x2GkVzAar98j5Zke6',
    showSource: false,
    linkable: false,
  },
  {
    id: 'japan-preview-events-2027',
    title: '11 NARUTO CARD GAME Preview Events Confirmed Across Japan',
    summary:
      'Eleven preview events are confirmed across Tokyo, Saitama, Hiroshima, Fukuoka, Osaka, Ehime, Sendai, Kyoto, Aichi and Hokkaido from January through March 2027.',
    type: 'Event',
    date: '2027-01-16',
    dateLabel: 'January–March 2027',
    sourceUrl: 'https://www.naruto-cardgame.com/en/welcome/',
    articleSlug: 'official-demo-events-announced-worldwide-premier-demo-event',
  },
  {
    id: 'london-2027',
    title: 'BANDAI CARD GAMES Fest 26-27 London',
    summary: 'Bandai lists a NARUTO CARD GAME Tutorial Session at ExCeL London.',
    type: 'Event',
    date: '2027-01-15',
    dateLabel: 'January 15–17, 2027',
    sourceUrl: 'https://www.naruto-cardgame.com/en/news/bcgfes26-27-london.php',
    articleSlug: 'bandai-card-games-fest-london-2027',
  },
  {
    id: 'super-pre-release-and-first-products-2027',
    title: 'Super Pre-Release Events & First Products',
    summary:
      'April 2027: the Super Pre-Release Event offers the Limited Starter Set featuring Naruto and Sasuke, plus a special participant Summon Card.',
    type: 'Roadmap',
    date: '2027-04-01',
    dateLabel: 'Q2 2027',
    sourceUrl: '',
    articleSlug: 'naruto-card-game-full-calendar-2027-2028',
  },
  {
    id: 'worldwide-release',
    title: 'Worldwide Release: NT-01 and Starter Decks',
    summary:
      'Booster Pack NT-01 ENTER: Naruto Uzumaki and the three Starter Decks release worldwide on June 25, 2027.',
    type: 'Roadmap',
    date: '2027-06-25',
    dateLabel: 'June 25, 2027',
    sourceUrl: '',
    articleSlug: 'naruto-card-game-full-calendar-2027-2028',
  },
  {
    id: 'japan-release-2027',
    title: 'Japan Release & Jump Festa Reveals',
    summary:
      'June 26, 2027: the Japan release follows, alongside the Masashi Kishimoto illustration and the revealed Booster Pack release roadmap.',
    type: 'Roadmap',
    date: '2027-06-26',
    dateLabel: 'June 26, 2027',
    sourceUrl: '',
    articleSlug: 'naruto-card-game-full-calendar-2027-2028',
  },
  {
    id: 'championship-roadmap-and-booster-releases',
    title: 'Championship Qualifiers & Booster Releases',
    summary:
      'August 2027: Championship qualifiers begin. NT-02 follows in September, NT-03 in December and NT-04 in March 2028.',
    type: 'Roadmap',
    date: '2027-08-01',
    dateLabel: 'August 2027–March 2028',
    sourceUrl: '',
    articleSlug: 'naruto-card-game-full-calendar-2027-2028',
  },
  {
    id: 'championship-finals-2028',
    title: 'Grand Finals',
    summary:
      'March 2028: the Grand Finals close the first Championship cycle and crown the first NARUTO CARD GAME World Champion.',
    type: 'Roadmap',
    date: '2028-03-01',
    dateLabel: 'March 2028',
    sourceUrl: '',
    articleSlug: 'naruto-card-game-full-calendar-2027-2028',
  },
];
const starterDeckCards: Card[] = (
  [
    ['ST01-001', 'ST01-001.webp', 'ST01', 'Starter Deck', '/Cards/ST01/'],
    ['ST02-001', 'ST02-001.webp', 'ST02', 'Starter Deck', '/Cards/ST02/'],
    ['ST03-001', 'ST03-001.webp', 'ST03', 'Starter Deck', '/Cards/ST03/'],
  ] as const
).map(([id, filename, setCode, setName, directory]) => ({
  id,
  slug: id.toLowerCase(),
  name: id,
  setCode,
  setName,
  image: {
    src: `${directory}${filename}`,
    alt: `${id} card`,
    width: 600,
    height: 837,
  },
  confirmedFields: [],
  updatedAt: '2026-12-19',
  sourceLabel: 'NarutoCardGuide card archive',
  sourceUrl: '/cards-list/',
  printings: [],
  relatedNewsSlugs: [],
  relatedGuideSlugs: [],
}));

const pcc0Cards: Card[] = (
  [
    ['PCC0-C-001', 'PCC0-C-001.webp', 'CHAKRA', 'Chakra Cards', '/Cards/Chakra cards/'],
    ['PCC0-C-002', 'PCC0-C-002.webp', 'CHAKRA', 'Chakra Cards', '/Cards/Chakra cards/'],
    ['PCC0-C-003', 'PCC0-C-003.webp', 'CHAKRA', 'Chakra Cards', '/Cards/Chakra cards/'],
    ['PCC0-C-004', 'PCC0-C-004.webp', 'CHAKRA', 'Chakra Cards', '/Cards/Chakra cards/'],
    ['PCC0-C-005', 'PCC0-C-005.webp', 'CHAKRA', 'Chakra Cards', '/Cards/Chakra cards/'],
    ['PCC0-S-001', 'PCC0-S-001.webp', 'SUMMON', 'Summon Cards', '/Cards/Summon cards/'],
  ] as const
).map(([id, filename, setCode, setName, directory]) => ({
  id,
  slug: id.toLowerCase(),
  name: id,
  setCode,
  setName,
  image: {
    src: `${directory}${filename}`,
    alt: `${id} card`,
    width: 600,
    height: 838,
  },
  confirmedFields: [],
  updatedAt: '2026-10-11',
  sourceLabel: 'NarutoCardGuide card archive',
  sourceUrl: '/cards-list/',
  printings: [],
  relatedNewsSlugs: ['premium-card-collection-vol-00-chakra-set-revealed'],
  relatedGuideSlugs: [],
}));

const specialCards: Card[] = [
  {
    id: 'C-001',
    slug: 'c-001',
    name: 'C-001',
    setCode: 'CHAKRA',
    setName: 'Chakra Cards',
    image: {
      src: '/Cards/Chakra cards/C-001.webp',
      alt: 'C-001 card',
      width: 600,
      height: 838,
    },
    confirmedFields: [],
    updatedAt: '2026-09-29',
    sourceLabel: 'NarutoCardGuide card archive',
    sourceUrl: '/cards-list/',
    printings: [],
    relatedNewsSlugs: [],
    relatedGuideSlugs: [],
  },
  {
    id: 'CP-001',
    slug: 'cp-001',
    name: 'CP-001',
    setCode: 'CHAKRA',
    setName: 'Chakra Cards',
    image: {
      src: '/Cards/Chakra cards/CP-001.webp',
      alt: 'CP-001 card',
      width: 600,
      height: 838,
    },
    confirmedFields: [],
    updatedAt: '2026-09-29',
    sourceLabel: 'NarutoCardGuide card archive',
    sourceUrl: '/cards-list/',
    printings: [],
    relatedNewsSlugs: [],
    relatedGuideSlugs: [],
  },
  {
    id: 'CP-001-CON',
    slug: 'cp-001-con',
    name: 'CP-001-CON',
    setCode: 'CHAKRA',
    setName: 'Chakra Cards',
    image: {
      src: '/Cards/Chakra cards/CP-001-CON.webp',
      alt: 'CP-001-CON card',
      width: 600,
      height: 838,
    },
    confirmedFields: [],
    updatedAt: '2026-12-29',
    sourceLabel: 'NarutoCardGuide card archive',
    sourceUrl: '/cards-list/',
    printings: [],
    relatedNewsSlugs: [],
    relatedGuideSlugs: [],
  },
  {
    id: 'CP-001-YANKEES',
    slug: 'cp-001-yankees',
    name: 'CP-001-YANKEES',
    setCode: 'CHAKRA',
    setName: 'Chakra Cards',
    image: {
      src: '/Cards/Chakra cards/CP-001-YANKEES.webp',
      alt: 'CP-001-YANKEES card',
      width: 600,
      height: 838,
    },
    confirmedFields: [],
    updatedAt: '2026-12-29',
    sourceLabel: 'NarutoCardGuide card archive',
    sourceUrl: '/cards-list/',
    printings: [],
    relatedNewsSlugs: [],
    relatedGuideSlugs: [],
  },
  {
    id: 'S-001',
    slug: 's-001',
    name: 'S-001',
    setCode: 'SUMMON',
    setName: 'Summon Cards',
    image: {
      src: '/Cards/Summon cards/S-001.webp',
      alt: 'S-001 card',
      width: 600,
      height: 838,
    },
    confirmedFields: [],
    updatedAt: '2026-12-29',
    sourceLabel: 'NarutoCardGuide card archive',
    sourceUrl: '/cards-list/',
    printings: [],
    relatedNewsSlugs: [],
    relatedGuideSlugs: [],
  },
  {
    id: 'SP-001',
    slug: 'sp-001',
    name: 'SP-001',
    setCode: 'SUMMON',
    setName: 'Summon Cards',
    image: {
      src: '/Cards/Summon cards/SP-001.webp',
      alt: 'SP-001 card',
      width: 600,
      height: 838,
    },
    confirmedFields: [],
    updatedAt: '2026-12-29',
    sourceLabel: 'NarutoCardGuide card archive',
    sourceUrl: '/cards-list/',
    printings: [],
    relatedNewsSlugs: [],
    relatedGuideSlugs: [],
  },
];

export const cards: Card[] = [...n01Cards, ...starterDeckCards, ...specialCards, ...pcc0Cards];
export const guides: Guide[] = [
  {
    slug: 'complete-naruto-card-game-rules',
    title: 'Complete Naruto Card Game Rules',
    summary: 'A clear starting point for understanding the flow of a NARUTO CARD GAME match.',
    category: 'Rules',
    difficulty: 'Beginner',
    readingTime: '5 min read',
    verifiedAt: '2026-09-25',
    image: {
      src: '/assets/visuals/complete-rules-guide-cards.webp',
      alt: 'Chakra, Naruto Leader, and Summon cards arranged in a dark vermilion composition',
      width: 1664,
      height: 936,
    },
    sections: [
      {
        id: 'introduction',
        heading: 'Who this guide is for',
        paragraphs: [
          'This guide is for someone who has never played the NARUTO CARD GAME. It explains the parts of a game that Bandai has publicly described so far, so you can understand the game’s purpose and the role of its main cards.',
          'The game is still in development. Bandai has not yet published a complete English rulebook covering every phase, timing window, or combat procedure.',
        ],
        callout: {
          label: 'Update note',
          text: 'This article is based on the official NARUTO CARD GAME website and Bandai’s July 29, 2026 announcement. It will be updated when Bandai publishes more complete rules.',
        },
      },
      {
        id: 'the-goal',
        heading: 'The goal of the game',
        paragraphs: [
          'Each player builds a deck around one Leader card. Your goal is to reduce your opponent’s Leader Life to 0. When the opposing Leader reaches 0 Life, you win the game.',
          'Characters form the front line of the battle. They can battle opposing Characters or the opposing Leader, while some Characters can also use Ninjutsu by paying Chakra.',
        ],
      },
      {
        id: 'what-you-need',
        heading: 'What you need to play',
        paragraphs: [
          'The official materials currently describe the following cards for each player. The 50-card main deck is separate from the Leader, Chakra cards, and Summon card.',
        ],
        table: {
          headers: ['Cards', 'Confirmed role'],
          rows: [
            [
              '1 Leader',
              'The card your deck is built around. Its color determines the cards you can use, and it has Life.',
            ],
            [
              '50-card main deck',
              'The main deck contains the cards you play during the game. Official materials identify Character and EX Character cards as part of the game’s card types.',
            ],
            ['5 Chakra cards', 'Used as costs for Support effects such as Ninjutsu.'],
            ['1 Summon card', 'Required to play Character cards onto the battlefield.'],
          ],
        },
        image: {
          src: '/assets/visuals/board.webp',
          alt: 'Schematic NARUTO CARD GAME play area showing the Character, Support, Leader, Deck, Trash, Summon, and Chakra areas',
        },
        links: [{ label: "Click here to view the game's Cards List.", href: '/cards-list/' }],
      },
      {
        id: 'card-types-and-zones',
        heading: 'The card types and main areas',
        paragraphs: ['NARUTO CARD GAME currently uses five card types.'],
        cards: [
          {
            text: 'Leader : Your deck is built around this card. Its color determines which cards you can use, and its Life is the target of the game.',
            image: { src: '/Cards/N01/N01-001.webp', alt: 'Leader card example' },
          },
          {
            text: 'Characters : Characters form your front line and can battle opposing Characters or a Leader. Some can activate Ninjutsu by paying Chakra.',
            image: { src: '/Cards/N01/N01-009.webp', alt: 'Character card example' },
          },
          {
            text: 'EX Character : A powerful Character that can be played after specific play conditions are met.',
            image: { src: '/Cards/N01/N01-005.webp', alt: 'EX Character card example' },
          },
          {
            text: 'Chakra : A resource card used to activate Support effects such as Ninjutsu.',
            image: { src: '/Cards/Chakra cards/C-001.webp', alt: 'Chakra card example' },
          },
          {
            text: 'Summon : A card required to play Character cards onto the battlefield.',
            image: { src: '/Cards/Summon cards/S-001.webp', alt: 'Summon card example' },
          },
        ],
        links: [
          {
            label: 'Master the game’s key terms by visiting the Glossary.',
            href: '/beginner-guides/glossary-key-terms/',
          },
        ],
      },
      {
        id: 'turn-structure',
        heading: 'How a turn works',
        paragraphs: [
          'Both players open on 5 cards. Only the player going second may mulligan, and only once. A turn begins with a Refresh phase, followed by Draw and Main phases, and ends with an End phase.',
        ],
        subsections: [
          {
            id: 'refresh-phase',
            heading: 'Refresh phase',
            paragraphs: [
              'At the beginning of the turn, return cards in Rest Mode to Active Mode by straightening them.',
            ],
          },
          {
            id: 'draw-phase',
            heading: 'Draw phase',
            paragraphs: [
              'On turn one, the player going first draws 1 card and the player going second draws 2 cards. From then on, each player draws 2 cards per turn.',
            ],
          },
          {
            id: 'main-phase',
            heading: 'Main phase',
            paragraphs: [
              'During the Main phase, you can deploy Characters, activate Jutsu by paying Chakra, activate Leader effects, and attack.',
            ],
          },
          {
            id: 'end-phase',
            heading: 'End phase',
            paragraphs: [
              'Once all effects and attacks from the Main phase have been completed, you can pass the turn to your opponent.',
            ],
          },
        ],
      },
      {
        id: 'cards-and-resources',
        heading: 'Main phase actions in detail',
        paragraphs: [],
        subsections: [
          {
            id: 'deploying-characters',
            heading: '1) Deploying Characters',
            bullets: [
              'Normal deployment happens once per turn by resting your Summon card. That single card limits how quickly a board can develop.',
              'Deployment via an EX Character or a card effect does not use the Summon card, so it is additional deployment beyond the normal limit.',
              'A Character cannot attack on the turn it is deployed unless it has [[RUSH]].',
            ],
          },
          {
            id: 'deploy-support-cards',
            heading: '2) Deploy Support cards and activate their effects with Chakra cards',
            bullets: [
              'Deploy it normally to the field as a Character (and set it face-down in the Support area).',
              'Use Chakra to activate Support effects. These effects can be used during the Main phase according to their printed conditions and costs.',
              'Costs are paid by flipping Chakra face-down.',
            ],
          },
          {
            id: 'leader-and-recovery-effects',
            heading: '3) Play your Leader effect and Recovery effect to restore Chakra',
            bullets: [
              'Your Leader possesses its own unique effect that you can activate.',
              'Your Leader possesses the [[RECOVERY]] ability, which rests the Leader to flip all of your CHAKRA face-up from the second turn onward. Resting it that way costs you your attack for the turn. The Leader chooses each turn between attacking the opponent and recovering Chakra.',
            ],
          },
          {
            id: 'how-battle-resolves',
            heading: '4) How battle resolves',
            paragraphs: [
              'Characters carry two different attack values, and which one applies depends on what you attack.',
            ],
            bullets: [
              'You may attack the Leader to reduce its Life depending on the DMG of the cards you are using.',
              'You may only attack Characters that are already rested. Standing Characters cannot be targeted.',
            ],
            steps: [
              'Declare the attack. The attacking Character rests.',
              'Resolve the damage step by subtracting your POW value from the target.',
              'The defending player may activate an effect with the [[DURING_ATTACK]] timing to resolve that effect.',
              'A Character reduced to 0 HP goes to the trash.',
              'A Leader reduced to 0 Life loses the game.',
            ],
            table: {
              headers: ['Value', 'Used when'],
              rows: [
                ['DMG', 'Attacking the opposing Leader, reducing its Life.'],
                ['POW', 'Attacking a rested Character, reducing its HP.'],
              ],
            },
          },
        ],
        links: [
          {
            label: 'Visit the Glossary to learn the game’s key terms.',
            href: '/beginner-guides/glossary-key-terms/',
          },
        ],
      },
    ],
    officialResources: [
      {
        label: 'Bandai — Official How to Play Guide (accessed September 26, 2026)',
        url: 'https://www.naruto-cardgame.com/en/',
      },
    ],
    relatedCardIds: [],
    relatedGuideSlugs: ['how-to-play-support-cards', 'glossary-key-terms'],
    order: 1,
  },
  {
    slug: 'how-to-play-support-cards',
    title: 'How to Play Support Cards : Timing & Effects',
    summary: 'Learn when Support cards can be activated and how their timing windows shape the game.',
    category: 'Rules',
    difficulty: 'Beginner',
    readingTime: '4 min read',
    verifiedAt: '2026-10-30',
    image: {
      src: '/assets/visuals/support-cards-guide.png',
      alt: 'Support Activated badge centered on a dark vermilion background',
      width: 1664,
      height: 936,
    },
    sections: [
      {
        id: 'deploy-support-cards',
        heading: 'How to deploy Support cards',
        paragraphs: [
          'Support cards are deployed onto the field as Characters, then set face-down in the Support area.',
          'Once a Support card is set, its effect can be activated with Chakra during the Main phase, as long as the printed timing condition is met.',
          'Each effect has a cost that must be paid by flipping the required number of Chakra cards face-down.',
          'The next sections present selected cards from the game to explore the depth of the Support card mechanic.',
        ],
      },
      {
        id: 'quick-support-timing',
        heading: 'Quick and Support timing',
        paragraphs: [
          'Does [[QUICK]] mean you can play a Support anytime ? Not quite !',
          'Welcome to this first Support card breakdown. We’ll examine cards, effects, and rules one step at a time, starting with the basics and working our way up to interactions and combos.',
          'Choji and Shikamaru are both Support cards, but their effects have different timing windows. Compare the two cards below to see when each one can be played.',
        ],
        cards: [
          {
            text: 'Choji Akimichi : Quick gives this Support a broad activation window, as long as its timing and Chakra cost are valid.',
            image: { src: '/Cards/N01/N01-002.webp', alt: 'Choji Akimichi N01-002 Support card' },
          },
          {
            text: 'Shikamaru Nara : This Support responds specifically during your opponent’s attack and can interrupt that attack.',
            image: { src: '/Cards/N01/N01-008.webp', alt: 'Shikamaru Nara N01-008 Support card' },
          },
        ],
      },
      {
        id: 'kakashi-support-response',
        heading: 'Kakashi and Support Activated',
        paragraphs: [
          'Can Kakashi stop any move ? Not quite !',
          'This example focuses on Kakashi Hatake and Lightning Blade.',
          'Set Kakashi face-down before your opponent’s turn, then activate him in response to your opponent playing a Support to negate it. The cost is 1 Chakra and 2 Life.',
          'Use the card below to see exactly when Lightning Blade can be used and when it cannot. Would you save Kakashi for a game-changing Support ?',
        ],
        cards: [
          {
            text: 'Kakashi Hatake : Lightning Blade negates a Support after it is activated, but only from the correct response window and at a cost of 1 Chakra and 2 Life.',
            image: { src: '/Cards/N01/N01-009.webp', alt: 'Kakashi Hatake N01-009 Support card' },
          },
        ],
      },
      {
        id: 'shisui-support-negate',
        heading: 'Shisui and the lasting cost of a negate',
        paragraphs: [
          'Shisui’s Koto Amatsukami is another Support Activated effect : it responds when your opponent activates a Support.',
          'Pay 1 Chakra to negate that activated Support.',
          'Afterward, from this turn until the end of your next turn’s End Phase, you cannot turn your Chakra face-up.',
          'Unlike Kakashi, this restriction lasts beyond the immediate response. It does not stop you from activating other Supports, but the Chakra you spend remains unavailable, so plan your resources carefully.',
        ],
        cards: [
          {
            text: 'Shisui Uchiha : Koto Amatsukami negates an activated Support, then prevents you from turning Chakra face-up until the end of your next turn’s End Phase.',
            image: { src: '/Cards/N01/N01-016.webp', alt: 'Shisui Uchiha N01-016 Support card' },
          },
        ],
      },
      {
        id: 'support-card-takeaways',
        heading: 'Reading Support card timing',
        paragraphs: [
          'Support cards are defined by their timing windows. Read the printed condition first, then check whether the current turn, attack, or effect gives you permission to activate the card.',
          'Quick is flexible, but it is not unlimited. A response keyword such as During Your Opponent’s Attack or Support Activated is narrower and must be saved for the matching moment.',
        ],
      },
    ],
    officialResources: [],
    relatedCardIds: [],
    relatedGuideSlugs: ['complete-naruto-card-game-rules', 'glossary-key-terms'],
    order: 2,
  },
  {
    slug: 'glossary-key-terms',
    title: 'Card Game Glossary: Stats & Keywords',
    summary: 'A quick reference for the words and keywords you will encounter while learning the game.',
    category: 'Glossary',
    difficulty: 'Beginner',
    readingTime: '3 min read',
    verifiedAt: '2026-09-25',
    image: {
      src: '/assets/visuals/glossary-keywords-guide.webp',
      alt: 'Keyword badges arranged in a dark glossary-themed composition',
      width: 1774,
      height: 887,
    },
    sections: [
      {
        id: 'card-stats',
        heading: 'Card Stats',
        paragraphs: [
          'Card stats are the numbers printed on a card that describe its role and strength in the game. Leaders and Characters share DMG and POW values, but their third stat serves a different purpose.',
        ],
        statBlocks: [
          {
            label: 'For Leader',
            image: {
              src: '/Cards/N01/N01-012.webp',
              alt: 'Leader card example for explaining DMG, POW, and Life statistics',
            },
            stats: [
              {
                name: 'DMG (Damage)',
                description:
                  'The amount of Life this card removes when it attacks the opposing Leader. Revealed Leaders currently show values from 1 to 3.',
              },
              {
                name: 'POW (Power)',
                description: 'The amount of HP this card removes when it attacks a rested Character.',
              },
              {
                name: 'LIFE',
                description:
                  "A Leader's remaining health. Reducing the opposing Leader's Life to 0 wins the game; revealed Leaders start with 15.",
              },
            ],
          },
          {
            label: 'For Character',
            image: {
              src: '/Cards/N01/N01-006.webp',
              alt: 'Character card example for explaining DMG, POW, and HP statistics',
            },
            stats: [
              {
                name: 'DMG (Damage)',
                description:
                  'The amount of Life this card removes when it attacks the opposing Leader. Revealed Leaders currently show values from 1 to 3.',
              },
              {
                name: 'POW (Power)',
                description: 'The amount of HP this card removes when it attacks a rested Character.',
              },
              {
                name: 'HP (Hit points)',
                description: "A Character's remaining health. When its HP reaches 0, it goes to the trash.",
              },
            ],
          },
        ],
      },
      {
        id: 'keywords',
        heading: 'Keywords',
        paragraphs: [
          'Keywords are bracketed markers in card text that indicate when an ability can be used and what event or condition triggers it.',
        ],
        table: {
          headers: ['KEYWORDS', 'CONFIRMED ROLE'],
          rows: [
            ['Activate: Main', 'An ability the controller may use during their own Main phase.'],
            [
              'During Your Main',
              'A timing marker that limits a Support effect to the controller’s own Main phase.',
            ],
            [
              "During Your Opponent's Attack",
              "A reactive timing window that lets an effect resolve during the opponent's attack.",
            ],
            ['Once Per Turn', 'A restriction that limits a repeatable ability to one use per turn.'],
            ['On Summon', 'A timing marker for an effect that resolves as the card enters the field.'],
            ['Quick', 'A Support timing that summons the card as part of resolving its effect.'],
            [
              'Recovery',
              'A resource-recovery ability that lets a Leader rest to turn all of its Chakra face-up.',
            ],
            [
              'Rush',
              'An ability that allows this card to attack during the same turn it is played. On revealed cards, this keyword is printed in full.',
            ],
            [
              'Summon Requirements',
              'A requirement that must be paid before an EX Character can enter play, using your own Characters in the trash. Revealed EX Characters also state that they cannot be summoned normally.',
            ],
            [
              'Support Activated',
              'A response that triggers when an opponent activates a Support effect and negates that activation.',
            ],
            ['When Attacking', 'A trigger that resolves when the card declares an attack.'],
            ['Your Turn', 'A restriction that limits a triggered ability to the controller’s own turn.'],
          ],
          images: [
            [{ src: '/assets/keywords/activate-main.webp', alt: 'Activate: Main keyword' }, undefined],
            [{ src: '/assets/keywords/during-your-main.webp', alt: 'During Your Main keyword' }, undefined],
            [
              {
                src: "/assets/keywords/during-your-opponent's-attack.webp",
                alt: "During Your Opponent's Attack keyword",
              },
              undefined,
            ],
            [{ src: '/assets/keywords/once-per-turn.webp', alt: 'Once Per Turn keyword' }, undefined],
            [{ src: '/assets/keywords/on-summon.webp', alt: 'On Summon keyword' }, undefined],
            [{ src: '/assets/keywords/quick.webp', alt: 'Quick keyword' }, undefined],
            [{ src: '/assets/keywords/recovery.webp', alt: 'Recovery keyword' }, undefined],
            [{ src: '/assets/keywords/rush.webp', alt: 'Rush keyword' }, undefined],
            [
              { src: '/assets/keywords/summon-requirements.webp', alt: 'Summon Requirements keyword' },
              undefined,
            ],
            [{ src: '/assets/keywords/support-activated.webp', alt: 'Support Activated keyword' }, undefined],
            [{ src: '/assets/keywords/when-attacking.webp', alt: 'When Attacking keyword' }, undefined],
            [{ src: '/assets/keywords/your-turn.webp', alt: 'Your Turn keyword' }, undefined],
          ],
        },
        links: [
          {
            label: 'See these keywords in action on the Cards List.',
            href: '/cards-list/',
          },
        ],
      },
      {
        id: 'game-vocabulary',
        heading: 'Game Vocabulary',
        paragraphs: [
          'Game vocabulary covers the wider terminology used for resources, play areas, actions, and concepts found in card text and Bandai’s official descriptions.',
        ],
        table: {
          headers: ['VOCABULARY', 'CONFIRMED ROLE'],
          rows: [
            [
              'Chakra',
              "The game's resource pool: exactly five Chakra cards per deck, starting face-up. Paying a cost flips one face-down, and it does not refresh automatically at the start of a turn. A Leader's [[RECOVERY]] ability is the way to restore it, at the cost of that Leader's attack.",
            ],
            ['Jutsu', 'A technique activated by a Character card by paying a Chakra cost.'],
            ['K.O.', 'Removing a Character from the field.'],
            [
              'Negate',
              'To cancel an effect before it resolves, preventing its instructions from taking effect.',
            ],
            [
              'Rested',
              'A card turned sideways is rested. Attacking rests the attacker, and resting the Leader is how Chakra is restored. Characters can only be attacked while they are already rested.',
            ],
            [
              'Summon this card / Summon up to',
              'An instruction that puts the named card, or up to the stated number of cards, onto the field when its conditions and costs are met.',
            ],
            [
              'Support [X Chakras]',
              'A named Jutsu printed on a Character and activated from hand by paying X Chakra at the specified timing.',
            ],
            [
              'Trait',
              "The type line under a card's name. Traits include elements such as Wind, Fire, Lightning, and Water. Disciplines include elements such as Taijutsu, Illusion, and Special. Affiliations include elements such as Hidden Leaf Village, Uchiha Clan, Akatsuki, Team 7, and The Taka.",
            ],
            [
              'Trash',
              'The discard pile. EX Character Summon Requirements can place your own Characters there, and some effects can summon cards back from it.',
            ],
          ],
          examples: [
            {
              label: 'Chakra card',
              image: { src: '/Cards/Chakra cards/C-001.webp', alt: 'Chakra card example' },
            },
            {
              label: 'Shikamaru Nara N01-008',
              image: { src: '/Cards/N01/N01-008.webp', alt: 'Shikamaru Nara N01-008 card example' },
            },
            {
              label: 'Hinata Hyuga N01-018',
              image: { src: '/Cards/N01/N01-018.webp', alt: 'Hinata Hyuga N01-018 card example' },
            },
            {
              label: 'Shisui Uchiha N01-016',
              image: { src: '/Cards/N01/N01-016.webp', alt: 'Shisui Uchiha N01-016 card example' },
            },
            {
              label: 'Orochimaru N01-017',
              image: { src: '/Cards/N01/N01-017.webp', alt: 'Orochimaru N01-017 card example' },
            },
            {
              label: 'Naruto Uzumaki N01-003',
              image: { src: '/Cards/N01/N01-003.webp', alt: 'Naruto Uzumaki N01-003 card example' },
            },
            {
              label: 'Naruto Uzumaki N01-004',
              image: { src: '/Cards/N01/N01-004.webp', alt: 'Naruto Uzumaki N01-004 card example' },
            },
            {
              label: 'Itachi Uchiha N01-013',
              image: { src: '/Cards/N01/N01-013.webp', alt: 'Itachi Uchiha N01-013 card example' },
            },
            {
              label: 'Gamabunta N01-005',
              image: { src: '/Cards/N01/N01-005.webp', alt: 'Gamabunta N01-005 card example' },
            },
          ],
        },
      },
    ],
    officialResources: [],
    relatedCardIds: [],
    relatedGuideSlugs: ['complete-naruto-card-game-rules', 'how-to-play-support-cards'],
    order: 3,
  },
];
export const sets: CardSet[] = [
  {
    code: 'N01',
    slug: 'n01',
    name: 'N01',
    sourceLabel: 'NarutoCardGuide card archive',
    sourceUrl: '/cards-list/',
    cardIds: n01Cards.map((card) => card.id),
    relatedNewsSlugs: [],
  },
];

export const releaseMilestones = [
  {
    period: 'Summer 2027',
    title: 'NARUTO CARD GAME arrives',
    description: 'An exact release date has not been announced.',
  },
] as const;

export const navigation = [
  { label: 'News', href: '/news/' },
  { label: 'Deck Guides', href: '/deck-guides/' },
  { label: 'Cards List', href: '/cards-list/' },
  { label: 'Beginner Guides', href: '/beginner-guides/' },
] as const;
