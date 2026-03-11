import { NewsArticle, Comment } from "@/types/news";

const now = new Date();
const hoursAgo = (h: number) => new Date(now.getTime() - h * 3600000).toISOString();
const daysAgo = (d: number) => new Date(now.getTime() - d * 86400000).toISOString();

export const mockArticles: NewsArticle[] = [
  {
    id: "1",
    slug: "global-climate-summit-breakthrough-agreement",
    title: "Global Climate Summit Reaches Historic Breakthrough Agreement on Emissions",
    description: "World leaders announce unprecedented commitment to reduce carbon emissions by 60% before 2035, marking the most ambitious climate accord in history.",
    content: "In a landmark moment for international climate policy, representatives from 195 nations have reached a historic agreement at the Global Climate Summit held in Geneva. The accord, which took three weeks of intense negotiations, commits signatory nations to reducing their carbon emissions by 60% below 2020 levels before 2035.\n\nThe agreement goes significantly further than the Paris Climate Accord of 2015, which aimed for a 45% reduction. Key provisions include the establishment of a $500 billion annual fund to assist developing nations in their transition to clean energy, mandatory reporting requirements for all major industrial sectors, and a new enforcement mechanism with financial penalties for non-compliance.\n\nUN Secretary-General praised the agreement as 'the most significant step humanity has taken to secure our collective future.' Environmental groups, while cautiously optimistic, noted that the real test will be in implementation.\n\nThe accord also includes provisions for protecting tropical forests, phasing out coal power plants by 2030 in developed nations, and establishing carbon border adjustment mechanisms to prevent 'carbon leakage' to countries with weaker regulations.\n\nExperts estimate that if fully implemented, the agreement could limit global warming to 1.6°C above pre-industrial levels, though some scientists argue that even more aggressive targets are needed.",
    image: "https://images.unsplash.com/photo-1569163139394-de4e5f43e5ca?w=800&q=80",
    category: "world",
    author: "Sarah Chen",
    source: "DHINAM Bureau",
    publishedAt: hoursAgo(1),
    commentCount: 47,
    readingTime: 6,
    isBreaking: true,
    isFeatured: true,
  },
  {
    id: "2",
    slug: "quantum-computing-milestone-ibm",
    title: "Quantum Computing Reaches New Milestone as IBM Unveils 5000-Qubit Processor",
    description: "IBM's latest quantum processor achieves computational tasks previously thought impossible, opening doors to drug discovery and cryptography.",
    content: "IBM has unveiled its most powerful quantum processor to date, a 5000-qubit system that the company says can solve complex problems exponentially faster than the world's most powerful classical supercomputers.\n\nThe processor, named 'Condor Ultra,' was demonstrated at IBM's annual quantum computing conference, where researchers showed it solving molecular simulation problems relevant to drug discovery in minutes rather than the years that would be required by traditional computing methods.\n\nThis breakthrough has significant implications for industries ranging from pharmaceuticals to financial services, and raises new questions about the future of cryptographic security systems that underpin global digital infrastructure.",
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&q=80",
    category: "technology",
    author: "Michael Torres",
    source: "DHINAM Tech",
    publishedAt: hoursAgo(3),
    commentCount: 32,
    readingTime: 5,
    isFeatured: true,
  },
  {
    id: "3",
    slug: "india-economic-growth-surges",
    title: "India's Economic Growth Surges to 8.2%, Surpassing All Forecasts",
    description: "The Indian economy posts strongest quarterly growth in two years, driven by manufacturing and services sector expansion.",
    content: "India's gross domestic product grew at an impressive 8.2% in the latest quarter, significantly exceeding economist forecasts of 6.8% and marking the fastest growth rate among major world economies.\n\nThe robust performance was driven by a resurgence in manufacturing output, which grew at 12.3%, alongside continued strength in the services sector. Government infrastructure spending and a revival in private investment contributed to the positive outlook.\n\nAnalysts note that this growth trajectory positions India to become the world's third-largest economy by nominal GDP within the next three years, overtaking Japan and Germany.",
    image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&q=80",
    category: "business",
    author: "Priya Sharma",
    source: "DHINAM Economy",
    publishedAt: hoursAgo(4),
    commentCount: 58,
    readingTime: 4,
  },
  {
    id: "4",
    slug: "cricket-world-cup-final-dramatic-finish",
    title: "Cricket World Cup Final Ends in Dramatic Super Over After Historic Chase",
    description: "An unforgettable final sees the championship decided by the narrowest of margins in a match that will be remembered for generations.",
    content: "In what is being called the greatest cricket match ever played, the World Cup Final concluded with a Super Over that left spectators breathless. The match featured record-breaking performances from both sides, with the chasing team requiring 15 runs from the final over before leveling the scores.\n\nThe Super Over proved equally dramatic, with the eventual champions prevailing by just two runs. The player of the match scored an unbeaten 118 from 62 balls, an innings that included 11 sixes and will be replayed for years to come.",
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800&q=80",
    category: "sports",
    author: "Raj Krishnan",
    source: "DHINAM Sports",
    publishedAt: hoursAgo(6),
    commentCount: 124,
    readingTime: 5,
  },
  {
    id: "5",
    slug: "parliament-passes-digital-privacy-bill",
    title: "Parliament Passes Comprehensive Digital Privacy Bill After Heated Debate",
    description: "The new legislation introduces strict data protection requirements for technology companies and establishes a dedicated privacy regulator.",
    content: "After months of contentious debate, Parliament has passed the Digital Privacy Protection Act, a sweeping piece of legislation that fundamentally changes how technology companies collect, store, and use personal data.\n\nThe bill, which passed with a comfortable majority, establishes a new independent regulator with the power to impose fines of up to 4% of a company's global revenue for violations. Key provisions include mandatory data breach notifications within 72 hours, the right to data portability, and strict limitations on automated decision-making.\n\nTechnology industry groups have expressed concerns about compliance costs, while privacy advocates have largely welcomed the legislation as long overdue.",
    image: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=800&q=80",
    category: "politics",
    author: "Anita Desai",
    source: "DHINAM Politics",
    publishedAt: hoursAgo(8),
    commentCount: 89,
    readingTime: 6,
  },
  {
    id: "6",
    slug: "space-telescope-discovers-habitable-exoplanet",
    title: "James Webb Telescope Discovers Most Earth-Like Exoplanet Yet with Signs of Water",
    description: "Astronomers confirm the detection of water vapor in the atmosphere of a rocky planet orbiting within its star's habitable zone.",
    content: "NASA's James Webb Space Telescope has made what scientists are calling its most significant discovery yet: a rocky exoplanet approximately 1.1 times the size of Earth, orbiting a sun-like star within the habitable zone, with clear spectroscopic evidence of water vapor in its atmosphere.\n\nThe planet, designated JWST-2024b, orbits a G-type star roughly 40 light-years from Earth. Analysis of its atmospheric composition also revealed trace amounts of carbon dioxide and methane, a chemical combination that on Earth is typically associated with biological activity.\n\nWhile scientists caution that the presence of these chemicals does not confirm life, the discovery has been described as 'the strongest candidate yet for a potentially habitable world beyond our solar system.'",
    image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=800&q=80",
    category: "science",
    author: "Dr. James Park",
    source: "DHINAM Science",
    publishedAt: hoursAgo(10),
    commentCount: 76,
    readingTime: 7,
  },
  {
    id: "7",
    slug: "film-festival-grand-prize-winner",
    title: "Independent Film 'Echoes of Tomorrow' Takes Grand Prize at International Film Festival",
    description: "A debut director's meditative exploration of memory and identity wins the festival's highest honor, surprising industry veterans.",
    content: "The International Film Festival awarded its prestigious Grand Prize to 'Echoes of Tomorrow,' the debut feature from director Maya Rodriguez. The film, shot on a modest budget with a cast of relatively unknown actors, tells the story of a neuroscientist grappling with the ethical implications of a technology that can edit human memories.\n\nThe jury praised the film for its 'profound humanity, visual poetry, and unflinching examination of what makes us who we are.' Rodriguez, accepting the award, dedicated it to 'every filmmaker who was told their story didn't matter.'",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&q=80",
    category: "entertainment",
    author: "Lisa Chang",
    source: "DHINAM Entertainment",
    publishedAt: hoursAgo(12),
    commentCount: 34,
    readingTime: 4,
  },
  {
    id: "8",
    slug: "renewable-energy-investment-record",
    title: "Global Renewable Energy Investment Hits Record $1.2 Trillion in Latest Quarter",
    description: "Solar and wind energy investments surge as costs continue to fall, with developing nations leading the charge in new capacity additions.",
    content: "Global investment in renewable energy reached a record $1.2 trillion in the latest quarter, according to a new report from the International Energy Agency. The surge was driven primarily by massive solar farm deployments in India and Southeast Asia, alongside continued offshore wind expansion in Europe.\n\nThe report notes that the cost of solar energy has fallen by an additional 18% year-over-year, making it now cheaper than coal in virtually every market worldwide. Wind energy costs have similarly declined, particularly for offshore installations where new floating turbine technology has opened up previously inaccessible locations.",
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&q=80",
    category: "business",
    author: "David Kim",
    source: "DHINAM Business",
    publishedAt: hoursAgo(14),
    commentCount: 21,
    readingTime: 5,
  },
  {
    id: "9",
    slug: "ai-regulation-framework-proposed",
    title: "Major Nations Propose Unified AI Regulation Framework at G20 Summit",
    description: "The proposed framework establishes safety standards, transparency requirements, and accountability measures for artificial intelligence systems.",
    content: "Leaders of the G20 nations have proposed a unified regulatory framework for artificial intelligence that would establish international standards for AI safety, transparency, and accountability. The proposal, unveiled at the latest G20 summit, represents the first major attempt at coordinated global AI governance.\n\nKey elements include mandatory safety testing for AI systems above a certain capability threshold, requirements for AI companies to disclose training data sources, and the establishment of an international AI safety board modeled on the International Atomic Energy Agency.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
    category: "technology",
    author: "Emma Wilson",
    source: "DHINAM Tech",
    publishedAt: hoursAgo(16),
    commentCount: 45,
    readingTime: 5,
  },
  {
    id: "10",
    slug: "olympic-records-shattered-track-field",
    title: "Three Olympic Records Shattered in Single Evening of Track and Field Competition",
    description: "An extraordinary night of athletics sees world records fall in the 100m, 400m hurdles, and long jump events.",
    content: "In an unprecedented evening of athletic excellence, three Olympic records were broken during a single session of track and field competition. The performances, which took place before a capacity crowd, have been described by veteran observers as the greatest single night in the history of the sport.\n\nThe record-breaking spree began with the 100m final and continued through the 400m hurdles and long jump, with each performance pushing the boundaries of human capability.",
    image: "https://images.unsplash.com/photo-1461896836934-bd45ba1c907b?w=800&q=80",
    category: "sports",
    author: "Carlos Mendez",
    source: "DHINAM Sports",
    publishedAt: daysAgo(1),
    commentCount: 67,
    readingTime: 4,
  },
  {
    id: "11",
    slug: "healthcare-breakthrough-alzheimers-treatment",
    title: "Breakthrough Treatment Shows 90% Effectiveness in Halting Early-Stage Alzheimer's",
    description: "Clinical trials reveal a new drug therapy that can effectively halt the progression of Alzheimer's disease when administered in early stages.",
    content: "A multinational clinical trial has produced results that researchers are calling 'transformative' in the fight against Alzheimer's disease. The new drug therapy showed 90% effectiveness in halting disease progression when administered to patients in early stages of cognitive decline.\n\nThe trial, which followed 12,000 patients across 28 countries over five years, demonstrated that the treatment not only stopped further deterioration but in some cases showed modest improvements in cognitive function.",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=80",
    category: "science",
    author: "Dr. Rachel Green",
    source: "DHINAM Health",
    publishedAt: daysAgo(1),
    commentCount: 93,
    readingTime: 6,
  },
  {
    id: "12",
    slug: "election-commission-announces-schedule",
    title: "Election Commission Announces Schedule for State Assembly Elections in Five States",
    description: "Voting will take place in three phases across five states, with results expected by the end of the month.",
    content: "The Election Commission has announced the schedule for the upcoming state assembly elections, which will be held across five states in three phases. The commission emphasized that extensive measures have been put in place to ensure free and fair elections.\n\nThe five states going to polls represent a combined electorate of over 180 million voters. Political parties have already begun intensifying their campaign activities in preparation for what analysts predict will be closely contested races.",
    image: "https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?w=800&q=80",
    category: "politics",
    author: "Vikram Patel",
    source: "DHINAM Politics",
    publishedAt: daysAgo(2),
    commentCount: 112,
    readingTime: 4,
  },
];

