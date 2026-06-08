import { useState } from "react";
import Layout from "@/components/layout/Layout";
import { MessageCircle, MapPin, X } from "lucide-react";
import livingImage from "../../public/assets/Website Images/showcase/tvshowcase1.jpeg";
import bedroomImage from "../../public/assets/Website Images/bedroomset/bd1.png";
import kitchenImage from "../../public/assets/Website Images/12f3513a4465755cfeb1f5deafece480.png";
import officeImage from "../../public/assets/Website Images/office furniture/ot1.png";

const galleryItems = [
  { id: 1, title: "Modern Living Room Setup", room: "Living Room", image: livingImage, isCustomer: false },
  { id: 2, title: "Luxury Bedroom Design", room: "Bedroom", image: bedroomImage, isCustomer: false },
  { id: 3, title: "Contemporary Kitchen", room: "Kitchen", image: kitchenImage, isCustomer: false },
  { id: 4, title: "Professional Office Space", room: "Office", image: officeImage, isCustomer: false },
  { id: 5, title: "Customer Installation - Sharma Residence", room: "Living Room", image: livingImage, isCustomer: true },
  { id: 6, title: "Customer Installation - Patel Home", room: "Bedroom", image: bedroomImage, isCustomer: true },
];

const rooms = ["All", "Living Room", "Bedroom", "Kitchen", "Office"];

import { useLanguage } from "@/context/LanguageContext";

const Gallery = () => {
  const [selectedRoom, setSelectedRoom] = useState("All");
  const [selectedImage, setSelectedImage] = useState<typeof galleryItems[0] | null>(null);

  const filteredItems = galleryItems.filter(
    (item) => selectedRoom === "All" || item.room === selectedRoom
  );

  const { t } = useLanguage();

  return (
    <Layout>
      {/* Hero */}
      <section className="bg-secondary text-secondary-foreground py-16 md:py-24">
        <div className="container-custom mx-auto px-4 md:px-8">
          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">{t("ourGallery")}</h1>
          <p className="text-secondary-foreground/70 max-w-2xl">{t("browseGallery")}</p>
        </div>
      </section>

      {/* Gallery */}
      <section className="section-padding bg-background">
        <div className="container-custom mx-auto">
          {/* Room Filter */}
          <div className="flex flex-wrap gap-3 mb-10">
            {rooms.map((room) => (
              <button
                key={room}
                onClick={() => setSelectedRoom(room)}
                className={`px-5 py-2.5 rounded-lg font-medium transition-all ${
                  selectedRoom === room
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-foreground hover:bg-muted/80"
                }`}
              >
                {room}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedImage(item)}
                className="group cursor-pointer card-elevated overflow-hidden hover:-translate-y-2 transition-all duration-300"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  {item.isCustomer && (
                    <span className="absolute top-3 right-3 bg-accent text-accent-foreground text-xs font-medium px-2 py-1 rounded">
                      Customer Installation
                    </span>
                  )}
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="font-heading font-semibold text-primary-foreground">{item.title}</h3>
                    <p className="text-primary-foreground/70 text-sm">{item.room}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-12 flex flex-col md:flex-row items-center justify-center gap-4">
            <a
              href="https://wa.me/919607169071?text=Hi%2C%20I%20saw%20your%20gallery%20and%20would%20like%20to%20discuss%20a%20similar%20setup"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] text-white px-8 py-4 rounded-lg font-medium transition-all duration-300 hover:bg-[#20BD5A]"
            >
              <MessageCircle className="w-5 h-5" />
              {t("discussProject")}
            </a>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 btn-outline"
            >
              <MapPin className="w-5 h-5" />
              Visit Our Showroom
            </a>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-secondary/95 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 text-primary-foreground hover:text-accent transition-colors"
          >
            <X className="w-8 h-8" />
          </button>
          <div className="max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              className="w-full rounded-xl"
            />
            <div className="mt-4 text-center">
              <h3 className="font-heading font-semibold text-xl text-primary-foreground">
                {selectedImage.title}
              </h3>
              <p className="text-primary-foreground/70">{selectedImage.room}</p>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default Gallery;
