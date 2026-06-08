import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { MessageCircle, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import productImages from "@/data/productsImages.json";

type GalleryItem = {
  folder: string;
  fileName: string;
  title: string;
  price: string;
  imageUrl: string;
};

type GalleryGroup = {
  folder: string;
  items: GalleryItem[];
};

type ProductImages = Record<string, string[]>;

const PRICE_BY_FOLDER: Record<string, string> = {
  bedroomset: "₹42,000",
  palang: "₹42,000",
  sofa: "₹48,000",
  almari: "₹35,000",
  dressing: "₹35,000",
  showcase: "₹18,000",
  "office furniture": "₹22,000",
  studytable: "₹16,000",
  mandir: "Contact for price",
  dice: "Contact for price",
  "airport furniture": "Contact for price",
};

const PRODUCT_IMAGE_GROUPS = productImages as ProductImages;
const CATEGORY_FOLDERS = Object.keys(PRODUCT_IMAGE_GROUPS).filter((folder) => folder !== "root");

const WHATSAPP_NUMBER = "919607169071";
const ALL_CATEGORY_TABS = ["all", ...CATEGORY_FOLDERS, "root"];

const humanize = (value: string) =>
  value
    .replace(/\.[^.]+$/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (letter) => letter.toUpperCase());

const getFileName = (path: string) => path.split("/").pop() || path;

const buildPublicImagePath = (folder: string, filePath: string) =>
  folder === "root" ? `/assets/Website Images/${filePath}` : `/assets/Website Images/${folder}/${filePath}`;

const Products = () => {
  const [groups] = useState<GalleryGroup[]>(() =>
    Object.entries(PRODUCT_IMAGE_GROUPS).map(([folder, files]) => ({
      folder,
      items: files.map((filePath, index) => {
        const fileName = getFileName(filePath);
        const title = humanize(fileName);

        return {
          folder,
          fileName,
          title: /^\d+$/.test(title) ? `${folder === "root" ? "Image" : humanize(folder)} ${index + 1}` : title,
          price: PRICE_BY_FOLDER[folder.toLowerCase()] || "Price on request",
          imageUrl: buildPublicImagePath(folder, filePath),
        } as GalleryItem;
      }),
    }))
  );
  const [selectedCategory, setSelectedCategory] = useState("all");

  const totalImages = useMemo(
    () => groups.reduce((count, group) => count + group.items.length, 0),
    [groups]
  );

  const visibleGroups = useMemo(
    () => (selectedCategory === "all" ? groups : groups.filter((group) => group.folder === selectedCategory)),
    [groups, selectedCategory]
  );

  const visibleImages = useMemo(
    () => visibleGroups.reduce((count, group) => count + group.items.length, 0),
    [visibleGroups]
  );

  const { t, lang } = useLanguage();

  return (
    <Layout>
      <section className="bg-secondary text-secondary-foreground py-16 md:py-24">
        <div className="container-custom mx-auto px-4 md:px-8">
          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">{t("ourProducts")}</h1>
          <p className="text-secondary-foreground/70 max-w-2xl">{t("browseText")}</p>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-custom mx-auto px-4 md:px-8">
          <div className="mb-10">
            <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full">
              <TabsList className="h-auto w-full flex flex-wrap justify-start gap-2 bg-transparent p-0">
                {ALL_CATEGORY_TABS.map((tab) => (
                  <TabsTrigger
                    key={tab}
                    value={tab}
                    className="rounded-full border border-border px-4 py-2 text-sm font-medium capitalize data-[state=active]:bg-accent data-[state=active]:text-accent-foreground"
                  >
                    {tab === "all" ? "All" : tab === "root" ? "Ungrouped" : humanize(tab)}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>

          <div className="flex items-center justify-between gap-4 mb-8 flex-wrap">
            <div>
              <h2 className="font-heading text-2xl font-semibold">{t("catalog")}</h2>
              <p className="text-muted-foreground text-sm">
                {selectedCategory === "all" ? totalImages : visibleImages} {t("all")} images
              </p>
            </div>
            <Link to="/contact" className="inline-flex items-center gap-2 btn-accent">
              Contact Us <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="space-y-12">
            {visibleGroups.map((group) => (
              <div key={group.folder}>
                <div className="mb-4 flex items-end justify-between gap-4 flex-wrap">
                  <h3 className="font-heading text-xl font-semibold capitalize">
                    {group.folder === "root" ? "Ungrouped" : humanize(group.folder)}
                  </h3>
                  <span className="text-sm text-muted-foreground">{group.items.length} items</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {group.items.map((item) => (
                    <div key={`${group.folder}-${item.fileName}`} className="card-elevated overflow-hidden">
                      <div className="relative h-56 bg-muted overflow-hidden rounded-t-2xl">
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          loading="lazy"
                          className="absolute inset-0 w-full h-full object-cover"
                          onError={(e) => {
                            e.currentTarget.style.opacity = "0";
                          }}
                        />

                        <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/50 to-transparent text-white">
                          <div className="flex items-center justify-between">
                            <div className="text-sm font-medium truncate">{item.title}</div>
                            <div className="text-sm font-semibold ml-2 whitespace-nowrap">{item.price}</div>
                          </div>
                          <div className="text-xs text-white/80 mt-1">
                            {group.folder === "root" ? "Ungrouped" : humanize(group.folder)}
                          </div>
                        </div>
                      </div>

                      <div className="p-3">
                        <a
                          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                            lang === "mr"
                              ? `नमस्कार, मला "${item.title}" ("${humanize(group.folder)}") वर्गातील उत्पादनाबद्दल चौकशी करायची आहे. कृपया या उत्पादनाचे तपशील (विशेषतः स्पेसिफिकेशन्स, उपलब्धता आणि इतर माहिती) शेअर करा. सूचीबद्ध किंमत ${item.price} आहे. धन्यवाद.`
                              : `Hello, I would like to inquire about "${item.title}" from the "${humanize(group.folder)}" category. Please share more details regarding this product, including specifications, availability, and any additional information. The listed price is ${item.price}. Thank you.`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 w-full bg-[#25D366] text-white py-2 rounded-md font-medium text-sm hover:bg-[#20BD5A] transition-colors"
                        >
                          <MessageCircle className="w-4 h-4" />
                          {t("whatsapp")}
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Products;
