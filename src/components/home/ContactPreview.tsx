import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const ContactPreview = () => {
  const { t } = useLanguage();

  return (
    <section className="section-padding bg-background">
      <div className="container-custom mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Map Placeholder */}
          <div className="bg-muted rounded-2xl h-80 lg:h-full min-h-[320px] flex items-center justify-center relative overflow-hidden">
            <div className="text-center">
              <MapPin className="w-12 h-12 text-accent mx-auto mb-4" />
              <p className="text-muted-foreground font-medium">{t("mapLocationLabel")}</p>
              <p className="text-sm text-muted-foreground/70 mt-2">{t("addressShort")}</p>
            </div>
            <div className="absolute inset-0 border-4 border-dashed border-muted-foreground/20 rounded-2xl pointer-events-none" />
          </div>

          {/* Contact Info */}
          <div>
            <span className="inline-block text-accent font-medium text-sm tracking-wider uppercase mb-2">{t("visitUsBadge")}</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">{t("comeToShowroom")}</h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">{t("contactPreviewPara")}</p>

            <div className="space-y-5 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h4 className="font-medium text-foreground mb-1">{t("addressLabel")}</h4>
                  <p className="text-muted-foreground text-sm">{t("addressShort")}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h4 className="font-medium text-foreground mb-1">{t("phoneLabel")}</h4>
                  <a href="tel:+919607169071" className="text-muted-foreground text-sm hover:text-accent transition-colors">+91 96071 69071</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h4 className="font-medium text-foreground mb-1">{t("workingHoursLabel")}</h4>
                  <p className="text-muted-foreground text-sm">{t("workingHoursLabel")}: Mon - Sat: 10:00 AM - 8:00 PM<br />Sunday: 11:00 AM - 6:00 PM</p>
                </div>
              </div>
            </div>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 btn-accent"
            >
              {t("getDirections")} <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactPreview;
