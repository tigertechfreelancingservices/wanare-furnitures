import { Link } from "react-router-dom";
import { Sparkles, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const SeasonalBanner = () => {
  const { t } = useLanguage();

  return (
    <section className="section-padding bg-primary">
      <div className="container-custom mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <div>
            <div className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-4 py-1.5 rounded-full text-sm font-medium mb-4">
              <Sparkles className="w-4 h-4" />
              {t("newYearOfferBadge")}
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground mb-3">
              {t("upTo40Off")}
            </h2>
            <p className="text-primary-foreground/80 max-w-xl">{t("seasonalBannerSub") || ""}</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/products"
              className="inline-flex items-center justify-center gap-2 bg-accent text-accent-foreground px-8 py-4 rounded-lg font-medium transition-all duration-300 hover:bg-accent/90"
            >
              {t("viewOffers")} <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href="https://wa.me/919607169071?text=Hi%2C%20I%27m%20interested%20in%20your%20New%20Year%20special%20offers%20on%20room%20sets"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-primary-foreground/10 text-primary-foreground border border-primary-foreground/30 px-8 py-4 rounded-lg font-medium transition-all duration-300 hover:bg-primary-foreground/20"
            >
              {t("getComboPrice")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SeasonalBanner;
