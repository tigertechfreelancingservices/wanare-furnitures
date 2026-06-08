import { Link } from "react-router-dom";
import { ArrowRight, Tv, Sofa, Bed, ChefHat } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import livingImage from "../../../public/assets/Website Images/showcase/tvshowcase1.jpeg";
import bedroomImage from "../../../public/assets/Website Images/bedroomset/bd1.png";
import kitchenImage from "../../../public/assets/Website Images/12f3513a4465755cfeb1f5deafece480.png";
import officeImage from "../../../public/assets/Website Images/office furniture/ot1.png";

const RoomSolutions = () => {
  const { t } = useLanguage();

  const rooms = [
    {
      id: 1,
      name: t("roomLivingName") || "Living Room",
      description: t("roomLivingDesc") || "Sofas, TV units, entertainment systems & smart electronics",
      image: livingImage,
      icon: Sofa,
      link: "/products?room=living",
    },
    {
      id: 2,
      name: t("roomBedroomName") || "Bedroom",
      description: t("roomBedroomDesc") || "Premium beds, wardrobes, AC & lighting solutions",
      image: bedroomImage,
      icon: Bed,
      link: "/products?room=bedroom",
    },
    {
      id: 3,
      name: t("roomKitchenName") || "Kitchen",
      description: t("roomKitchenDesc") || "Modular kitchens with integrated appliances",
      image: kitchenImage,
      icon: ChefHat,
      link: "/products?room=kitchen",
    },
    {
      id: 4,
      name: t("roomOfficeName") || "Office",
      description: t("roomOfficeDesc") || "Ergonomic furniture & complete tech setup",
      image: officeImage,
      icon: Tv,
      link: "/products?room=office",
    },
  ];

  return (
    <section className="section-padding bg-warm-cream">
      <div className="container-custom mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block text-accent font-medium text-sm tracking-wider uppercase mb-2">
            {t("completeSolutions")}
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            {t("transformEveryRoom")}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">{t("roomSolutionsSubtitle") || ""}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {rooms.map((room) => (
            <Link
              key={room.id}
              to={room.link}
              className="group card-elevated overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-elevated"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <room.icon className="w-8 h-8 text-accent mb-2" />
                  <h3 className="font-heading font-semibold text-xl text-primary-foreground">
                    {room.name}
                  </h3>
                </div>
              </div>
              <div className="p-5">
                <p className="text-muted-foreground text-sm mb-4">{room.description}</p>
                <span className="inline-flex items-center gap-2 text-accent font-medium text-sm group-hover:gap-3 transition-all">
                  Explore Solutions <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RoomSolutions;
