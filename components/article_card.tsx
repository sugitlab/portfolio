import { ArrowUpRightIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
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
  const LinkIcon = url.startsWith("/") ? ChevronRightIcon : ArrowUpRightIcon;

  return (
    <Link
      href={url}
      className="glass-surface glass-interactive group flex min-h-19 items-center gap-3 rounded-[1.35rem] p-3 sm:min-h-21 sm:gap-4 sm:rounded-[1.6rem] sm:px-4"
    >
      <span className="glass-pill grid size-10 shrink-0 place-items-center rounded-[0.95rem] sm:size-12" aria-hidden="true">
        {platformIcon ? (
          <Image src={platformIcon} alt="" width={28} height={28} className="object-contain" />
        ) : (
          getIcon(type === "Blog" ? icon : "idea", 28)
        )}
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="break-words font-display text-sg-base leading-snug font-bold group-hover:text-(--glass-accent) sm:text-sg-md">
          {title}
        </span>
        <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sg-xs text-(--glass-muted)">
          <time dateTime={date} className="font-mono">{date}</time>
          <span>{source}</span>
          {category && <Chip category={category} />}
        </span>
      </span>
      <LinkIcon aria-hidden="true" className="size-4 shrink-0 text-(--glass-muted) group-hover:text-(--glass-accent) sm:mr-1" />
    </Link>
  );
};

export default ArticleCard;
