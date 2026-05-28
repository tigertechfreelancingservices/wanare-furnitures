import Layout from "@/components/layout/Layout";
import { Factory, Heart, Users, Award, Target, Shield, Star, MessageCircle } from "lucide-react";

const values = [
  { icon: Heart, title: "Customer First", description: "Every decision we make starts with our customers' needs." },
  { icon: Shield, title: "Quality Assured", description: "We never compromise on the quality of materials or craftsmanship." },
  { icon: Target, title: "Fair Pricing", description: "Best value for money without hidden costs or surprises." },
  { icon: Users, title: "Family Values", description: "We treat every customer like family, building relationships that last." },
];

const milestones = [
  { year: "2004", title: "Journey Begins", description: "Started as a small furniture workshop with a dream." },
  { year: "2008", title: "First Showroom", description: "Opened our first retail showroom in Mumbai." },
  { year: "2012", title: "Electronics Added", description: "Expanded to include electronics trading." },
  { year: "2018", title: "Manufacturing Unit", description: "Established our own manufacturing facility." },
  { year: "2024", title: "20 Years Strong", description: "Celebrating two decades of trust and excellence." },
];

const About = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="bg-secondary text-secondary-foreground py-16 md:py-24">
        <div className="container-custom mx-auto px-4 md:px-8">
          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">About Wanare</h1>
          <p className="text-secondary-foreground/70 max-w-2xl">
            A family business built on trust, quality, and relationships spanning over two decades.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding bg-background">
        <div className="container-custom mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block text-accent font-medium text-sm tracking-wider uppercase mb-2">
                Our Story
              </span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
                20+ Years of Crafting Homes
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Wanare Furniture & Electronics began in 2004 as a small furniture workshop 
                  with a simple mission: to provide quality furniture at honest prices. 
                  What started as a father's dream has now grown into a trusted name serving 
                  thousands of families across Maharashtra.
                </p>
                <p>
                  Unlike large online marketplaces where you're just a number, at Wanare, 
                  you're family. We understand that buying furniture is a significant decision, 
                  and we're here to guide you every step of the way.
                </p>
                <p>
                  Our own manufacturing facility allows us to offer custom furniture tailored 
                  to your exact specifications. Combined with our electronics trading division, 
                  we provide complete home and office solutions under one roof.
                </p>
              </div>
            </div>
            <div className="bg-muted rounded-2xl h-80 lg:h-full min-h-[400px] flex items-center justify-center">
              <div className="text-center">
                <Factory className="w-16 h-16 text-accent mx-auto mb-4" />
                <p className="text-muted-foreground font-medium">Our Manufacturing Facility</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Manufacturing Strength */}
      <section className="section-padding bg-warm-cream">
        <div className="container-custom mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block text-accent font-medium text-sm tracking-wider uppercase mb-2">
              Our Strength
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
              Manufacturing Excellence
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card-elevated p-8 text-center">
              <div className="w-16 h-16 mx-auto bg-accent/10 rounded-xl flex items-center justify-center mb-6">
                <Factory className="w-8 h-8 text-accent" />
              </div>
              <h3 className="font-heading font-semibold text-xl mb-3">Own Factory</h3>
              <p className="text-muted-foreground text-sm">
                10,000 sq ft manufacturing facility with modern machinery and skilled craftsmen.
              </p>
            </div>
            <div className="card-elevated p-8 text-center">
              <div className="w-16 h-16 mx-auto bg-accent/10 rounded-xl flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-accent" />
              </div>
              <h3 className="font-heading font-semibold text-xl mb-3">Expert Team</h3>
              <p className="text-muted-foreground text-sm">
                50+ skilled artisans and technicians with decades of combined experience.
              </p>
            </div>
            <div className="card-elevated p-8 text-center">
              <div className="w-16 h-16 mx-auto bg-accent/10 rounded-xl flex items-center justify-center mb-6">
                <Award className="w-8 h-8 text-accent" />
              </div>
              <h3 className="font-heading font-semibold text-xl mb-3">Quality Materials</h3>
              <p className="text-muted-foreground text-sm">
                Premium wood, hardware, and materials sourced from trusted suppliers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-padding bg-background">
        <div className="container-custom mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block text-accent font-medium text-sm tracking-wider uppercase mb-2">
              What We Stand For
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Core Values
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 mx-auto bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary transition-colors duration-300">
                  <value.icon className="w-8 h-8 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <h3 className="font-heading font-semibold text-lg mb-2">{value.title}</h3>
                <p className="text-muted-foreground text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Not Online Marketplaces */}
      <section className="section-padding bg-secondary text-secondary-foreground">
        <div className="container-custom mx-auto">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">
              Why Choose Us Over Online Marketplaces?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left mt-10">
              <div className="bg-secondary-foreground/5 p-6 rounded-xl">
                <h4 className="font-heading font-semibold text-lg mb-2 flex items-center gap-2">
                  <span className="w-6 h-6 bg-accent rounded-full flex items-center justify-center text-accent-foreground text-sm">✓</span>
                  See Before You Buy
                </h4>
                <p className="text-secondary-foreground/70 text-sm">
                  Touch, feel, and experience products in our showroom before making a decision.
                </p>
              </div>
              <div className="bg-secondary-foreground/5 p-6 rounded-xl">
                <h4 className="font-heading font-semibold text-lg mb-2 flex items-center gap-2">
                  <span className="w-6 h-6 bg-accent rounded-full flex items-center justify-center text-accent-foreground text-sm">✓</span>
                  Personal Service
                </h4>
                <p className="text-secondary-foreground/70 text-sm">
                  Get expert advice from our team who actually understand furniture and electronics.
                </p>
              </div>
              <div className="bg-secondary-foreground/5 p-6 rounded-xl">
                <h4 className="font-heading font-semibold text-lg mb-2 flex items-center gap-2">
                  <span className="w-6 h-6 bg-accent rounded-full flex items-center justify-center text-accent-foreground text-sm">✓</span>
                  Custom Solutions
                </h4>
                <p className="text-secondary-foreground/70 text-sm">
                  Get furniture made to your exact specifications - size, color, and design.
                </p>
              </div>
              <div className="bg-secondary-foreground/5 p-6 rounded-xl">
                <h4 className="font-heading font-semibold text-lg mb-2 flex items-center gap-2">
                  <span className="w-6 h-6 bg-accent rounded-full flex items-center justify-center text-accent-foreground text-sm">✓</span>
                  After-Sales Support
                </h4>
                <p className="text-secondary-foreground/70 text-sm">
                  Local presence means quick service, repairs, and support when you need it.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-warm-cream">
        <div className="container-custom mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block text-accent font-medium text-sm tracking-wider uppercase mb-2">
              Our Journey
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
              Milestones
            </h2>
          </div>
          <div className="max-w-3xl mx-auto">
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={index} className="flex gap-6">
                  <div className="flex-shrink-0 w-20 text-right">
                    <span className="font-heading font-bold text-2xl text-accent">{milestone.year}</span>
                  </div>
                  <div className="relative flex-1 pb-8">
                    <div className="absolute left-0 top-2 w-3 h-3 bg-accent rounded-full -translate-x-[7px]" />
                    {index < milestones.length - 1 && (
                      <div className="absolute left-0 top-5 bottom-0 w-0.5 bg-border -translate-x-[1px]" />
                    )}
                    <div className="pl-6">
                      <h4 className="font-heading font-semibold text-lg text-foreground mb-1">
                        {milestone.title}
                      </h4>
                      <p className="text-muted-foreground text-sm">{milestone.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-background">
        <div className="container-custom mx-auto text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-8">
            What Our Customers Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: "Sunita Joshi", text: "Best furniture shopping experience. The quality is outstanding and the team is so helpful.", rating: 5 },
              { name: "Rakesh Kumar", text: "Got my entire office furniture from Wanare. Professional service and great prices.", rating: 5 },
              { name: "Meera Kapoor", text: "Custom wardrobe fits perfectly in our bedroom. Very happy with the craftsmanship.", rating: 5 },
            ].map((review, i) => (
              <div key={i} className="card-elevated p-6">
                <div className="flex gap-1 mb-4 justify-center">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-foreground mb-4">"{review.text}"</p>
                <p className="font-medium text-accent">{review.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary">
        <div className="container-custom mx-auto text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Ready to Transform Your Space?
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            Visit our showroom or connect with us on WhatsApp to start your journey.
          </p>
          <a
            href="https://wa.me/919607169071?text=Hi%2C%20I%20visited%20your%20website%20and%20would%20like%20to%20know%20more%20about%20your%20products"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] text-white px-8 py-4 rounded-lg font-medium transition-all duration-300 hover:bg-[#20BD5A]"
          >
            <MessageCircle className="w-5 h-5" />
            Chat With Us on WhatsApp
          </a>
        </div>
      </section>
    </Layout>
  );
};

export default About;
