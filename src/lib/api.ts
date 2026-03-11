import { NewsArticle } from "@/types/news";

export async function fetchTopNews(): Promise<NewsArticle[]> {
  const res = await fetch(
    `https://newsapi.org/v2/top-headlines?country=in&pageSize=20&apiKey=17441d85dbf44b1eb2e53deadee2e37b`
  );

  const data = await res.json();

  return data.articles.map((article: any, index: number) => ({
    id: index.toString(),
    slug: article.title?.replace(/\s+/g, "-").toLowerCase(),
    title: article.title,
    description: article.description,
    content: article.content,
    image: article.urlToImage,
    category: "general",
    author: article.author || "Unknown",
    source: article.source?.name || "NewsAPI",
    publishedAt: article.publishedAt,
    commentCount: Math.floor(Math.random() * 100),
    readingTime: 5
  }));
}