import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle, ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { toast } from "@/hooks/use-toast";
import { useLanguage } from "@/context/LanguageContext";

const products = [
  {
    id: 1,
    name: "Premium L-Shape Sofa",
    category: "Furniture",
    price: "₹45,000",
    originalPrice: "₹55,000",
    image: null,
  },
  {
    id: 2,
    name: "King Size Bed with Storage",
    category: "Furniture",
    price: "₹38,000",
    originalPrice: "₹48,000",
    image: null,
  },
  {
    id: 3,
    name: "55\" Smart LED TV",
    category: "Electronics",
    price: "₹42,000",
    originalPrice: "₹52,000",
    image: null,
  },
  {
    id: 4,
    name: "1.5 Ton Split AC",
    category: "Electronics",
    price: "₹35,000",
    originalPrice: "₹42,000",
    image: null,
  },
];

const FeaturedProducts = () => {
  const { addToCart } = useCart();
  const { t } = useLanguage();

  const handleAddToCart = (product: typeof products[0]) => {
    addToCart({
      id: product.id,
      name: product.name,
      category: product.category,
      price: product.price,
      originalPrice: product.originalPrice,
    });
    toast({ title: t("addedToCart"), description: product.name });
  };

  return (
    <section className="section-padding bg-warm-cream">
      <div className="container-custom mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-12">
          <div>
            <span className="inline-block text-accent font-medium text-sm tracking-wider uppercase mb-2">
              {t("topPicks")}
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
              {t("featuredProducts")}
            </h2>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-accent font-medium hover:gap-3 transition-all"
          >
            View All Products <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="card-elevated overflow-hidden group hover:-translate-y-2 transition-all duration-300"
            >
              <div className="relative h-48 bg-muted flex items-center justify-center">
                <span className="text-muted-foreground/50 text-sm">{t("productImageLabel")}</span>
                <span className="absolute top-3 left-3 bg-accent text-accent-foreground text-xs font-medium px-2 py-1 rounded">
                  {product.category}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-heading font-semibold text-foreground mb-2 line-clamp-2">
                  {product.name}
                </h3>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-lg font-bold text-foreground">{product.price}</span>
                  <span className="text-sm text-muted-foreground line-through">{product.originalPrice}</span>
                </div>
                <div className="flex gap-2">
                  <a
                    href={`https://wa.me/919607169071?text=Hi%2C%20I%27m%20interested%20in%20${encodeURIComponent(product.name)}%20priced%20at%20${encodeURIComponent(product.price)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white flex-1 py-2.5 rounded-lg font-medium text-sm hover:bg-[#20BD5A] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    {t("whatsapp")}
                  </a>
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-4 py-2.5 rounded-lg font-medium text-sm hover:bg-primary/90 transition-colors"
                  >
                    <ShoppingCart className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
