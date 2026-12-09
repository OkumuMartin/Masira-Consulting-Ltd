/**
 * Turns the plain-text article format in data/articles.ts into structured
 * blocks so articles render with real headings and lists (better readability
 * and better SEO than one big pre-wrapped paragraph).
 */

/** Text with an optional bold lead-in, e.g. "Cloud adoption — migrate…". */
export interface RichText {
  lead?: string;
  text: string;
}

export type Block =
  | { type: "p"; content: RichText }
  | { type: "h"; text: string }
  | { type: "ul" | "ol"; items: RichText[] };

const BULLET = /^[•▪●\-–]\s+/;
const NUMBERED = /^\d{1,2}[.)]\s+/;

const wordCount = (s: string) => s.trim().split(/\s+/).length;

/** Split "Lead — rest" or "Lead: rest" into a bold lead and body text. */
export const splitLead = (line: string): RichText => {
  const dash = line.match(/^(.{2,60}?)\s+[—–]\s+(.+)$/);
  if (dash) return { lead: dash[1], text: dash[2] };
  const colon = line.match(/^([^:]{2,40}):\s+(.+)$/);
  if (colon && wordCount(colon[1]) <= 4) return { lead: colon[1], text: colon[2] };
  return { text: line };
};

const isHeading = (line: string, nextIsList: boolean) => {
  if (line.endsWith(":") && wordCount(line) <= 4) return true;
  return nextIsList && line.length < 90 && !/[.!?:]$/.test(line);
};

export function parseArticle(content: string): Block[] {
  const blocks: Block[] = [];

  const pushList = (type: "ul" | "ol", item: RichText) => {
    const last = blocks[blocks.length - 1];
    if (last && last.type === type) last.items.push(item);
    else blocks.push({ type, items: [item] });
  };

  for (const chunk of content.split(/\n\s*\n/)) {
    const lines = chunk
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
    let paragraph: string[] = [];
    const flush = () => {
      if (paragraph.length) blocks.push({ type: "p", content: splitLead(paragraph.join(" ")) });
      paragraph = [];
    };

    lines.forEach((line, i) => {
      const next = lines[i + 1] ?? "";
      if (BULLET.test(line)) {
        flush();
        pushList("ul", splitLead(line.replace(BULLET, "")));
      } else if (NUMBERED.test(line)) {
        flush();
        pushList("ol", splitLead(line.replace(NUMBERED, "")));
      } else if (isHeading(line, BULLET.test(next) || NUMBERED.test(next))) {
        flush();
        blocks.push({ type: "h", text: line.replace(/:$/, "") });
      } else {
        paragraph.push(line);
      }
    });
    flush();
  }

  return blocks;
}

/** Plain-text word count → "N min read" (used for structured data). */
export const wordsIn = (content: string) => content.split(/\s+/).filter(Boolean).length;
