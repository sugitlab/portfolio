import Link from "next/link";
import Seo from "../../components/seo";
import Head from "next/head";
import { GetStaticProps, GetStaticPropsContext, GetStaticPaths } from "next";
import { ParsedUrlQuery } from "querystring";
import { TiArrowBack } from "react-icons/ti";
import { getAllPostSlugs, getPostData, PostDataType } from "../../lib/posts";
import { getIcon } from "../../components/icon";
import BlogLayout from "../../components/blog_layout";
import "zenn-content-css";
import { SITE_URL } from "../../lib/constants";

const BackTo = () => {
  return (
    <div className="flex py-3">
      <Link href="/" className="glass-surface glass-interactive inline-flex items-center gap-2 rounded-full px-3.5 py-2 font-display text-sg-sm font-bold text-(--glass-accent)">
        <TiArrowBack size={18} aria-hidden="true" />
        記事一覧に戻る
      </Link>
    </div>
  );
};

type PostProps = Omit<PostDataType, "date"> & {
  date: Date | string;
};

const formatDate = (date: Date | string): string => {
  const dateObj = typeof date === "string" ? new Date(date) : date;
  const options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  return dateObj.toLocaleDateString("en-US", options);
};

const Post = (props: PostProps) => {
  const formattedDate = formatDate(props.date);
  const ogImageUrl = `${SITE_URL}/api/og?title=${encodeURIComponent(props.title)}&icon=${encodeURIComponent(props.icon || "info")}`;

  return (
    <>
      <Head>
        <script src="https://embed.zenn.studio/js/listen-embed-event.js"></script>
      </Head>
      <Seo
        pageTitle={props.title}
        pageDescription="Blog posts by sugit."
        pageImg={ogImageUrl}
        pageImgWidth={1200}
        pageImgHeight={630}
      />
      <BackTo />
      <article className="glass-surface glass-frosted my-2 rounded-[1.75rem] px-5 py-6 sm:rounded-[2rem] sm:px-9 sm:py-9">
        <header className="mb-7 border-b border-(--glass-line) pb-5">
          <div className="mb-4 flex items-center gap-3 sm:gap-4">
            <div className="glass-pill grid size-12 shrink-0 place-items-center rounded-2xl sm:size-14" aria-hidden="true">
              {getIcon(props.icon, 32)}
            </div>
            <h1 className="min-w-0 break-words font-display text-sg-xl leading-tight font-bold tracking-tight sm:text-sg-3xl">
              {props.title}
            </h1>
          </div>
          <p className="font-mono text-sg-xs tracking-wide text-(--glass-muted)">{formattedDate}</p>
        </header>
        <div className="znc" dangerouslySetInnerHTML={{ __html: props.contentHtml }} />
      </article>
      <BackTo />
    </>
  );
};

export default Post;

export const getStaticPaths: GetStaticPaths = async () => {
  const paths = await getAllPostSlugs();
  return {
    paths,
    fallback: false,
  };
};

interface Query extends ParsedUrlQuery {
  slug: string;
}

export const getStaticProps: GetStaticProps = async (
  context: GetStaticPropsContext
) => {
  const { slug } = context.params as Query;
  const postData: PostDataType = await getPostData(slug);

  const serializablePostData = {
    ...postData,
    date:
      postData.date instanceof Date
        ? postData.date.toISOString()
        : postData.date,
  };

  return {
    props: {
      ...serializablePostData,
    },
  };
};

Post.getLayout = function getlayout(page: React.ReactElement) {
  return <BlogLayout>{page}</BlogLayout>;
};
