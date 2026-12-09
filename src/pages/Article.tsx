import { Fragment, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, ChevronRight, Link2, Linkedin, MessageCircle, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ArticleCard } from "@/components/ArticleCard";
import { NewsletterForm } from "@/components/NewsletterForm";
import { Reveal } from "@/components/Reveal";
import { SEO } from "@/components/SEO";
import { breadcrumbSchema } from "@/lib/schema";
import { articleImage, articleSrcSet, articles, formatArticleDate, getArticle } from "@/data/articles";
import { articleBodies } from "@/data/article-bodies";
import { parseArticle, wordsIn, type RichText } from "@/lib/article-content";
import { SITE, absoluteUrl, fetchPriority } from "@/lib/site";
import NotFound from "./NotFound";

const Rich = ({ content }: { content: RichText }) =>
  content.lead ? (
    <>
      <strong className="font-semibold text-foreground">{content.lead}</strong> — {content.text}
    </>
  ) : (
    <>{content.text}</>
  );

function ShareLinks({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const enc = encodeURIComponent;
  const links = [
    { label: "Share on LinkedIn", icon: Linkedin, href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}` },
    { label: "Share on X", icon: Twitter, href: `https://twitter.com/intent/tweet?url=${enc(url)}&text=${enc(title)}` },
    { label: "Share on WhatsApp", icon: MessageCircle, href: `https://wa.me/?text=${enc(`${title} ${url}`)}` },
  ];
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };
  const btn =
    "flex h-10 w-10 items-center justify-center rounded-full border bg-card text-muted-foreground transition-colors hover:border-primary hover:text-primary";

  return (
    <div className="flex items-center gap-2">
      {links.map((l) => (
        <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" aria-label={l.label} className={btn}>
          <l.icon className="h-4 w-4" />
        </a>
      ))}
      <button type="button" onClick={copy} aria-label="Copy link" className={btn}>
        {copied ? <Check className="h-4 w-4 text-success" /> : <Link2 className="h-4 w-4" />}
      </button>
      <span aria-live="polite" className="sr-only">
        {copied ? "Link copied" : ""}
      </span>
    </div>
  );
}

