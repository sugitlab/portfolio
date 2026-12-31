import type { GetStaticProps } from "next";
import ArticleCard from "../components/article_card";
import BlogLayout from "../components/blog_layout";
import Seo from "../components/seo";
import { getArticles, type Article } from "../lib/article";
import { getAllPostsInfo } from "../lib/posts";

type HomeProps = {
  articles: Article[];
};

const Home = ({ articles }: HomeProps) => (
  <>
    <Seo
      pageTitle="ブログ"
      pageDescription="sugitがこのサイトや外部メディアで公開した記事の一覧です。"
    />
    <header className="mb-6 space-y-2">
      <div className="space-y-1">
        <p lang="en" className="font-accent text-sg-2xl tracking-wide text-sg-green-600 dark:text-sg-green-300">
          Making product that last.
        </p>
        <p className="font-body text-sg-sm text-sg-gray-600 dark:text-sg-gray-300">
          長く使われるプロダクトをつくる。
        </p>
      </div>
      <div className="space-y-1">
        <h1 className="font-display text-sg-3xl font-bold tracking-tight text-sg-gray-950 dark:text-sg-gray-100">
          ブログ
        </h1>
        <p className="font-body text-sg-sm text-sg-gray-600 dark:text-sg-gray-300">
          sugitの脳内
          <br />
          nonai (←脳内の意味
        </p>
      </div>
    </header>
    <ul className="flex flex-col gap-3">
      {articles.map((article) => (
        <li key={article.url}>
          <ArticleCard {...article} />
        </li>
      ))}
    </ul>
  </>
);

export default Home;

export const getStaticProps: GetStaticProps<HomeProps> = async () => {
  const posts = await getAllPostsInfo();
  const blogArticles: Article[] = posts.map(({ title, date, slug, icon }) => ({
    type: "Blog",
    title,
    published: date.toISOString(),
    url: "/posts/" + slug,
    icon: icon ?? "info",
  }));

  const articles = [...getArticles(), ...blogArticles].sort(
    (a, b) => Date.parse(b.published) - Date.parse(a.published)
  );

  return { props: { articles } };
};

Home.getLayout = function getLayout(page: React.ReactElement) {
  return <BlogLayout>{page}</BlogLayout>;
};
