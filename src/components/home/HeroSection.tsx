import { Link } from "react-router-dom";
import { ArrowRight, MapPin, MessageCircle } from "lucide-react";
import heroImage from "@/assets/hero-showroom.webp";
import { useLanguage } from "@/context/LanguageContext";

const HeroSection = () => {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Wanare Furniture Showroom"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-secondary/90 via-secondary/70 to-secondary/40" />
      </div>

      {/* Content */}
      <div className="relative container-custom mx-auto px-4 md:px-8 py-16">
        <div className="max-w-2xl animate-slide-up">
          <span className="inline-block text-accent font-medium text-sm tracking-wider uppercase mb-4">
            {t("heroBadge")}
          </span>
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6">
            {t("heroHeading")}
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 leading-relaxed">
            {t("heroSub")}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 bg-accent text-accent-foreground px-8 py-4 rounded-lg font-medium text-lg transition-all duration-300 hover:bg-accent/90 hover:shadow-elevated"
            >
              <MapPin className="w-5 h-5" />
              {t("visitShowroom")}
            </Link>
            <a
              href="https://wa.me/919607169071?text=Hi%2C%20I%27m%20interested%20in%20getting%20the%20best%20price%20for%20furniture%20and%20electronics"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white px-8 py-4 rounded-lg font-medium text-lg transition-all duration-300 hover:bg-[#20BD5A] hover:shadow-elevated"
            >
              <MessageCircle className="w-5 h-5" />
              {t("getBestPriceWhatsApp")}
            </a>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap gap-6 mt-10 pt-8 border-t border-primary-foreground/20">
            <div className="text-center">
              <span className="block text-3xl font-bold text-accent">20+</span>
              <span className="text-sm text-primary-foreground/70">{t("yearsExperience")}</span>
            </div>
            <div className="text-center">
              <span className="block text-3xl font-bold text-accent">5000+</span>
              <span className="text-sm text-primary-foreground/70">{t("happyFamilies")}</span>
            </div>
            <div className="text-center">
              <span className="block text-3xl font-bold text-accent">100%</span>
              <span className="text-sm text-primary-foreground/70">{t("qualityAssured")}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
