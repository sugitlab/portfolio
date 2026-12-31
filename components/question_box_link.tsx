export default function QuestionBoxLink() {
  return (
    <a
      href="https://note.com/qa/sugitlab"
      aria-label="note質問箱"
      className="group fixed right-[calc(1rem_+_env(safe-area-inset-right))] bottom-[calc(1rem_+_env(safe-area-inset-bottom))] z-40 inline-flex min-h-12 items-center gap-2 rounded-full border border-sg-green-200 bg-white py-1.5 pr-3.5 pl-2 font-display text-sg-sm font-bold text-sg-gray-950 shadow-sg-md transition-colors hover:border-sg-green-500 hover:bg-sg-green-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sg-green-600 dark:border-(--sg-color-border-default) dark:bg-sg-dark-surface dark:text-sg-gray-100 dark:hover:border-(--sg-color-border-strong) dark:hover:bg-sg-dark-subtle dark:focus-visible:outline-sg-green-300"
    >
      <span aria-hidden="true" className="relative size-10 shrink-0">
        <span className="absolute inset-x-[5px] bottom-px h-[19px] rounded-b-[5px] border border-sg-green-400 bg-sg-green-100" />

        <span className="absolute inset-x-[2px] top-[12px] h-[9px] bg-sg-green-300 [clip-path:polygon(14%_0,86%_0,100%_100%,0_100%)]" />
        <span className="absolute inset-x-[8px] top-[15px] h-[5px] rounded-full bg-sg-green-600" />

        {/** The front of the lid covers the lower edge of the envelope. */}
        <span className="absolute top-[3px] left-[11px] h-[17px] w-[19px] rotate-12 overflow-hidden rounded-[3px] border border-sg-lime-300 bg-sg-lime-50 motion-safe:transition-transform motion-safe:group-hover:translate-y-0.5">
          <span className="absolute inset-x-0 top-0 h-[9px] bg-sg-lime-300 [clip-path:polygon(0_0,100%_0,50%_100%)]" />
        </span>
        <span className="absolute inset-x-[2px] top-[19px] h-[5px] rounded-b-[3px] bg-sg-green-500" />

        <span className="absolute inset-x-0 bottom-[3px] text-center text-[13px] leading-none font-black text-sg-green-600">
          ?
        </span>
      </span>
      質問箱
    </a>
  );
}
