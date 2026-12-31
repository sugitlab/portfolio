import Image from "next/image";
import Link from "next/link";
import Chip from "./article_chip";
import { getIcon } from "./icon";
import type { Article } from "../lib/article";

const platformIcons = {
  Zenn: "/media/zenn.svg",
  Qiita: "/media/qiita.png",
  Medium: "/media/Medium.svg",
  note: "/media/note.svg",
};

const ArticleCard = ({ type, title, published, url, category, icon }: Article) => {
  const platformIcon = type === "Blog" || type === "Post" ? null : platformIcons[type];
  const source = type === "Blog" ? "このブログ" : type === "Post" ? new URL(url).hostname : type;
  const date = published.slice(0, 10);

  return (
    <Link
      href={url}
      className="group flex items-center gap-3 rounded-sg-lg border border-white/80 bg-white/80 p-4 transition-colors duration-200 hover:border-sg-green-300 dark:border-(--sg-color-border-default) dark:bg-sg-dark-surface/80 dark:hover:border-(--sg-color-border-strong) dark:hover:bg-sg-dark-surface sm:gap-4"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sg-md bg-sg-green-100/80 dark:bg-sg-dark-subtle sm:h-12 sm:w-12" aria-hidden="true">
        {platformIcon ? (
          <Image src={platformIcon} alt="" width={28} height={28} className="object-contain" />
        ) : (
          getIcon(type === "Blog" ? icon : "idea", 28)
        )}
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="break-words font-body text-sg-base font-bold leading-snug text-sg-gray-950 transition-colors duration-200 group-hover:text-sg-green-600 dark:text-sg-gray-100 dark:group-hover:text-sg-green-300">
          {title}
        </span>
        <span className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sg-xs text-sg-gray-600 dark:text-sg-gray-300">
          <time dateTime={date} className="font-mono">{date}</time>
          <span>{source}</span>
          {category && <Chip category={category} />}
        </span>
      </span>
    </Link>
  );
};

export default ArticleCard;
