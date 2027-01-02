import Link from "next/link";
import { useRouter } from "next/router";
import { MoonIcon, SunIcon } from "@heroicons/react/24/outline";
import { useDarkMode } from "../hooks/dark_mode";
import { useLocale } from "../hooks/locale";

const DarkModeButton = () => {
  const { isDarkMode, toggle } = useDarkMode();

  return (
    <button
      type="button"
      aria-label="ダークモード"
      aria-pressed={isDarkMode}
      onClick={() => toggle(!isDarkMode)}
      className="glass-nav-control ml-0.5 grid size-9 shrink-0 place-items-center sm:ml-2 sm:size-10"
    >
      {isDarkMode ? <SunIcon className="h-5 w-5" /> : <MoonIcon className="h-5 w-5" />}
    </button>
  );
};

type NavbarProps = {
  noLink?: boolean;
};

export default function Navbar({ noLink }: NavbarProps) {
  const { t } = useLocale();
  const { pathname } = useRouter();
  const menu = [
    { href: "/", label: t.ARTICLES, activeSection: pathname.startsWith("/posts/") },
    { href: "/slides", label: t.SLIDE_DECK },
    { href: "/profile", label: t.PROFILE },
  ];

  return (
    <nav aria-label="メインメニュー" className="sticky top-2 z-50 mx-auto w-full max-w-6xl px-3 pt-3 sm:top-3 sm:px-6 sm:pt-5">
      <div className="glass-surface glass-frosted flex min-h-13 items-center gap-0.5 rounded-full px-2 sm:min-h-15 sm:gap-1.5 sm:px-3">
        <Link
          href="/"
          className="mr-auto shrink-0 rounded-full px-2 py-2 font-display text-sg-md font-bold tracking-tight text-sg-gray-950 hover:text-(--glass-accent) dark:text-sg-gray-100 sm:px-3 sm:text-sg-lg"
        >
          sugitlab<span className="text-(--glass-accent)">.</span>
        </Link>
        {!noLink &&
          menu.map(({ href, label, activeSection }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : activeSection ? "location" : undefined}
              className="glass-nav-control shrink-0 whitespace-nowrap px-2 py-2 font-display text-sg-sm font-bold sm:px-4"
            >
              {label}
            </Link>
          ))}
        <DarkModeButton />
      </div>
    </nav>
  );
}
