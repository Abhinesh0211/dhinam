export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  description: string;
  content: string;
  image: string;
  category: string;
  author: string;
  source: string;
  publishedAt: string;
  commentCount: number;
  readingTime: number;
  isBreaking?: boolean;
  isFeatured?: boolean;
}

export interface Comment {
  id: string;
  articleId: string;
  username: string;
  comment: string;
  timestamp: string;
}

export type Category = 
  | "politics"
  | "technology"
  | "business"
  | "sports"
  | "world"
  | "science"
  | "entertainment";

export const CATEGORIES: { key: Category; label: string }[] = [
  { key: "politics", label: "Politics" },
  { key: "technology", label: "Technology" },
  { key: "business", label: "Business" },
  { key: "sports", label: "Sports" },
  { key: "world", label: "World" },
  { key: "science", label: "Science" },
  { key: "entertainment", label: "Entertainment" },
];
