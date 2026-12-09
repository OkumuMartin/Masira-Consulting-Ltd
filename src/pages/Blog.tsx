import { useDeferredValue, useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { ArticleCard } from "@/components/ArticleCard";
import { NewsletterForm } from "@/components/NewsletterForm";
import { Reveal } from "@/components/Reveal";
import { SEO } from "@/components/SEO";
import { breadcrumbSchema } from "@/lib/schema";
import { PageHero } from "@/components/sections/PageHero";
import { articles, categories } from "@/data/articles";
import { SITE, absoluteUrl } from "@/lib/site";
import { cn } from "@/lib/utils";

type Category = (typeof categories)[number];

export default function Blog() {
  const [active, setActive] = useState<Category>("All");
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);

  const filtered = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return articles.filter(
      (a) =>
        (active === "All" || a.category === active) &&
        (!q || a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q)),
    );
  }, [active, deferredQuery]);

  const isDefaultView = active === "All" && !deferredQuery.trim();
  const [featured, ...rest] = filtered;

  return (
    <>
      <SEO
        title="Insights & Articles"
        path="/blog"
        description="Expert articles on strategy, HR, marketing, finance and technology for businesses in Kenya and East Africa, from the consultants at Masira & CO."
        jsonLd={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Insights", path: "/blog" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Blog",
            name: `${SITE.name} Insights`,
            url: absoluteUrl("/blog"),
            blogPost: articles.map((a) => ({
              "@type": "BlogPosting",
              headline: a.title,
              url: absoluteUrl(`/blog/${a.id}`),
              datePublished: a.date,
            })),
          },
        ]}
      />
      <PageHero
        eyebrow="Insights"
        breadcrumb={[{ label: "Insights" }]}
        title={
          <>
            Ideas that <span className="serif-accent text-gradient">drive growth.</span>
          </>
        }
        description="Expert perspectives on strategy, people, technology and finance — written for Kenyan and East African businesses."
      />

      {/* Filters */}
      <div className="sticky top-16 z-30 border-b bg-background/85 backdrop-blur-xl backdrop-saturate-150 md:top-[72px]">
        <div className="container flex flex-col gap-3 py-3 md:flex-row md:items-center md:justify-between">
          <div role="group" aria-label="Filter by category" className="scrollbar-hide -mx-1 flex gap-1 overflow-x-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActive(cat)}
                aria-pressed={active === cat}
                className={cn(
                  "whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  active === cat
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="relative md:w-72">
            <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <label htmlFor="article-search" className="sr-only">
              Search articles
            </label>
            <input
              id="article-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles…"
              className="h-10 w-full rounded-full border border-input bg-background pl-10 pr-10 text-sm transition-colors placeholder:text-muted-foreground focus-visible:border-primary focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/15 [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground hover:bg-muted"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      <section className="py-16 md:py-20">
        <div className="container">
          <p className="sr-only" aria-live="polite">
            {filtered.length} {filtered.length === 1 ? "article" : "articles"} found
          </p>

          {filtered.length === 0 ? (
            <div className="rounded-3xl border border-dashed py-24 text-center">
              <p className="text-lg font-medium text-foreground">No articles match your search.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setActive("All");
                }}
                className="mt-3 text-sm font-semibold text-primary hover:underline"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <>
              {isDefaultView && featured && (
                <Reveal className="mb-8">
                  <ArticleCard article={featured} featured priority />
                </Reveal>
              )}
              <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {(isDefaultView ? rest : filtered).map((article, i) => (
                  <Reveal as="li" key={article.id} delay={(i % 3) * 80}>
                    <ArticleCard article={article} />
                  </Reveal>
                ))}
              </ul>
            </>
          )}
        </div>
      </section>

      <section className="pb-24 md:pb-32">
        <div className="container">
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}
