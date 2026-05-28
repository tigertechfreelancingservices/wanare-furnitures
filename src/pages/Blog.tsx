import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { useLanguage } from "@/context/LanguageContext";
import { Calendar, User, ArrowRight, Clock } from "lucide-react";

const categories = [
  "All",
  "Furniture Buying Guides",
  "Electronics Explained",
  "Maintenance Tips",
  "New Home Setup",
];

const blogPosts = [
  {
    id: 1,
    title: "How to Choose the Perfect Sofa for Your Living Room",
    excerpt: "A comprehensive guide to selecting the right sofa considering size, material, style, and budget.",
    category: "Furniture Buying Guides",
    author: "Wanare Team",
    date: "January 15, 2024",
    readTime: "5 min read",
    image: null,
  },
  {
    id: 2,
    title: "Smart TV Buying Guide 2024: What to Look For",
    excerpt: "Everything you need to know about screen technology, smart features, and getting the best value.",
    category: "Electronics Explained",
    author: "Wanare Team",
    date: "January 10, 2024",
    readTime: "7 min read",
    image: null,
  },
  {
    id: 3,
    title: "Furniture Care 101: Making Your Investment Last",
    excerpt: "Essential tips for maintaining wood furniture, upholstery, and keeping everything looking new.",
    category: "Maintenance Tips",
    author: "Wanare Team",
    date: "January 5, 2024",
    readTime: "4 min read",
    image: null,
  },
  {
    id: 4,
    title: "Setting Up Your First Home: A Complete Checklist",
    excerpt: "Room-by-room guide to furnishing your new home without breaking the bank.",
    category: "New Home Setup",
    author: "Wanare Team",
    date: "December 28, 2023",
    readTime: "10 min read",
    image: null,
  },
  {
    id: 5,
    title: "AC Buying Guide: Tonnage, Star Rating & More Explained",
    excerpt: "Understanding air conditioner specifications to choose the right AC for your room.",
    category: "Electronics Explained",
    author: "Wanare Team",
    date: "December 20, 2023",
    readTime: "6 min read",
    image: null,
  },
  {
    id: 6,
    title: "Modular Kitchen vs Traditional Kitchen: Which is Right for You?",
    excerpt: "Comparing costs, benefits, and considerations for your kitchen renovation decision.",
    category: "Furniture Buying Guides",
    author: "Wanare Team",
    date: "December 15, 2023",
    readTime: "8 min read",
    image: null,
  },
];

const Blog = () => {
  const { t } = useLanguage();

  return (
    <Layout>
      {/* Hero */}
      <section className="bg-secondary text-secondary-foreground py-16 md:py-24">
        <div className="container-custom mx-auto px-4 md:px-8">
          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">{t("ourBlog")}</h1>
          <p className="text-secondary-foreground/70 max-w-2xl">{t("blogSubtitle")}</p>
        </div>
      </section>

      {/* Blog Content */}
      <section className="section-padding bg-background">
        <div className="container-custom mx-auto">
          {/* Categories */}
          <div className="flex flex-wrap gap-3 mb-10">
            {categories.map((category, index) => (
              <button
                key={index}
                className={`px-5 py-2.5 rounded-lg font-medium transition-all ${
                  index === 0
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-foreground hover:bg-muted/80"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Blog Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <article
                key={post.id}
                className="card-elevated overflow-hidden group hover:-translate-y-2 transition-all duration-300"
              >
                <div className="h-48 bg-muted flex items-center justify-center">
                  <span className="text-muted-foreground/50 text-sm">Blog Image</span>
                </div>
                <div className="p-6">
                  <span className="inline-block text-accent text-xs font-medium uppercase tracking-wider mb-3">
                    {post.category}
                  </span>
                  <h3 className="font-heading font-semibold text-lg text-foreground mb-3 line-clamp-2 group-hover:text-accent transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {post.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {post.readTime}
                      </span>
                    </div>
                  </div>
                  <Link
                    to={`/blog/${post.id}`}
                    className="inline-flex items-center gap-2 text-accent font-medium text-sm mt-4 group-hover:gap-3 transition-all"
                  >
                    Read More <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center gap-2 mt-12">
            <button className="w-10 h-10 rounded-lg bg-primary text-primary-foreground font-medium">
              1
            </button>
            <button className="w-10 h-10 rounded-lg bg-muted text-foreground hover:bg-muted/80 transition-colors">
              2
            </button>
            <button className="w-10 h-10 rounded-lg bg-muted text-foreground hover:bg-muted/80 transition-colors">
              3
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="section-padding bg-warm-cream">
        <div className="container-custom mx-auto">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4">
              Stay Updated with Our Latest Tips
            </h2>
            <p className="text-muted-foreground mb-6">
              Get expert advice and exclusive offers delivered to your inbox.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <button type="submit" className="btn-accent whitespace-nowrap">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Blog;
