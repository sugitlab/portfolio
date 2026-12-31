import { FcPackage } from "react-icons/fc";

export default function QuestionBoxLink() {
  return (
    <a
      href="https://note.com/qa/sugitlab"
      aria-label="note質問箱"
      className="group fixed right-[calc(1rem_+_env(safe-area-inset-right))] bottom-[calc(1rem_+_env(safe-area-inset-bottom))] z-40 inline-flex min-h-12 items-center gap-2 rounded-full border border-sg-green-200 bg-white py-1.5 pr-3.5 pl-2 font-display text-sg-sm font-bold text-sg-gray-950 shadow-sg-md transition-colors hover:border-sg-green-500 hover:bg-sg-green-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sg-green-600 dark:border-sg-dark-muted dark:bg-sg-dark-surface dark:text-sg-gray-100 dark:hover:border-sg-green-500 dark:hover:bg-sg-dark-subtle dark:focus-visible:outline-sg-green-300"
    >
      <span
        aria-hidden="true"
        className="relative size-8 shrink-0 motion-safe:transition-transform motion-safe:group-hover:-rotate-6"
      >
        <FcPackage size={32} focusable="false" />
        <span className="absolute inset-x-0 top-[13px] text-center text-sm leading-none font-black text-[#663900]">
          ?
        </span>
      </span>
      質問箱
    </a>
  );
}
