import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { useCart } from "@/context/CartContext";
import { Minus, Plus, Trash2, ShoppingCart, ArrowLeft, MessageCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const Cart = () => {
  const { items, updateQuantity, removeFromCart, clearCart } = useCart();

  const generateWhatsAppMessage = () => {
    if (items.length === 0) return "";
    let msg = "Hi, I'm interested in the following products:\n\n";
    items.forEach((item) => {
      msg += `• ${item.name} (${item.price}) x ${item.quantity}\n`;
    });
    msg += "\nPlease share the best prices and availability.";
    return encodeURIComponent(msg);
  };

  const { t } = useLanguage();

  return (
    <Layout>
      <section className="section-padding bg-background min-h-[60vh]">
        <div className="container-custom mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <Link to="/products" className="text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
              {t("yourCart")}
            </h1>
            {items.length > 0 && (
              <span className="bg-accent text-accent-foreground text-sm font-medium px-3 py-1 rounded-full">
                {items.length} {items.length === 1 ? "item" : "items"}
              </span>
            )}
          </div>

          {items.length === 0 ? (
            <div className="text-center py-20">
              <ShoppingCart className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
              <h2 className="font-heading text-2xl font-semibold text-foreground mb-2">
                {t("cartEmptyTitle")}
              </h2>
              <p className="text-muted-foreground mb-6">{t("browseProducts")}</p>
              <Link to="/products" className="btn-accent">{t("browseProducts")}</Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-4">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="card-elevated p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4"
                  >
                    <div className="w-20 h-20 bg-muted rounded-lg flex items-center justify-center shrink-0">
                      <span className="text-muted-foreground/50 text-xs">Image</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-heading font-semibold text-foreground">{item.name}</h3>
                      <p className="text-sm text-muted-foreground capitalize">{item.category}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="font-bold text-foreground">{item.price}</span>
                        <span className="text-sm text-muted-foreground line-through">{item.originalPrice}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center border border-border rounded-lg overflow-hidden">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-2 hover:bg-muted transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="px-4 font-medium text-sm">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-2 hover:bg-muted transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="p-2 text-muted-foreground hover:text-destructive transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
                <button
                  onClick={clearCart}
                  className="text-sm text-muted-foreground hover:text-destructive transition-colors"
                >
                  Clear Cart
                </button>
              </div>

              {/* Summary */}
              <div className="card-elevated p-6 h-fit sticky top-24">
                <h3 className="font-heading font-semibold text-lg mb-4">Enquiry Summary</h3>
                <div className="space-y-2 mb-6">
                  {items.map((item) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span className="text-muted-foreground truncate mr-2">
                        {item.name} × {item.quantity}
                      </span>
                      <span className="font-medium shrink-0">{item.price}</span>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground mb-4">
                  * Final pricing will be shared on WhatsApp after discussion
                </p>
                <a
                  href={`https://wa.me/919607169071?text=${generateWhatsAppMessage()}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white w-full py-3 rounded-lg font-medium transition-all hover:bg-[#20BD5A]"
                >
                  <MessageCircle className="w-5 h-5" />
                  Send Enquiry on WhatsApp
                </a>
              </div>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Cart;
