import { Hammer, ShoppingBag, Cpu } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const ServicesSection = () => {
  const { t } = useLanguage();

  const services = [
    {
      icon: Hammer,
      title: t("furnitureManufacturing") || "Furniture Manufacturing",
      description: t("furnitureManufacturingDesc") || "Custom-made furniture crafted in our own factory with premium materials and expert craftsmanship. From concept to delivery.",
      features: [t("customDesigns"), t("qualityMaterials"), t("expertCraftsmanship")],
    },
    {
      icon: ShoppingBag,
      title: t("furnitureTrading") || "Furniture Trading",
      description: t("furnitureTradingDesc") || "Curated collection of premium furniture from trusted brands. Wide selection for every budget and style preference.",
      features: [t("trustedBrands"), t("wideSelection"), t("bestPrices")],
    },
    {
      icon: Cpu,
      title: t("electronicsTrading") || "Electronics Trading",
      description: t("electronicsTradingDesc") || "Latest electronics and appliances from top brands. Complete home entertainment and smart solutions.",
      features: [t("latestTechnology"), t("topBrands"), t("warrantySupport")],
    },
  ];

  return (
    <section className="section-padding bg-background">
      <div className="container-custom mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block text-accent font-medium text-sm tracking-wider uppercase mb-2">
            What We Offer
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            Our Services
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Three pillars of excellence that make Wanare your one-stop destination 
            for all home and office needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group p-8 rounded-2xl border border-border bg-card hover:bg-accent/5 transition-all duration-300 hover:shadow-card"
            >
              <div className="w-16 h-16 bg-accent/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent group-hover:scale-110 transition-all duration-300">
                <service.icon className="w-8 h-8 text-accent group-hover:text-accent-foreground transition-colors" />
              </div>
              <h3 className="font-heading font-semibold text-xl text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                {service.description}
              </p>
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm text-foreground">
                    <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
