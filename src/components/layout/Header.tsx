import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, ShoppingCart } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";
import logo from "@/assets/Logo.jpeg";  

const navigation = [
  { key: "navHome", href: "/" },
  { key: "navProducts", href: "/products" },
  { key: "navGallery", href: "/gallery" },
  { key: "navAbout", href: "/about" },
  { key: "navBlog", href: "/blog" },
  { key: "navContact", href: "/contact" },
];

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { totalItems } = useCart();

  const isActive = (href: string) => location.pathname === href;
  const { t } = useLanguage();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-md border-b border-border/50 shadow-soft">
      <nav className="container-custom mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 self-center" aria-label="Home">
            <div className="w-12 h-12 md:w-14 md:h-14 rounded-md flex items-center justify-center overflow-hidden">
              <img src={logo} alt="Wanare Logo" className="block max-w-full max-h-full object-contain" />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navigation.map((item) => (
              <Link
                key={item.key}
                to={item.href}
                className={`font-medium text-sm transition-colors duration-200 link-underline ${
                  isActive(item.href)
                    ? "text-accent"
                    : "text-foreground hover:text-accent"
                }`}
              >
                {t(item.key)}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            {/* <Link to="/cart" className="relative p-2 text-foreground hover:text-accent transition-colors">
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-xs w-5 h-5 rounded-full flex items-center justify-center font-medium">
                  {totalItems}
                </span>
              )}
            </Link> */}
            <a
              href="tel:+919607169071"
              className="flex items-center gap-2 text-foreground hover:text-accent transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span className="text-sm font-medium">+91 96071 69071</span>
            </a>
            <a
              href="https://wa.me/919607169071?text=Hi%2C%20I%27m%20interested%20in%20your%20products"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-accent text-sm"
            >
              {t("getBestPrice")}
            </a>

            {/* Language toggle */}
            <LanguageToggle />
          </div>

          {/* Mobile Cart & Menu */}
          <div className="flex items-center gap-2 lg:hidden">
            <Link to="/cart" className="relative p-2 text-foreground hover:text-accent transition-colors">
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-xs w-5 h-5 rounded-full flex items-center justify-center font-medium">
                  {totalItems}
                </span>
              )}
            </Link>
            <button
              type="button"
              className="p-2 text-foreground"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-border animate-fade-in">
            <div className="flex flex-col gap-4">
              {navigation.map((item) => (
                <Link
                  key={item.key}
                  to={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`font-medium py-2 transition-colors ${
                    isActive(item.href)
                      ? "text-accent"
                      : "text-foreground hover:text-accent"
                  }`}
                >
                  {t(item.key)}
                </Link>
              ))}
              <a
                href="https://wa.me/919607169071?text=Hi%2C%20I%27m%20interested%20in%20your%20products"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent text-center mt-2"
              >
                Get Best Price on WhatsApp
              </a>
              <div className="flex items-center gap-2 mt-2">
                <LanguageToggle />
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;

function LanguageToggle() {
  const { lang, setLang, t } = useLanguage();

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => setLang(lang === "en" ? "mr" : "en")}
        aria-label="Toggle language"
        className="px-3 py-1 rounded-md border border-border text-sm"
      >
        {lang === "en" ? "मराठी" : "ENGLISH"}
      </button>
    </div>
  );
}
