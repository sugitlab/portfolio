const Footer = () => {
  return (
    <footer className="relative z-10 bg-white/40 dark:bg-sg-dark-base/40 border-t border-white/70 dark:border-(--sg-color-border-default) px-6 pt-6 pb-[calc(5rem_+_env(safe-area-inset-bottom))] sm:pb-[calc(1.5rem_+_env(safe-area-inset-bottom))] text-center backdrop-blur-sm">
      <p className="font-display text-sg-xs text-sg-gray-600 dark:text-sg-gray-400 tracking-wide">
        &copy; {new Date().getFullYear()} sugitlab. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
