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
      className="rounded-full p-2 text-sg-gray-600 hover:bg-sg-green-100 hover:text-sg-green-600 dark:text-sg-gray-300 dark:hover:bg-sg-green-300/12 dark:hover:text-sg-green-200 transition-colors duration-200"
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
    <nav className="sticky top-0 z-50 border-b border-white/70 bg-white/75 backdrop-blur-md dark:border-(--sg-color-border-default) dark:bg-sg-dark-base/75">
      <div className="mx-auto flex w-full max-w-3xl items-center gap-1 px-3 py-3 sm:gap-3 sm:px-4 md:px-6">
        <Link
          href="/"
          className="mr-auto shrink-0 font-display text-sg-md font-bold tracking-tight text-sg-gray-950 transition-colors duration-200 hover:text-sg-green-600 dark:text-sg-gray-100 dark:hover:text-sg-green-200"
        >
          sugitlab<span className="text-sg-green-500 dark:text-sg-green-200">.</span>
        </Link>
        {!noLink &&
          menu.map(({ href, label, activeSection }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : activeSection ? "location" : undefined}
              className="shrink-0 whitespace-nowrap rounded-full px-2 py-2 font-display text-sg-sm font-bold text-sg-gray-700 transition-colors duration-200 hover:bg-sg-green-100 [&[aria-current]]:bg-sg-green-100 sm:px-3 dark:text-sg-gray-300 dark:hover:bg-sg-green-300/12 dark:[&[aria-current]]:bg-sg-green-300/12 dark:[&[aria-current]]:text-sg-green-200"
            >
              {label}
            </Link>
          ))}
        <DarkModeButton />
      </div>
    </nav>
  );
}
