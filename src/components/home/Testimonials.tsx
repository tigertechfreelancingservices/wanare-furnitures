import { Star, Quote } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const Testimonials = () => {
  const { t } = useLanguage();

  const testimonials = [
    {
      name: "Rahul Sharma",
      location: "Andheri, Mumbai",
      image: null,
      rating: 5,
      text: t("testimonial1") || "Got my entire living room done from Wanare. The sofa quality is exceptional and the TV unit matches perfectly. Highly recommended!",
    },
    {
      name: "Priya Patel",
      location: "Thane West",
      image: null,
      rating: 5,
      text: t("testimonial2") || "Custom bedroom furniture for our new home. They understood exactly what we wanted. The wardrobe fits our space perfectly.",
    },
    {
      name: "Amit Deshmukh",
      location: "Pune",
      image: null,
      rating: 5,
      text: t("testimonial3") || "Furnished our entire office through Wanare. Professional service, quality products, and excellent after-sales support.",
    },
  ];

  return (
    <section className="section-padding bg-background">
      <div className="container-custom mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block text-accent font-medium text-sm tracking-wider uppercase mb-2">
            Customer Stories
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            Installed in Real Homes
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Don't just take our word for it. See what our customers have to say 
            about their experience with Wanare.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="card-elevated p-6 relative"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-accent/20" />
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-foreground mb-6 leading-relaxed">
                "{testimonial.text}"
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center">
                  <span className="font-heading font-bold text-accent text-lg">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <h4 className="font-medium text-foreground">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
