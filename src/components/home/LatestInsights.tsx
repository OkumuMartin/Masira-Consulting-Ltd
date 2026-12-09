import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { ArticleCard } from "@/components/ArticleCard";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { articles } from "@/data/articles";

export function LatestInsights() {
  return (
    <section className="py-24 md:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="Insights"
          title={
            <>
              Ideas that <span className="serif-accent text-primary">drive growth</span>
            </>
          }
          description="Practical perspectives on strategy, people, finance and technology for Kenyan businesses."
          aside={
            <Link to="/blog" className="group inline-flex items-center gap-2 text-sm font-semibold text-primary">
              All insights
              <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          }
        />
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.slice(0, 3).map((article, i) => (
            <Reveal as="li" key={article.id} delay={i * 90}>
              <ArticleCard article={article} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