export const breakingHeadlines: string[] = [
  "BREAKING: Global Climate Summit reaches historic 60% emissions reduction agreement",
  "URGENT: IBM unveils revolutionary 5000-qubit quantum processor",
  "BREAKING: India's GDP growth surges to 8.2%, exceeding all forecasts",
  "UPDATE: Parliament passes comprehensive Digital Privacy Protection Act",
  "BREAKING: James Webb Telescope discovers most Earth-like exoplanet with water vapor",
];

export const mockComments: Comment[] = [
  {
    id: "c1",
    articleId: "1",
    username: "ClimateWatcher",
    comment: "This is exactly what the world needed. Now we need to see real implementation.",
    timestamp: hoursAgo(0.5),
  },
  {
    id: "c2",
    articleId: "1",
    username: "PolicyAnalyst",
    comment: "The enforcement mechanism is the key differentiator from previous agreements.",
    timestamp: hoursAgo(1),
  },
  {
    id: "c3",
    articleId: "2",
    username: "TechEnthusiast",
    comment: "5000 qubits is incredible. The implications for cryptography are massive.",
    timestamp: hoursAgo(2),
  },
];

export function getArticlesByCategory(category: string): NewsArticle[] {
  return mockArticles.filter((a) => a.category === category);
}

export function getArticleBySlug(slug: string): NewsArticle | undefined {
  return mockArticles.find((a) => a.slug === slug);
}

export function getFeaturedArticles(): NewsArticle[] {
  return mockArticles.filter((a) => a.isFeatured);
}

export function getTrendingArticles(): NewsArticle[] {
  return [...mockArticles].sort((a, b) => b.commentCount - a.commentCount).slice(0, 5);
}

export function searchArticles(query: string): NewsArticle[] {
  const q = query.toLowerCase();
  return mockArticles.filter(
    (a) =>
      a.title.toLowerCase().includes(q) ||
      a.description.toLowerCase().includes(q) ||
      a.category.toLowerCase().includes(q)
  );
}

export function getCommentsByArticle(articleId: string): Comment[] {
  return mockComments.filter((c) => c.articleId === articleId);
}
