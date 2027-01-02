import type { GetStaticProps } from "next";
import ArticleCard from "../components/article_card";
import Layout from "../components/layout";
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
    <header className="glass-surface glass-hero mb-7 sm:mb-9">
      <div className="glass-lens-group" aria-hidden="true">
        <span className="glass-lens glass-lens--back" />
        <span className="glass-lens glass-lens--front" />
        <span className="glass-lens glass-lens--small" />
      </div>
      <div>
        <p lang="en" className="font-accent text-sg-lg tracking-wide text-(--glass-accent) sm:text-sg-2xl lg:text-sg-3xl">
          Making product that last.
        </p>
        <p className="mt-1 text-sg-sm text-(--glass-muted)">
          長く使われるプロダクトをつくる。
        </p>
        <h1 className="mt-4 font-display text-sg-4xl leading-[1.05] font-bold tracking-tight sm:mt-6 sm:text-[4.75rem]">
          ブログ
        </h1>
        <p className="mt-1.5 font-accent text-sg-lg tracking-wide text-(--glass-muted) sm:text-sg-xl">
          sugit nonai
        </p>
      </div>
    </header>
    <ul className="mx-auto flex max-w-4xl flex-col gap-3 sm:gap-3.5">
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
  return <Layout>{page}</Layout>;
};
