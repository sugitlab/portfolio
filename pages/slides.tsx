import React from "react";
import type { GetStaticProps } from "next";
import { ArrowTopRightOnSquareIcon } from "@heroicons/react/24/outline";
import Layout from "../components/layout";
import Seo from "../components/seo";
import { getSlideDecks, slideDecks, type SlideDeck } from "../lib/slides";

const SlideCard = (props: SlideDeck) => {
  return (
    <a
      href={props.url}
      target="_blank"
      rel="noopener noreferrer"
      className="glass-surface glass-interactive group block h-full rounded-[1.65rem] p-2"
    >
      {props.image && (
        <div className="aspect-video overflow-hidden rounded-[1.15rem] bg-sg-green-100 dark:bg-sg-dark-subtle">
          <img
            src={props.image}
            alt={props.title}
            loading="lazy"
            className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]"
          />
        </div>
      )}
      <div className="px-4 pt-4 pb-5 sm:px-5">
        <div className="flex items-start justify-between gap-3">
          <h2 className="font-display text-sg-lg leading-snug font-bold group-hover:text-(--glass-accent)">
            {props.title}
          </h2>
          <ArrowTopRightOnSquareIcon aria-hidden="true" className="mt-1 size-5 shrink-0 text-(--glass-muted) group-hover:text-(--glass-accent)" />
        </div>
      </div>
    </a>
  );
};

type SlidesProps = {
  decks: SlideDeck[];
};

const Slides = ({ decks }: SlidesProps) => {
  return (
    <>
      <Seo pageTitle="Slides" pageDescription="Slide decks by sugit." />
      <h1 className="mb-7 font-display text-sg-3xl font-bold tracking-tight sm:mb-9 sm:text-sg-5xl">
        スライド
      </h1>
      <div className="grid gap-5 sm:grid-cols-2">
        {decks.map((deck) => (
          <SlideCard key={deck.url} {...deck} />
        ))}
      </div>
    </>
  );
};

export default Slides;

export const getStaticProps: GetStaticProps<SlidesProps> = async ({ revalidateReason }) => {
  let decks: SlideDeck[];
  try {
    decks = await getSlideDecks();
  } catch (error) {
    if (revalidateReason !== "build" && process.env.NODE_ENV !== "development") {
      throw error;
    }

    console.warn("Using the saved slides list because Speaker Deck is unavailable.", error);
    decks = slideDecks;
  }

  return { props: { decks }, revalidate: 24 * 60 * 60 };
};

Slides.getLayout = function getlayout(page: React.ReactElement) {
  return <Layout>{page}</Layout>;
};
