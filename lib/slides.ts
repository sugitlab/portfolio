import { load } from "cheerio";

export type SlideDeck = {
  title: string;
  url: string;
  image: string | null;
};

type ListedSlideDeck = SlideDeck & { speakerDeckUrl?: string };

export const slideDecks: ListedSlideDeck[] = [
  {
    title: "pmconf 2026 大阪｜キャラクターに全振りする、というプロダクト意思決定",
    url: "https://speakerdeck.com/sugitlab/pmconf2026osaka",
    image:
      "https://files.speakerdeck.com/presentations/ef2828bc80874e2d8bbb6293a7eefa48/slide_0.jpg?41723961",
  },
  {
    title: "東京マルチAI専門学校｜未来の職業を考えよう ― AIで働くってどういう事？",
    url: "https://speakerdeck.com/sugitlab/mirai-no-shokugyou-o-kangaeyou-ai-de-hataraku-tte-douiu-koto-toukyou-maruchi-ai-senmon-gakkou-semina-20260808",
    image:
      "https://files.speakerdeck.com/presentations/104e0cacc453470aa40846a5ddfe1262/slide_0.jpg?40375450",
  },
  {
    title: "龍谷大学経営学部｜キャリアandライフマネジメント ― 新卒就活の概要とその方法",
    url: "https://speakerdeck.com/sugitlab/kyaria-and-raifu-manejimento-shinsotsu-no-gaiyou-to-sono-houhou-ryuukokudaigaku-keiei-gakubu-20260708",
    image:
      "https://files.speakerdeck.com/presentations/c287e3e220294a20b2a226ade900c4f4/slide_0.jpg?40375227",
  },
  {
    title: "PM Kansai Meetup #1 - 2026 Jan. (v3)",
    url: "https://sugitlab.github.io/slide-deck/pm-kansai-2026Jan.html",
    speakerDeckUrl: "https://speakerdeck.com/sugitlab/pm-kansai-meetup-2026jan",
    image:
      "https://raw.githubusercontent.com/sugitlab/slide-deck/refs/heads/main/slides/ogps/pm-kansai-2026Jan.png",
  },
  {
    title: "TechBowl × D4V : デザインからプロダクトへ 〜PdMとして活かすデザイナーの強み",
    url: "https://sugitlab.github.io/slide-deck/design-to-product.html",
    speakerDeckUrl: "https://speakerdeck.com/sugitlab/designer-to-productmanager",
    image:
      "https://raw.githubusercontent.com/sugitlab/slide-deck/refs/heads/main/slides/ogps/design-to-product.png",
  },
  {
    title: "R35. Meetup in OKINAWA",
    url: "https://sugitlab.github.io/slide-deck/r35okinawa.html",
    image:
      "https://raw.githubusercontent.com/sugitlab/slide-deck/refs/heads/main/slides/ogps/r35okinawa.png",
  },
  {
    title: "ニックトレイン福岡｜逆算就活の話、と生成AI",
    url: "https://speakerdeck.com/sugitlab/20250228-nikkutrain-fukuoka-lt-session",
    image:
      "https://files.speakerdeck.com/presentations/e70119cba0ea461b8faa02ada3ee3efa/slide_0.jpg?34116949",
  },
];

const speakerDeckProfile = "https://speakerdeck.com/sugitlab";
const speakerDeckImageDirectory = "https://files.speakerdeck.com/presentations/";

export async function getSlideDecks(): Promise<SlideDeck[]> {
  const knownUrls = new Set(slideDecks.map((deck) => deck.speakerDeckUrl ?? deck.url));
  const publishedDecks = new Map<string, SlideDeck>();
  const signal = AbortSignal.timeout(8_000);

  for (let page = 1; ; page += 1) {
    const feedUrl = new URL(speakerDeckProfile + ".rss");
    if (page > 1) feedUrl.searchParams.set("page", String(page));

    const response = await fetch(feedUrl, { signal });
    if (!response.ok) {
      throw new Error("Speaker Deck feed returned HTTP " + response.status);
    }

    const $ = load(await response.text(), { xmlMode: true });
    const channel = $("rss > channel");
    if (channel.length !== 1 || channel.children("link").text().trim() !== speakerDeckProfile) {
      throw new Error("Invalid Speaker Deck feed");
    }

    const items = channel.children("item");
    if (items.length === 0) break;

    const count = publishedDecks.size;
    for (const item of items.toArray()) {
      const link = $(item).children("link").text().trim();
      const title = $(item).children("title").text().trim().normalize();
      const image = $(item).children("media\\:content").attr("url") ?? "";
      const path = link.slice(speakerDeckProfile.length + 1).replace(/[?#].*$/, "").replace(/\/$/, "");

      if (!title || !link.startsWith(speakerDeckProfile + "/") || !/^[^/\s]+$/.test(path)) {
        continue;
      }

      const url = speakerDeckProfile + "/" + path;
      publishedDecks.set(url, {
        title,
        url,
        image: image.startsWith(speakerDeckImageDirectory) ? image : null,
      });
    }

    if (publishedDecks.size === count) {
      throw new Error("Speaker Deck feed did not advance to a new page");
    }
  }

  const newDecks = Array.from(publishedDecks.values()).filter(({ url }) => !knownUrls.has(url));
  return [...newDecks, ...slideDecks];
}
