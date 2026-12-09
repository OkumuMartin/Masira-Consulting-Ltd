import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { articleImage, articleSrcSet, formatArticleDate, type Article } from "@/data/articles";
import { cn } from "@/lib/utils";
import { fetchPriority } from "@/lib/site";

interface ArticleCardProps {
  article: Article;
  featured?: boolean;
  className?: string;
  /** Load the image eagerly (above the fold). */
  priority?: boolean;
}

export function ArticleCard({ article, featured, className, priority }: ArticleCardProps) {
  return (
    <Link
      to={`/blog/${article.id}`}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-3xl border bg-card shadow-soft transition-[box-shadow,transform,border-color] duration-500 ease-out-expo hover:-translate-y-1 hover:border-primary/30 hover:shadow-lift",
        featured && "lg:grid lg:grid-cols-2",
        className,
      )}
    >
      <div className={cn("relative overflow-hidden bg-muted", featured ? "aspect-[16/10] lg:aspect-auto lg:min-h-[26rem]" : "aspect-[16/10]")}>
        <img
          src={articleImage(article.image, featured ? 960 : 640)}
          srcSet={articleSrcSet(article.image)}
          sizes={featured ? "(min-width: 1024px) 640px, 100vw" : "(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"}
          alt=""
          width={640}
          height={400}
          loading={priority ? "eager" : "lazy"}
          {...(priority ? fetchPriority("high") : {})}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
        />
        <span className="absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 text-xs font-semibold text-foreground backdrop-blur">
          {article.category}
        </span>
      </div>
      <div className={cn("flex flex-1 flex-col p-6 md:p-7", featured && "lg:justify-center lg:p-12")}>
        <p className="text-xs text-muted-foreground">
          <time dateTime={article.date}>{formatArticleDate(article.date)}</time>
          <span className="mx-2 opacity-50">·</span>
          {article.readTime}
        </p>
        <h3
          className={cn(
            "mt-3 font-semibold leading-snug text-foreground transition-colors group-hover:text-primary",
            featured ? "text-2xl md:text-3xl" : "text-lg",
          )}
        >
          {article.title}
        </h3>
        <p className={cn("mt-3 text-sm leading-relaxed text-muted-foreground", !featured && "line-clamp-3")}>
          {article.excerpt}
        </p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-primary">
          Read article
          <ArrowUpRight
            aria-hidden
            className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </span>
      </div>
    </Link>
  );
}
