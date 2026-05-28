import React, { createContext, useContext, useMemo, useState, ReactNode } from "react";

type Lang = "en" | "mr";

type Translations = Record<string, { en: string; mr: string }>;

const translations: Translations = {
  // Generic
  all: { en: "All", mr: "सर्व" },
  root: { en: "Root", mr: "रुट" },
  whatsapp: { en: "WhatsApp", mr: "व्हॉट्सअॅप" },

  // Header / Nav
  navHome: { en: "Home", mr: "होम" },
  navProducts: { en: "Products", mr: "प्रॉडक्ट्स" },
  navGallery: { en: "Gallery", mr: "गॅलरी" },
  navAbout: { en: "About Us", mr: "आमच्याबद्दल" },
  navBlog: { en: "Blog", mr: "ब्लॉग" },
  navContact: { en: "Contact", mr: "संपर्क" },
  getBestPrice: { en: "Get Best Price", mr: "सर्वोत्तम किंमत मिळवा" },

  // Products
  ourProducts: { en: "Our Products", mr: "आमचे प्रॉडक्ट्स" },
  browseText: { en: "Browse products directly from our Supabase bucket. Each folder is treated as a category.", mr: "आमच्या Supabase बकेटमधून उत्पादने ब्राउझ करा. प्रत्येक फोल्डर एक वर्ग म्हणून विचारला जातो." },
  catalog: { en: "Catalog", mr: "कॅटॅलॉग" },
  loadingImages: { en: "Loading images...", mr: "इमेजेस लोड होत आहेत..." },
  noImagesFound: { en: "No images found !!", mr: "फोल्डर रिकामे आहेत." },

  // Gallery
  ourGallery: { en: "Our Gallery", mr: "आमची गॅलरी" },
  browseGallery: { en: "Browse our collection of beautifully designed spaces and real customer installations.", mr: "आमच्या सुंदर डिझाईन्स आणि ग्राहकांनी तयार केलेल्या आकर्षक जागांची एक झलक पहा." },
  discussProject: { en: "Discuss Your Project on WhatsApp", mr: "आपला प्रोजेक्ट व्हॉट्सअॅपवर चर्चा करा" },
  visitShowroom: { en: "Visit Our Showroom", mr: "आमच्या शोरूमला भेट द्या" },

  // Contact
  contactUsTitle: { en: "Contact Us", mr: "आमच्याशी संपर्क साधा" },
  contactHero: { en: "Visit our showroom, give us a call, or send us a message. We're here to help you find the perfect solutions.", mr: "आमच्या शोरूमला भेट द्या, आम्हाला कॉल करा किंवा संदेश पाठवा. योग्य उपाय शोधण्यात आम्ही आपल्याला मदत करू." },
  sendMessage: { en: "Send us a Message", mr: "संदेश पाठवा" },
  preferWhatsApp: { en: "Prefer WhatsApp?", mr: "व्हॉट्सअॅप प्राधान्य आहे का?" },
  instantResponse: { en: "Get an instant response by messaging us on WhatsApp.", mr: "व्हॉट्सअॅपवर संदेश पाठवून त्वरित प्रतिसाद मिळवा." },
  visitShowroomHeading: { en: "Visit Our Showroom", mr: "आमच्या शोरूमला भेट द्या" },
  googleMapLocation: { en: "Google Map Location", mr: "गुगल मॅप लोकेशन" },

  // About
  aboutTitle: { en: "About Wanare Furniture", mr: "वानरे फर्निचरविषयी" },
  aboutSubtitle: { en: "A family business built on trust, quality, and relationships spanning over two decades.", mr: "विश्वास, गुणवत्ता आणि नात्यांवर आधारित घरगुती व्यवसाय दोन दशकांहून अधिक काळ चालू आहे." },

  // Blog
  ourBlog: { en: "Our Blog", mr: "आमचा ब्लॉग" },
  blogSubtitle: { en: "Expert advice, buying guides, and tips to help you make informed decisions for your home.", mr: "तज्ञांचे सल्ले, खरेदी मार्गदर्शक आणि टिपा जे आपल्याला घरासाठी योग्य निर्णय घेण्यास मदत करतात." },

  // Cart
  yourCart: { en: "Your Cart", mr: "आपला कार्ट" },
  cartEmptyTitle: { en: "Your cart is empty", mr: "आपला कार्ट रिकामा आहे" },
  browseProducts: { en: "Browse Products", mr: "प्रॉडक्ट्स ब्राउझ करा" },
  enquirySummary: { en: "Enquiry Summary", mr: "चौकशी सारांश" },
  sendEnquiry: { en: "Send Enquiry on WhatsApp", mr: "व्हॉट्सअॅपवर चौकशी पाठवा" },

  // NotFound
  notFoundTitle: { en: "Oops! Page not found", mr: "अरे! पृष्ठ आढळले नाही" },
  returnHome: { en: "Return to Home", mr: "मुख्यपृष्ठावर परत जा" },

  // Footer
  footerCompany: { en: "Wanare", mr: "वानरे" },
  footerServicesTitle: { en: "Our Services", mr: "आमच्या सेवा" },
  privacyPolicy: { en: "Privacy Policy", mr: "गोपनीयता धोरण" },
  termsOfService: { en: "Terms of Service", mr: "सेवा अटी" },

  // Home - Hero
  heroBadge: { en: "Since 2004 — Your Trusted Partner", mr: "2004 पासून - आपला विश्वासू भागीदार" },
  heroHeading: { en: "Complete Home & Office Solutions", mr: "घर आणि ऑफिससाठी सर्व गरजांची एकाच ठिकाणी उत्तम सोय" },
  heroSub: { en: "Premium furniture manufacturing and electronics trading under one roof. Transform your spaces with quality craftsmanship and trusted brands.", mr: "एकाच छताखाली प्रीमियम फर्निचर उत्पादन आणि इलेक्ट्रॉनिक्स ट्रेडिंग. दर्जेदार हस्तकलेने आणि विश्वासार्ह ब्रँडसह आपल्या जागा रूपांतरित करा." },
  visitShowroom: { en: "Visit Our Showroom", mr: "आमच्या शोरूमला भेट द्या" },
  getBestPriceWhatsApp: { en: "Get Best Price on WhatsApp", mr: "व्हॉट्सअॅपवर सर्वोत्तम किंमत मिळवा" },
  yearsExperience: { en: "Years Experience", mr: "वर्षे अनुभव" },
  happyFamilies: { en: "Happy Customers", mr: "आनंदी ग्राहक" },
  qualityAssured: { en: "Quality Assured", mr: "गुणवत्तेची पूर्ण खात्री" },

  // Home - FeaturedProducts
  topPicks: { en: "Top Picks", mr: "टॉप पिक्स" },
  featuredProducts: { en: "Featured Products", mr: "वैशिष्ट्यीकृत प्रॉडक्ट्स" },
  viewAllProducts: { en: "View All Products", mr: "सर्व प्रॉडक्ट्स पाहा" },
  productImageLabel: { en: "Product Image", mr: "प्रॉडक्ट इमेज" },
  whatsapp: { en: "WhatsApp", mr: "व्हॉट्सअॅप" },
  addedToCart: { en: "Added to cart", mr: "कार्टमध्ये जोडले" },

  // Home - RoomSolutions
  completeSolutions: { en: "Complete Solutions", mr: "पूर्ण उपाय" },
  transformEveryRoom: { en: "Transform Every Room", mr: "प्रत्येक खोलीला द्या नवा आणि सुंदर लूक" },
  exploreSolutions: { en: "Explore Solutions", mr: "उपाय शोधा" },
  roomSolutionsSubtitle: { en: "We combine premium furniture with cutting-edge electronics to create complete room solutions tailored to your lifestyle.", mr: "उत्तम दर्जाचे फर्निचर आणि आधुनिक इलेक्ट्रॉनिक्स यांचा सुंदर मेळ घालून आम्ही तुमच्या जीवनशैलीला साजेशी परिपूर्ण जागा तयार करतो." },
  roomLivingName: { en: "Living Room", mr: "लिव्हिंग रूम" },
  roomLivingDesc: { en: "Sofas, TV units, entertainment systems & smart electronics", mr: "सोफे, टीव्ही युनिट्स, एंटरटेनमेंट सिस्टम्स आणि स्मार्ट इलेक्ट्रॉनिक्स" },
  roomBedroomName: { en: "Bedroom", mr: "बेडरूम" },
  roomBedroomDesc: { en: "Premium beds, wardrobes, AC & lighting solutions", mr: "प्रीमियम बेड, वॉर्डरोब, एसी आणि प्रकाश व्यवस्था" },
  roomKitchenName: { en: "Kitchen", mr: "स्वयंपाकघर" },
  roomKitchenDesc: { en: "Modular kitchens with integrated appliances", mr: "एकत्रित उपकरणांसह मॉड्यूलर किचन्स" },
  roomOfficeName: { en: "Office", mr: "कार्यालय" },
  roomOfficeDesc: { en: "Ergonomic furniture & complete tech setup", mr: "एर्गोनॉमिक फर्निचर आणि पूर्ण तंत्रज्ञान सेटअप" },

  // Home - SeasonalBanner
  newYearOfferBadge: { en: "New Year Special Offer", mr: "नवीन वर्ष विशेष ऑफर" },
  upTo40Off: { en: "Up to 40% Off on Complete Room Sets", mr: "पूर्ण खोल्याच्या सेटवर 40% पर्यंत सूट" },
  viewOffers: { en: "View Offers", mr: "ऑफर्स पहा" },
  getComboPrice: { en: "Get Combo Price", mr: "कॉम्बो किंमत मिळवा" },
  seasonalBannerSub: { en: "Furnish your entire room with matching furniture and electronics. Special combo pricing available for a limited time only.", mr: "आपल्या संपूर्ण खोलीला जुळणारे फर्निचर आणि इलेक्ट्रॉनिक्ससह सुसज्ज करा. मर्यादित काळासाठी विशेष कॉम्बो किंमत उपलब्ध आहे." },

  // Home - ServicesSection
  whatWeOffer: { en: "What We Offer", mr: "आम्ही काय ऑफर करतो" },
  ourServicesHeading: { en: "Our Services", mr: "आमच्या सेवा" },
  servicesSubtitle: { en: "Three pillars of excellence that make Wanare Furniture your one-stop destination for all home and office needs.", mr: "घर आणि ऑफिसच्या प्रत्येक गरजेसाठी वानरे फर्निचर ला खास बनवणारे उत्कृष्टतेचे तीन मजबूत आधारस्तंभ." },
  furnitureManufacturing: { en: "Furniture Manufacturing", mr: "उत्तम दर्जाचे फर्निचर निर्मिती" },
  furnitureManufacturingDesc: { en: "Custom-made furniture crafted in our own factory with premium materials and expert craftsmanship. From concept to delivery.", mr: "प्रीमियम सामग्री आणि तज्ञ हातमागीच्या वापराने आपल्या स्वत:च्या कारखान्यात बनवलेले सानुकूल फर्निचर. संकल्पनेपासून वितरणापर्यंत." },
  customDesigns: { en: "Custom Designs", mr: "सानुकूल डिझाइन्स" },
  qualityMaterials: { en: "Quality Materials", mr: "गुणवत्ता साहित्य" },
  expertCraftsmanship: { en: "Expert Craftsmanship", mr: "तज्ञ हस्तकला" },
  furnitureTrading: { en: "Furniture Trading", mr: "फर्निचर ट्रेडिंग" },
  furnitureTradingDesc: { en: "Curated collection of premium furniture from trusted brands. Wide selection for every budget and style preference.", mr: "विश्वासार्ह ब्रँडच्या प्रीमियम फर्निचरची क्यूरेट केलेली संग्रह. प्रत्येक बजेट आणि शैलीसाठी विस्तृत निवड." },
  trustedBrands: { en: "Trusted Brands", mr: "विश्वासार्ह ब्रँड" },
  wideSelection: { en: "Wide Selection", mr: "विस्तृत निवड" },
  bestPrices: { en: "Best Prices", mr: "सर्वोत्तम किंमती" },
  electronicsTrading: { en: "Electronics Trading", mr: "इलेक्ट्रॉनिक्स ट्रेडिंग" },
  electronicsTradingDesc: { en: "Latest electronics and appliances from top brands. Complete home entertainment and smart solutions.", mr: "टॉप ब्रँडपासून नवीनतम इलेक्ट्रॉनिक्स आणि उपकरणे. पूर्ण घरमनोरंजन आणि स्मार्ट सोल्यूशन्स." },
  latestTechnology: { en: "Latest Technology", mr: "नवीनतम तंत्रज्ञान" },
  topBrands: { en: "Top Brands", mr: "टॉप ब्रँड" },
  warrantySupport: { en: "Warranty Support", mr: "वॉरंटी समर्थन" },
  customDesigns: { en: "Custom Designs", mr: "सानुकूल डिझाइन्स" },
  qualityMaterials: { en: "Quality Materials", mr: "गुणवत्ता साहित्य" },
  expertCraftsmanship: { en: "Expert Craftsmanship", mr: "तज्ञ हस्तकला" },
  trustedBrands: { en: "Trusted Brands", mr: "विश्वासार्ह ब्रँड" },
  wideSelection: { en: "Wide Selection", mr: "विस्तृत निवड" },
  bestPrices: { en: "Best Prices", mr: "सर्वोत्तम किंमती" },
  latestTechnology: { en: "Latest Technology", mr: "नवीनतम तंत्रज्ञान" },
  topBrands: { en: "Top Brands", mr: "टॉप ब्रँड" },
  warrantySupport: { en: "Warranty Support", mr: "वॉरंटी समर्थन" },

  // Home - WhyChooseUs
  whyChooseUsBadge: { en: "Why Choose Us", mr: "आम्हाला का निवडा" },
  whyBuyHeading: { en: "Why Buy From Wanare?", mr: "वानारे कडून का खरेदी करावी?" },
  whySubtitle: { en: "Not just another furniture store. We're a family business committed to quality, value, and lasting relationships.", mr: "फक्त आणखी एक फर्निचर दुकान नाही. आम्ही गुणवत्ता, मूल्य आणि टिकणाऱ्या नात्यांना वचनबद्ध असलेला कौटुंबिक व्यवसाय आहोत." },
  ownManufacturing: { en: "Own Manufacturing", mr: "स्वतःचे उत्पादन" },
  customFurniture: { en: "Custom Furniture", mr: "सानुकूल फर्निचर" },
  oneStopSolution: { en: "One-Stop Solution", mr: "वन-स्टॉप सोल्यूशन" },
  ownManufacturingDesc: { en: "Direct from our factory means better prices and customization options you won't find elsewhere.", mr: "आमच्या कारखान्यातून थेट असल्याने चांगल्या किमती आणि सानुकूलन पर्याय मिळतात जे इतरत्र मिळणार नाहीत." },
  customFurnitureDesc: { en: "Design furniture that fits your space perfectly. Custom sizes, colors, and finishes available.", mr: "तुमच्या जागेस परिपूर्णपणे बसणारे फर्निचर डिझाइन करा. सानुकूल आकार, रंग आणि फिनिश उपलब्ध." },
  oneStopSolutionDesc: { en: "Furniture and electronics together. Complete room setup from a single trusted source.", mr: "फर्निचर आणि इलेक्ट्रॉनिक्स एकत्र. एका विश्वासार्ह स्रोताकडून पूर्ण खोली सेटअप." },
  yearsExperienceBadge: { en: "20+ Years Experience", mr: "20+ वर्षांचा अनुभव" },
  yearsExperienceDesc: { en: "Family business serving generations. Trusted by 5000+ families across the region.", mr: "पीढ्यांपासून सेवा देणारा कौटुंबिक व्यवसाय. प्रदेशभरातील 5000+ कुटुंबांचा विश्वास." },

  // Home - Testimonials
  customerStories: { en: "Customer Stories", mr: "ग्राहक कथा" },
  installedInRealHomes: { en: "Installed in Real Homes", mr: "खऱ्या घरात स्थापित" },
  seeCustomerReviews: { en: "Don't just take our word for it. See what our customers have to say about their experience with Wanare.", mr: "फक्त आमच्यावर विश्वास करू नका. आमचे ग्राहक Wanare सह त्यांच्या अनुभवाबद्दल काय सांगतात ते पहा." },

  testimonial1: { en: "Got my entire living room done from Wanare. The sofa quality is exceptional and the TV unit matches perfectly. Highly recommended!", mr: "माझे संपूर्ण लिव्हिंग रूम Wanare कडून बनवले. सोफ्याची गुणवत्ता अकृत्रिम आहे आणि टीव्ही युनिट परिपूर्णपणे जुळते. अत्यंत शिफारस!" },
  testimonial2: { en: "Custom bedroom furniture for our new home. They understood exactly what we wanted. The wardrobe fits our space perfectly.", mr: "आमच्या नवीन घरासाठी सानुकूल बेडरूम फर्निचर. त्यांनी नेमके काय हवे आहे ते समजलं. वॉर्डरोब आमच्या जागेमध्ये परिपूर्ण बसतो." },
  testimonial3: { en: "Furnished our entire office through Wanare. Professional service, quality products, and excellent after-sales support.", mr: "Wanare मधून आमच्या संपूर्ण ऑफिसचे फर्निशिंग केले. व्यावसायिक सेवा, दर्जेदार उत्पादने आणि उत्कृष्ट विक्रीनंतर समर्थन." },
  mapLocationLabel: { en: "Google Map Location", mr: "गुगल नकाशा स्थान" },
  visitUsBadge: { en: "Visit Us", mr: "आम्हाला भेट द्या" },
  comeToShowroom: { en: "Come to Our Showroom", mr: "आमच्या शोरूमला या" },
  contactPreviewPara: { en: "Experience our products in person. Our expert team is ready to help you find the perfect solutions for your home or office.", mr: "व्यक्तिगतरीत्या आमची उत्पादने अनुभव करा. आमची तज्ञ टीम आपल्याला आपल्या घर किंवा कार्यालयासाठी योग्य उपाय शोधण्यात मदत करण्यास तयार आहे." },
  addressShort: { en: "123 Furniture Market, Main Road, Mumbai, Maharashtra 400001", mr: "123 फर्निचर मार्केट, मेन रोड, मुंबई, महाराष्ट्र 400001" },
  addressLabel: { en: "Address", mr: "पत्ता" },
  phoneLabel: { en: "Phone", mr: "फोन" },
  workingHoursLabel: { en: "Working Hours", mr: "कार्य वेळ" },
  getDirections: { en: "Get Directions", mr: "मार्गदर्शक मिळवा" },

  // Home - BusinessEnquiry
  businessSolutionsBadge: { en: "Business Solutions", mr: "व्यवसाय निराकरणे" },
  businessEnquiryHeading: { en: "Business Enquiry", mr: "व्यवसाय चौकशी" },
  businessEnquirySubtitle: { en: "Whether you need bulk orders, project solutions, or want to become our partner, we're here to help you succeed.", mr: "आपल्याला मोठ्या ऑर्डर, प्रकल्प निराकरणे आवश्यक असो किंवा आमचा भागीदार व्हायचे असेल तर, आम्ही आपल्याला यशस्वी होण्यास मदत करण्यासाठी येथे आहोत." },
  enquireOnWhatsApp: { en: "Enquire on WhatsApp", mr: "व्हॉट्सअॅपवर चौकशी करा" },
  bulkOrders: { en: "Bulk Orders", mr: "मोठे ऑर्डर" },
  bulkOrdersDesc: { en: "Perfect for large purchases. Get special pricing for quantity orders.", mr: "मोठ्या खरेदीसाठी परिपूर्ण. प्रमाण ऑर्डरसाठी विशेष किंमत मिळवा." },
  bulkOrdersMessage: { en: "Hi, I'm interested in placing a bulk order for furniture/electronics. Please share the pricing details.", mr: "नमस्कार, मला फर्निचर/इलेक्ट्रॉनिक्ससाठी मोठा ऑर्डर देण्यात स्वारस्य आहे. कृपया किमतीची माहिती शेअर करा." },
  projectOrders: { en: "Project Orders", mr: "प्रकल्प ऑर्डर" },
  projectOrdersDesc: { en: "Complete solutions for hotels, offices, and residential projects.", mr: "हॉटेल्स, कार्यालये, आणि निवासी प्रकल्पांसाठी पूर्ण सोल्यूशन्स." },
  projectOrdersMessage: { en: "Hi, I have a project requirement and would like to discuss furniture and electronics solutions for the same.", mr: "नमस्कार, माझ्याकडे एक प्रकल्प आवश्यकता आहे आणि त्यासाठी फर्निचर व इलेक्ट्रॉनिक्स सोल्यूशन्सबद्दल चर्चा करू इच्छितो." },
  wholesalePartnership: { en: "Wholesale Partnership", mr: "घाऊक भागीदारी" },
  wholesalePartnershipDesc: { en: "Become our dealer or wholesale partner. Exclusive rates available.", mr: "आमचा डीलर किंवा घाऊक भागीदार व्हा. विशेष दर उपलब्ध आहेत." },
  wholesalePartnershipMessage: { en: "Hi, I'm interested in becoming a wholesale partner/dealer. Please share the partnership details.", mr: "नमस्कार, मला घाऊक भागीदार/डीलर बनण्यात स्वारस्य आहे. कृपया भागीदारीचे तपशील शेअर करा." },
};

type LanguageContextType = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Lang>((localStorage.getItem("lang") as Lang) || "en");

  const setLangAndStore = (l: Lang) => {
    setLang(l);
    try {
      localStorage.setItem("lang", l);
    } catch {}
  };

  const t = (key: string) => {
    const entry = translations[key];
    if (!entry) return key;
    return entry[lang] ?? entry.en;
  };

  const value = useMemo(() => ({ lang, setLang: setLangAndStore, t }), [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
};

export default LanguageProvider;
