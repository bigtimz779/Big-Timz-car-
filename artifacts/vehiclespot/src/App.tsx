import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { motion, useScroll, useTransform } from "framer-motion";
import { Phone, MapPin, Clock, Star, MessageCircle, ChevronRight, ShieldCheck, Car, Truck, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const queryClient = new QueryClient();

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.6, ease: "easeOut" }
};

const staggerContainer = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true, margin: "-100px" },
  transition: { staggerChildren: 0.15 }
};

function Home() {
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 500], [0, 150]);
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <div className="min-h-screen w-full bg-background selection:bg-primary selection:text-primary-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-background/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center">
              <Car className="text-primary-foreground w-5 h-5" />
            </div>
            <span className="font-display font-bold text-2xl tracking-tight text-white">
              Vehiclespot
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors">About</a>
            <a href="#services" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors">Services</a>
            <a href="#reviews" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors">Reviews</a>
            <a href="#contact" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors">Contact</a>
          </div>
          <Button asChild className="hidden sm:inline-flex bg-primary text-primary-foreground hover:bg-primary/90 font-semibold rounded-none px-6">
            <a href="https://wa.me/2348033971669" target="_blank" rel="noreferrer">
              <MessageCircle className="w-4 h-4 mr-2" />
              Chat with us
            </a>
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-[100dvh] flex items-center justify-center overflow-hidden">
        <motion.div 
          style={{ y: heroY, opacity: heroOpacity }}
          className="absolute inset-0 w-full h-full"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background z-10" />
          <div className="absolute inset-0 bg-black/40 z-10" />
          <img 
            src="/hero-car.png" 
            alt="Luxury car in dark showroom" 
            className="w-full h-full object-cover object-center"
          />
        </motion.div>

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/10 backdrop-blur-md mb-6">
              <Star className="w-4 h-4 text-primary fill-primary" />
              <span className="text-sm font-medium text-white">5.0 Rated on Google (57 Reviews)</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.1] mb-6">
              Lagos's Most <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-amber-200">Trusted</span> Car Dealer
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed">
              Straight-talking, sincere service. We provide the right information so you can make the best decisions. Premium vehicles, honest pricing, right here in Oregun, Ikeja.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" asChild className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-none h-14 px-8 text-base">
                <a href="https://wa.me/2348033971669" target="_blank" rel="noreferrer">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Message on WhatsApp
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild className="border-white/20 text-white hover:bg-white/10 hover:text-white rounded-none h-14 px-8 text-base bg-transparent">
                <a href="tel:08033971669">
                  <Phone className="w-5 h-5 mr-2" />
                  Call 0803 397 1669
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats/Trust Bar */}
      <section className="border-y border-white/5 bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-10">
            {[
              { icon: ShieldCheck, label: "Trusted Dealer", value: "Verified" },
              { icon: Star, label: "Google Rating", value: "5.0/5.0" },
              { icon: Award, label: "Quality Check", value: "100%" },
              { icon: MapPin, label: "Location", value: "Ikeja, Lagos" }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center text-center gap-3"
              >
                <stat.icon className="w-8 h-8 text-primary" />
                <div>
                  <div className="text-2xl font-bold text-white font-display">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div variants={fadeIn} initial="initial" whileInView="whileInView">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">Honest service in a city where <span className="text-primary">trust is rare.</span></h2>
              <div className="space-y-6 text-lg text-muted-foreground">
                <p>
                  At Vehiclespot, we believe buying a car should be transparent and straightforward. Based in the heart of Alausa, Ikeja, we've built our reputation on providing genuine, sincere service to every customer that walks through our doors.
                </p>
                <p>
                  Our commitment isn't just to sell you a vehicle, but to ensure it's loaded with the right information needed to make proper decisions. No hidden flaws, no complicated jargon—just straightforward talk and exceptional cars.
                </p>
              </div>
              
              <ul className="mt-8 space-y-4">
                {[
                  "Years of unmatched expertise in the Lagos automotive market",
                  "Meticulously inspected premium vehicles",
                  "Straightforward pricing without the usual runaround"
                ].map((point, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="mt-1 bg-primary/20 p-1 rounded-full">
                      <ShieldCheck className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-white">{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
            
            <motion.div 
              variants={fadeIn} 
              initial="initial" 
              whileInView="whileInView"
              className="relative aspect-square md:aspect-[4/3] w-full"
            >
              <div className="absolute inset-0 bg-primary/10 rounded-sm translate-x-4 translate-y-4" />
              <img 
                src="/dealership.png" 
                alt="Vehiclespot Dealership Exterior" 
                className="absolute inset-0 w-full h-full object-cover rounded-sm shadow-2xl z-10"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={fadeIn} initial="initial" whileInView="whileInView" className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold mb-4 text-white">Our Services</h2>
            <p className="text-lg text-muted-foreground">Tailored solutions for your automotive needs, designed with convenience and reliability in mind.</p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            className="grid md:grid-cols-2 gap-8"
          >
            <Card className="bg-card/40 border-white/5 overflow-hidden group hover:border-primary/50 transition-colors">
              <CardContent className="p-8 md:p-12">
                <div className="w-14 h-14 bg-primary/10 flex items-center justify-center rounded-sm mb-8 group-hover:bg-primary/20 transition-colors">
                  <Car className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">In-Store Shopping</h3>
                <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                  Visit our showroom at Oregun, Ikeja. Get a hands-on feel, take a test drive, and receive personalized advice from our straightforward, experienced team.
                </p>
                <div className="flex items-center text-primary font-medium group-hover:gap-3 transition-all gap-2 cursor-pointer">
                  <span>Visit us today</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card/40 border-white/5 overflow-hidden group hover:border-primary/50 transition-colors">
              <CardContent className="p-8 md:p-12">
                <div className="w-14 h-14 bg-primary/10 flex items-center justify-center rounded-sm mb-8 group-hover:bg-primary/20 transition-colors">
                  <Truck className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Vehicle Delivery</h3>
                <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                  Can't make it to the dealership? We offer secure and prompt delivery services across Lagos and beyond, bringing your new vehicle right to your doorstep.
                </p>
                <div className="flex items-center text-primary font-medium group-hover:gap-3 transition-all gap-2 cursor-pointer">
                  <span>Learn about delivery</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div variants={fadeIn} initial="initial" whileInView="whileInView" className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 mb-4">
                <Star className="w-6 h-6 text-primary fill-primary" />
                <Star className="w-6 h-6 text-primary fill-primary" />
                <Star className="w-6 h-6 text-primary fill-primary" />
                <Star className="w-6 h-6 text-primary fill-primary" />
                <Star className="w-6 h-6 text-primary fill-primary" />
              </div>
              <h2 className="text-4xl font-bold text-white mb-4">Loved by Lagosians</h2>
              <p className="text-lg text-muted-foreground">Don't just take our word for it. Read what our customers have to say about their experience with Vehiclespot.</p>
            </div>
            <a 
              href="https://www.google.com/search?q=vehiclespot+lagos" 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center text-white hover:text-primary transition-colors gap-2 font-medium"
            >
              View all 57 reviews
              <ChevronRight className="w-4 h-4" />
            </a>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            className="grid md:grid-cols-3 gap-6"
          >
            {[
              {
                name: "Samuel Mayowa",
                review: "I've been using his service for years, what I'll say genuinely is that, he's straight and sincere, period!",
              },
              {
                name: "Abimbola Salawu",
                title: "Local Guide",
                review: "What a nice place with good customer service.",
              },
              {
                name: "Chukwuma Oren",
                review: "It's loaded with the right information needed to make proper decisions.",
              }
            ].map((review, i) => (
              <Card key={i} className="bg-secondary/50 border-white/5 hover:bg-secondary transition-colors">
                <CardContent className="p-8">
                  <div className="flex gap-1 mb-6">
                    {[1,2,3,4,5].map(star => (
                      <Star key={star} className="w-4 h-4 text-primary fill-primary" />
                    ))}
                  </div>
                  <p className="text-white text-lg italic mb-8 leading-relaxed">"{review.review}"</p>
                  <div>
                    <div className="font-bold text-white font-display">{review.name}</div>
                    {review.title && <div className="text-sm text-primary">{review.title}</div>}
                  </div>
                </CardContent>
              </Card>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA / Contact Section */}
      <section id="contact" className="py-24 border-t border-white/5 bg-background relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-[1000px] pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px]" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16">
            <motion.div variants={fadeIn} initial="initial" whileInView="whileInView">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to find your next car?</h2>
              <p className="text-xl text-muted-foreground mb-10">
                Reach out to us today. We are always ready to provide the right information and sincere advice.
              </p>
              
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-sm flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-lg">Location</h4>
                    <p className="text-muted-foreground mt-1 leading-relaxed">
                      Obafemi Awolowo Way, Oregun,<br/>
                      Ikeja 101233, Lagos<br/>
                      <span className="text-sm text-primary">Located in: Lagos State Secretariat - Alausa</span>
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-sm flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-lg">Business Hours</h4>
                    <p className="text-muted-foreground mt-1">
                      Monday - Saturday: 8:00 AM - 6:00 PM<br/>
                      Sunday: Closed
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-sm flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-lg">Contact</h4>
                    <p className="text-muted-foreground mt-1">
                      0803 397 1669
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-none h-14 px-8 font-semibold w-full sm:w-auto">
                  <a href="https://wa.me/2348033971669" target="_blank" rel="noreferrer">
                    <MessageCircle className="w-5 h-5 mr-2" />
                    WhatsApp Us
                  </a>
                </Button>
                <Button size="lg" variant="outline" asChild className="border-white/20 text-white hover:bg-white/10 hover:text-white rounded-none h-14 px-8 w-full sm:w-auto bg-transparent">
                  <a href="tel:08033971669">
                    <Phone className="w-5 h-5 mr-2" />
                    Call Now
                  </a>
                </Button>
              </div>
            </motion.div>
            
            <motion.div variants={fadeIn} initial="initial" whileInView="whileInView" className="relative h-[400px] lg:h-auto min-h-[500px] bg-secondary border border-white/5 rounded-sm overflow-hidden">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.385558917834!2d3.3541484147710926!3d6.611417595219159!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b93ce560416b7%3A0xc30fb649e173e1!2sVehiclespot!5e0!3m2!1sen!2sng!4v1700000000000!5m2!1sen!2sng" 
                width="100%" 
                height="100%" 
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(80%)' }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-10 bg-secondary text-center">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col items-center gap-4">
            <div className="w-10 h-10 bg-primary rounded-sm flex items-center justify-center">
              <Car className="text-primary-foreground w-6 h-6" />
            </div>
            <div className="text-xl font-bold font-display text-white tracking-tight">Vehiclespot</div>
            <p className="text-muted-foreground text-sm max-w-md mx-auto">
              Lagos's most trusted car dealership. Premium vehicles, straightforward service.
            </p>
            <div className="text-sm text-muted-foreground mt-4">
              &copy; {new Date().getFullYear()} Vehiclespot. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
