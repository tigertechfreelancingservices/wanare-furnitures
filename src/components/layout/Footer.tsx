import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import logo from "@/assets/Logo.jpeg";

const SHOWROOM_MAP_URL =
  "https://www.google.com/maps/place/Wanare+Furniture+Laxminagar,+Laxminagar,+Dhanakeshwar,+Maharashtra/@18.519545,73.8557952,2493m/data=!3m1!1e3!4m5!3m4!1s0x3bd1754685648779:0x5f1c5fcc6db3530c!8m2!3d19.8930712!4d77.5710417?entry=ttu&g_ep=EgoyMDI2MDUyNy4wIKXMDSoASAFQAw%3D%3D";

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container-custom mx-auto section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-secondary-foreground/5 rounded-lg overflow-hidden flex items-center justify-center">
                <img src={logo} alt="Wanare Furnitures logo" className="w-full h-full object-contain p-1" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-lg">{t("footerCompany")}</h3>
                <p className="text-sm text-secondary-foreground/70">Furniture & Electronics</p>
              </div>
            </div>
            <p className="text-secondary-foreground/80 text-sm leading-relaxed mb-6">
              Your trusted partner for premium furniture and electronics since 2004. 
              Creating complete home and office solutions with quality craftsmanship.
            </p>
            <div className="flex gap-4">
              <a href="https://www.facebook.com/profile.php?id=61565378697749" className="w-10 h-10 bg-secondary-foreground/10 rounded-lg flex items-center justify-center hover:bg-accent transition-colors">
                <span className="sr-only">Facebook</span>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
              </a>
              <a href="https://www.instagram.com/wanarefurniture/" className="w-10 h-10 bg-secondary-foreground/10 rounded-lg flex items-center justify-center hover:bg-accent transition-colors">
                <span className="sr-only">Instagram</span>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              </a>
              <a href="https://www.youtube.com/@WANAREFURNITURE1" className="w-10 h-10 bg-secondary-foreground/10 rounded-lg flex items-center justify-center hover:bg-accent transition-colors">
                <span className="sr-only">YouTube</span>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link to="/" className="text-secondary-foreground/80 hover:text-accent transition-colors text-sm">Home</Link></li>
              <li><Link to="/products" className="text-secondary-foreground/80 hover:text-accent transition-colors text-sm">Products</Link></li>
              <li><Link to="/gallery" className="text-secondary-foreground/80 hover:text-accent transition-colors text-sm">Gallery</Link></li>
              <li><Link to="/about" className="text-secondary-foreground/80 hover:text-accent transition-colors text-sm">About Us</Link></li>
              <li><Link to="/blog" className="text-secondary-foreground/80 hover:text-accent transition-colors text-sm">Blog</Link></li>
              <li><Link to="/contact" className="text-secondary-foreground/80 hover:text-accent transition-colors text-sm">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-6">{t("footerServicesTitle")}</h4>
            <ul className="space-y-3">
              <li><span className="text-secondary-foreground/80 text-sm">Custom Furniture Manufacturing</span></li>
              <li><span className="text-secondary-foreground/80 text-sm">Furniture Trading</span></li>
              <li><span className="text-secondary-foreground/80 text-sm">Electronics Trading</span></li>
              <li><span className="text-secondary-foreground/80 text-sm">Complete Room Solutions</span></li>
              <li><span className="text-secondary-foreground/80 text-sm">Bulk & Project Orders</span></li>
              <li><span className="text-secondary-foreground/80 text-sm">Wholesale Partnership</span></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-6">{t("contactUsTitle")}</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <a
                  href={SHOWROOM_MAP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-secondary-foreground/80 text-sm hover:text-accent transition-colors"
                >
                  {t("addressShort")}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent flex-shrink-0" />
                <a href="tel:+919607169071" className="text-secondary-foreground/80 hover:text-accent transition-colors text-sm">
                  +91 96071 69071
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent flex-shrink-0" />
                <a href="mailto:info@wanare.com" className="text-secondary-foreground/80 hover:text-accent transition-colors text-sm">
                  info@wanare.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <span className="text-secondary-foreground/80 text-sm">
                  Mon - Sat: 10:00 AM - 8:00 PM<br />
                  Sunday: 11:00 AM - 6:00 PM
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
          <div className="mt-12 pt-8 border-t border-secondary-foreground/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-secondary-foreground/60 text-sm">
            © 2024 {t("footerCompany")} Furniture & Electronics. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="#" className="text-secondary-foreground/60 hover:text-accent transition-colors text-sm">{t("privacyPolicy")}</Link>
            <Link to="#" className="text-secondary-foreground/60 hover:text-accent transition-colors text-sm">{t("termsOfService")}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