export default function Article() {
  const { slug = "" } = useParams();
  const article = getArticle(slug);
  const body = article ? articleBodies[article.id] : undefined;
  const blocks = useMemo(() => (body ? parseArticle(body.fullContent) : []), [body]);

  if (!article || !body) return <NotFound />;

  const path = `/blog/${article.id}`;
  const url = absoluteUrl(path);
  const index = articles.indexOf(article);
  const newer = articles[index - 1];
  const older = articles[index + 1];
  const related = [
    ...articles.filter((a) => a.category === article.category && a.id !== article.id),
    ...articles.filter((a) => a.category !== article.category),
  ].slice(0, 3);

  return (
    <>
      <SEO
        title={article.title}
        description={article.excerpt}
        path={path}
        type="article"
        image={articleImage(article.image, 1200)}
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: article.title,
            description: article.excerpt,
            image: articleImage(article.image, 1200),
            datePublished: article.date,
            dateModified: article.date,
            articleSection: article.category,
            wordCount: wordsIn(body.fullContent),
            mainEntityOfPage: url,
            author: { "@type": "Organization", name: SITE.name, url: SITE.url },
            publisher: {
              "@type": "Organization",
              name: SITE.name,
              logo: { "@type": "ImageObject", url: absoluteUrl("/favicon-512.png") },
            },
          },
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Insights", path: "/blog" },
            { name: article.title, path },
          ]),
        ]}
      />

      {/* Reading progress — CSS scroll-driven animation, no JavaScript */}
      <div aria-hidden className="reading-progress fixed inset-x-0 top-0 z-50 h-[3px] bg-primary" />

      <article>
        <header className="container max-w-4xl pb-10 pt-12 md:pt-16">
          <nav aria-label="Breadcrumb" className="animate-rise">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
              <li>
                <Link to="/" className="hover:text-foreground">
                  Home
                </Link>
              </li>
              <li className="flex items-center gap-1.5">
                <ChevronRight aria-hidden className="h-3 w-3" />
                <Link to="/blog" className="hover:text-foreground">
                  Insights
                </Link>
              </li>
              <li aria-current="page" className="flex items-center gap-1.5 text-foreground/80">
                <ChevronRight aria-hidden className="h-3 w-3" />
                {article.category}
              </li>
            </ol>
          </nav>
          <p className="mt-10 animate-rise">
            <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
              {article.category}
            </span>
          </p>
          <h1 className="mt-6 animate-rise-solid text-display-lg font-semibold text-foreground">{article.title}</h1>
          <p className="mt-6 max-w-3xl animate-rise text-xl leading-relaxed text-muted-foreground [animation-delay:100ms]">
            {article.excerpt}
          </p>
          <div className="mt-8 flex animate-rise flex-wrap items-center justify-between gap-6 border-t pt-6 [animation-delay:160ms]">
            <p className="text-sm text-muted-foreground">
              By <span className="font-medium text-foreground">{SITE.shortName} Consulting</span>
              <span className="mx-2 opacity-50">·</span>
              <time dateTime={article.date}>{formatArticleDate(article.date)}</time>
              <span className="mx-2 opacity-50">·</span>
              {article.readTime}
            </p>
            <ShareLinks url={url} title={article.title} />
          </div>
        </header>

        <div className="container max-w-6xl">
          <div className="relative aspect-[16/8] animate-rise overflow-hidden rounded-3xl bg-muted [animation-delay:200ms]">
            <img
              src={articleImage(article.image, 1280)}
              srcSet={articleSrcSet(article.image, [640, 960, 1280, 1600])}
              sizes="(min-width: 1152px) 1104px, 100vw"
              alt=""
              width={1280}
              height={640}
              {...fetchPriority("high")}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="container grid max-w-6xl gap-12 py-16 md:py-20 lg:grid-cols-12">
          <div className="article-body lg:col-span-8">
            {blocks.map((block, i) => (
              <Fragment key={i}>
                {block.type === "p" && (
                  <p>
                    <Rich content={block.content} />
                  </p>
                )}
                {block.type === "h" && <h2>{block.text}</h2>}
                {block.type === "ul" && (
                  <ul>
                    {block.items.map((item, j) => (
                      <li key={j}>
                        <Rich content={item} />
                      </li>
                    ))}
                  </ul>
                )}
                {block.type === "ol" && (
                  <ol>
                    {block.items.map((item, j) => (
                      <li key={j}>
                        <Rich content={item} />
                      </li>
                    ))}
                  </ol>
                )}
              </Fragment>
            ))}
            {body.additionalInfo && (
              <aside className="!mt-12 rounded-2xl border-l-4 border-primary bg-muted/60 px-6 py-5 text-sm leading-relaxed text-muted-foreground">
                {body.additionalInfo}
              </aside>
            )}
            <p className="!mt-10 text-sm italic text-muted-foreground">
              This article is general information, not professional advice for your specific situation.
            </p>
          </div>

          <aside className="lg:col-span-4">
            <div className="ink-section rounded-3xl p-8 lg:sticky lg:top-28">
              <div aria-hidden className="absolute -right-16 -top-16 -z-10 h-48 w-48 glow-highlight" />
              <p className="eyebrow eyebrow-light">Need a hand?</p>
              <p className="mt-4 text-xl font-semibold leading-snug">
                Put these ideas to work in <span className="serif-accent text-highlight">your business.</span>
              </p>
              <p className="mt-3 text-sm leading-relaxed text-white/65">
                Book a free, no-obligation consultation with our {article.category.toLowerCase()} specialists.
              </p>
              <Button asChild variant="highlight" className="mt-6 w-full">
                <Link to="/contact">
                  Book a consultation <ArrowRight />
                </Link>
              </Button>
            </div>
          </aside>
        </div>
      </article>

      {/* Previous / next */}
      <nav aria-label="More articles" className="container max-w-6xl">
        <div className="grid gap-4 border-y py-8 sm:grid-cols-2">
          {older ? (
            <Link to={`/blog/${older.id}`} className="group rounded-2xl p-4 transition-colors hover:bg-muted">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                <ArrowLeft className="h-3.5 w-3.5" /> Previous
              </span>
              <span className="mt-2 block font-semibold text-foreground group-hover:text-primary">{older.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {newer && (
            <Link to={`/blog/${newer.id}`} className="group rounded-2xl p-4 text-right transition-colors hover:bg-muted">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                Next <ArrowRight className="h-3.5 w-3.5" />
              </span>
              <span className="mt-2 block font-semibold text-foreground group-hover:text-primary">{newer.title}</span>
            </Link>
          )}
        </div>
      </nav>

      <section className="py-20 md:py-24">
        <div className="container">
          <Reveal>
            <h2 className="text-display-md font-semibold text-foreground">
              Keep <span className="serif-accent text-primary">reading</span>
            </h2>
          </Reveal>
          <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {related.map((a, i) => (
              <Reveal as="li" key={a.id} delay={i * 80}>
                <ArticleCard article={a} />
              </Reveal>
            ))}
          </ul>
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
