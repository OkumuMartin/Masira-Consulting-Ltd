import { describe, expect, it } from "vitest";
import { parseArticle, splitLead } from "./article-content";
import { articles } from "@/data/articles";
import { articleBodies } from "@/data/article-bodies";

describe("parseArticle", () => {
  it("turns headings and bullet blocks into structured blocks", () => {
    const blocks = parseArticle(
      "Intro paragraph here.\n\nImplementation roadmap:\n1. First step.\n2. Second step.\n\n• Cloud adoption — move workloads.\n• Automation — remove manual work.",
    );
    expect(blocks.map((b) => b.type)).toEqual(["p", "h", "ol", "ul"]);
    expect(blocks[1]).toEqual({ type: "h", text: "Implementation roadmap" });
    expect(blocks[3]).toMatchObject({ items: [{ lead: "Cloud adoption", text: "move workloads." }, expect.anything()] });
  });

  it("merges numbered items separated by blank lines into one list", () => {
    const blocks = parseArticle("1. One — a.\n\n2. Two — b.\n\n3. Three — c.");
    expect(blocks).toHaveLength(1);
    expect(blocks[0]).toMatchObject({ type: "ol" });
    if (blocks[0].type === "ol") expect(blocks[0].items).toHaveLength(3);
  });

  it("treats a short line followed by a list as a heading", () => {
    const blocks = parseArticle("Phase 1 - Research & Validation (0-3 months)\n• Macro analysis\n• Customer discovery");
    expect(blocks[0]).toEqual({ type: "h", text: "Phase 1 - Research & Validation (0-3 months)" });
  });

  it("parses every published article into non-empty blocks", () => {
    for (const a of articles) {
      const body = articleBodies[a.id];
      expect(body, `missing body for ${a.id}`).toBeDefined();
      const blocks = parseArticle(body.fullContent);
      expect(blocks.length, a.id).toBeGreaterThan(1);
    }
  });
});

describe("splitLead", () => {
  it("bolds short colon lead-ins only", () => {
    expect(splitLead("Real-world example: A Mombasa importer…")).toEqual({
      lead: "Real-world example",
      text: "A Mombasa importer…",
    });
    expect(splitLead("This sentence has a colon much later than four words: ok")).toEqual({
      text: "This sentence has a colon much later than four words: ok",
    });
  });
});
