/**
 * Insights articles. Each article gets its own prerendered page at
 * /blog/:id — add a new object here and it is automatically included in the
 * listing, the sitemap and the home page "Latest insights" strip.
 *
 * Article bodies live in article-bodies.ts (loaded only on article pages, so
 * listings stay light). Body format (`fullContent`): blank-line separated blocks. A block whose
 * lines start with "• " or "1. " renders as a list; a short line ending in ":"
 * renders as a subheading. See lib/article-content.ts.
 */
export const categories = ["All", "Strategy", "HR", "Marketing", "Technology", "Finance"] as const;

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
}

const rawArticles: Article[] = [
  {
    id: "digital-transformation-2025",
    title: "Digital Transformation: A Roadmap for East African SMEs",
    excerpt: "How small and mid-sized enterprises in Kenya can leverage cloud computing, automation, and data analytics to compete globally.",
    category: "Technology",
    date: "2025-06-15",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&q=80"
  },
  {
    id: "talent-retention-strategies",
    title: "5 Talent Retention Strategies That Actually Work",
    excerpt: "Beyond competitive salaries — discover the non-monetary levers that keep your best people engaged and loyal.",
    category: "HR",
    date: "2025-05-28",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=600&q=80"
  },
  {
    id: "financial-reporting-best-practices",
    title: "Financial Reporting Best Practices for Growing Businesses",
    excerpt: "Streamline your financial reporting process with these proven frameworks that improve decision-making and investor confidence.",
    category: "Finance",
    date: "2025-05-10",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&q=80"
  },
  {
    id: "market-entry-strategy",
    title: "Entering New Markets: A Strategic Framework",
    excerpt: "A step-by-step guide to evaluating, planning, and executing successful market expansion across East Africa.",
    category: "Strategy",
    date: "2025-04-22",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80"
  },
  {
    id: "social-media-roi",
    title: "Measuring Social Media ROI for B2B Companies",
    excerpt: "Move beyond vanity metrics — learn how to attribute revenue and pipeline growth to your social media efforts.",
    category: "Marketing",
    date: "2025-04-05",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600&q=80"
  },
  {
    id: "cybersecurity-essentials",
    title: "Cybersecurity Essentials Every Business Leader Must Know",
    excerpt: "From phishing awareness to zero-trust architecture — the non-technical guide to protecting your organisation.",
    category: "Technology",
    date: "2025-03-18",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&q=80"
  },
  {
    id: "kenya-labour-laws-2025",
    title: "Kenya Labour Laws Every Employer Must Know in 2025",
    excerpt: "A practical guide to employment contracts, termination procedures, leave entitlements, and NSSF/NHIF obligations for Kenyan employers.",
    category: "HR",
    date: "2025-07-01",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&q=80"
  },
  {
    id: "recruitment-process-kenya",
    title: "How to Build a Winning Recruitment Process for Your Business",
    excerpt: "Step-by-step guide to attracting, screening, and hiring top talent in Kenya — without wasting time or money.",
    category: "HR",
    date: "2025-07-08",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&q=80"
  },
  {
    id: "business-plan-kenya",
    title: "Business Planning 101: How to Write a Business Plan That Works",
    excerpt: "A practical, no-nonsense guide to writing a business plan that attracts investors, secures bank loans, and guides your growth in Kenya.",
    category: "Strategy",
    date: "2025-07-15",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80"
  },
  {
    id: "leadership-skills-kenya",
    title: "Leadership Skills Every Kenyan Business Owner Needs",
    excerpt: "From decision-making under pressure to building high-performance teams — the leadership capabilities that separate thriving businesses from struggling ones.",
    category: "Strategy",
    date: "2025-07-22",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&q=80"
  },
  {
    id: "kra-tax-compliance-kenya",
    title: "KRA Tax Compliance Guide for Small Businesses in Kenya 2025",
    excerpt: "Everything you need to know about VAT, PAYE, corporate tax, and iTax filing to keep your business compliant and avoid KRA penalties.",
    category: "Finance",
    date: "2025-07-29",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&q=80"
  },
  {
    id: "cash-flow-management-kenya",
    title: "How to Manage Cash Flow and Avoid Business Failure in Kenya",
    excerpt: "Cash flow problems are the number one reason Kenyan SMEs fail. Learn practical strategies to forecast, manage, and improve your cash position.",
    category: "Finance",
    date: "2025-08-05",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=600&q=80"
  },
  {
    id: "brand-identity-kenya",
    title: "How to Build a Strong Brand Identity for Your Business in Kenya",
    excerpt: "Your brand is more than a logo — it is the total experience clients have with your business. Learn how to build a brand that commands trust and premium prices.",
    category: "Marketing",
    date: "2025-08-12",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1493421419110-74f4e85ba126?w=600&q=80"
  },
  {
    id: "customer-retention-strategies",
    title: "Customer Retention Strategies That Grow Revenue in Kenya",
    excerpt: "Acquiring a new client costs 5-7 times more than retaining an existing one. Discover proven strategies to keep your best clients coming back.",
    category: "Marketing",
    date: "2025-08-19",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80"
  },
  {
    id: "business-registration-kenya",
    title: "Business Registration and Compliance Requirements in Kenya 2025",
    excerpt: "A step-by-step guide to registering your business in Kenya — from choosing the right structure to getting your licenses, KRA PIN, and county permits.",
    category: "Strategy",
    date: "2025-08-26",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1568992687947-868a62a9f521?w=600&q=80"
  },
  {
    id: "mpesa-mobile-money-business",
    title: "How to Use M-Pesa and Mobile Money to Grow Your Business in Kenya",
    excerpt: "From M-Pesa Business Till to Lipa Na M-Pesa APIs — practical ways Kenyan businesses can use mobile money to increase sales, manage payments, and access credit.",
    category: "Technology",
    date: "2025-09-02",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1556742111-a301076d9d18?w=600&q=80"
  }
];


/** Newest first. */
export const articles: Article[] = [...rawArticles].sort((a, b) => b.date.localeCompare(a.date));

export const getArticle = (id: string) => articles.find((a) => a.id === id);

/** Unsplash images, resized by the CDN to exactly what the layout needs. */
export const articleImage = (src: string, width: number) => {
  const url = new URL(src);
  url.searchParams.set("w", String(width));
  url.searchParams.set("q", "70");
  url.searchParams.set("auto", "format");
  url.searchParams.set("fit", "crop");
  return url.toString();
};

export const articleSrcSet = (src: string, widths = [400, 640, 960, 1280]) =>
  widths.map((w) => `${articleImage(src, w)} ${w}w`).join(", ");

export const formatArticleDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
