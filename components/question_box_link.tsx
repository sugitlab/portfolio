export default function QuestionBoxLink() {
  return (
    <a
      href="https://note.com/qa/sugitlab"
      aria-label="note質問箱"
      className="group fixed right-[calc(1rem_+_env(safe-area-inset-right))] bottom-[calc(1rem_+_env(safe-area-inset-bottom))] z-40 inline-flex min-h-12 items-center gap-2 rounded-full border border-sg-green-200 bg-white py-1.5 pr-3.5 pl-2 font-display text-sg-sm font-bold text-sg-gray-950 shadow-sg-md transition-colors hover:border-sg-green-500 hover:bg-sg-green-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sg-green-600 dark:border-sg-dark-muted dark:bg-sg-dark-surface dark:text-sg-gray-100 dark:hover:border-sg-green-500 dark:hover:bg-sg-dark-subtle dark:focus-visible:outline-sg-green-300"
    >
      <span
        aria-hidden="true"
        className="relative h-8 w-9 shrink-0 motion-safe:transition-transform motion-safe:group-hover:-rotate-6"
      >
        <span className="absolute inset-x-[3px] bottom-[2px] h-[15px] rounded-b-[7px] border border-sg-green-600 bg-sg-green-200" />
        <span className="absolute top-0 left-2.5 grid h-[18px] w-[17px] -rotate-12 place-items-center rounded-sm border border-sg-lime-300 bg-sg-lime-100 text-[11px] leading-none font-black text-sg-gray-800">
          ?
        </span>
        <span className="absolute inset-x-0 top-3.5 h-2 rounded-[4px] border border-sg-green-600 bg-sg-green-300" />
      </span>
      質問箱
    </a>
  );
}
