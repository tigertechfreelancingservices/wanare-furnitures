import { Factory, Palette, Home, Award } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const WhyChooseUs = () => {
  const { t } = useLanguage();

  const reasons = [
    {
      icon: Factory,
      title: t("ownManufacturing") || "Own Manufacturing",
      description: t("ownManufacturingDesc") || "Direct from our factory means better prices and customization options you won't find elsewhere.",
    },
    {
      icon: Palette,
      title: t("customFurniture") || "Custom Furniture",
      description: t("customFurnitureDesc") || "Design furniture that fits your space perfectly. Custom sizes, colors, and finishes available.",
    },
    {
      icon: Home,
      title: t("oneStopSolution") || "One-Stop Solution",
      description: t("oneStopSolutionDesc") || "Furniture and electronics together. Complete room setup from a single trusted source.",
    },
    {
      icon: Award,
      title: t("yearsExperienceBadge") || "20+ Years Experience",
      description: t("yearsExperienceDesc") || "Family business serving generations. Trusted by 5000+ families across the region.",
    },
  ];

  return (
    <section className="section-padding bg-secondary text-secondary-foreground">
      <div className="container-custom mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block text-accent font-medium text-sm tracking-wider uppercase mb-2">
            Why Choose Us
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            Why Buy From Wanare?
          </h2>
          <p className="text-secondary-foreground/70 max-w-2xl mx-auto">
            Not just another furniture store. We're a family business committed to 
            quality, value, and lasting relationships.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="text-center group"
            >
              <div className="w-20 h-20 mx-auto bg-accent/20 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-accent transition-all duration-300 group-hover:rotate-3">
                <reason.icon className="w-10 h-10 text-accent group-hover:text-accent-foreground transition-colors" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-3">
                {reason.title}
              </h3>
              <p className="text-secondary-foreground/70 text-sm leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
