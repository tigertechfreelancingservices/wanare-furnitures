import { MessageCircle, Building2, Warehouse, Handshake } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const BusinessEnquiry = () => {
  const { t } = useLanguage();

  const enquiryOptions = [
    {
      icon: Building2,
      title: t("bulkOrders") || "Bulk Orders",
      description: t("bulkOrdersDesc") || "Perfect for large purchases. Get special pricing for quantity orders.",
      whatsappMessage: t("bulkOrdersMessage") || "Hi, I'm interested in placing a bulk order for furniture/electronics. Please share the pricing details.",
    },
    {
      icon: Warehouse,
      title: t("projectOrders") || "Project Orders",
      description: t("projectOrdersDesc") || "Complete solutions for hotels, offices, and residential projects.",
      whatsappMessage: t("projectOrdersMessage") || "Hi, I have a project requirement and would like to discuss furniture and electronics solutions for the same.",
    },
    {
      icon: Handshake,
      title: t("wholesalePartnership") || "Wholesale Partnership",
      description: t("wholesalePartnershipDesc") || "Become our dealer or wholesale partner. Exclusive rates available.",
      whatsappMessage: t("wholesalePartnershipMessage") || "Hi, I'm interested in becoming a wholesale partner/dealer. Please share the partnership details.",
    },
  ];

  return (
    <section className="section-padding bg-warm-cream">
      <div className="container-custom mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block text-accent font-medium text-sm tracking-wider uppercase mb-2">
            Business Solutions
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            Business Enquiry
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Whether you need bulk orders, project solutions, or want to become our partner, 
            we're here to help you succeed.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {enquiryOptions.map((option, index) => (
            <div
              key={index}
              className="card-elevated p-8 text-center group hover:-translate-y-2 transition-all duration-300"
            >
              <div className="w-16 h-16 mx-auto bg-accent/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent transition-all duration-300">
                <option.icon className="w-8 h-8 text-accent group-hover:text-accent-foreground transition-colors" />
              </div>
              <h3 className="font-heading font-semibold text-xl text-foreground mb-3">
                {option.title}
              </h3>
              <p className="text-muted-foreground text-sm mb-6">
                {option.description}
              </p>
              <a
                href={`https://wa.me/919607169071?text=${encodeURIComponent(option.whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 hover:bg-[#20BD5A] w-full"
              >
                <MessageCircle className="w-5 h-5" />
                Enquire on WhatsApp
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BusinessEnquiry;
