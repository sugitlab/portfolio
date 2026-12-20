import json from "./articles.json";

export type CategoryType = "Tech" | "LifeHack" | "PM" | "Other";

export function getCategoryColor(category: CategoryType): string {
  switch (category) {
    case "Tech":
      return "bg-blue-500";
    case "LifeHack":
      return "bg-green-500";
    case "PM":
      return "bg-yellow-500";
    case "Other":
    default:
      return "bg-gray-500";
  }
}

export type ArticleType = "Zenn" | "Qiita" | "Medium" | "note" | "Post" | "Blog";

export type Article = {
  type: ArticleType;
  title: string;
  published: string;
  url: string;
  category?: CategoryType;
  icon?: string;
};

export function getArticles(): Article[] {
  const articles = json.articles as Article[];

  return articles.map((article) => ({
    ...article,
    // Some older entries include milliseconds but omit the seconds field.
    published: article.published.replace(/^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2})(?=\.)/, "$1:00"),
  }));
}
