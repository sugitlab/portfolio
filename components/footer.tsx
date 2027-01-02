const Footer = () => {
  return (
    <footer className="mx-auto w-full max-w-6xl px-4 pt-4 pb-[calc(5rem_+_env(safe-area-inset-bottom))] text-center sm:px-6 sm:pb-8">
      <p className="border-t border-(--glass-line) pt-5 font-display text-sg-xs tracking-wide text-(--glass-muted)">
        &copy; {new Date().getFullYear()} sugitlab. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
