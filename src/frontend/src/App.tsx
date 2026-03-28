import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Facebook,
  Heart,
  Instagram,
  Mail,
  MapPin,
  Menu,
  Phone,
  Star,
  X,
  Youtube,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useSubmitContact, useTestimonials } from "./hooks/useQueries";

const STAR_KEYS = ["s1", "s2", "s3", "s4", "s5"];

const NAV_LINKS = [
  { label: "HOME", href: "#home" },
  { label: "PORTFOLIO", href: "#portfolio" },
  { label: "SERVICES", href: "#services" },
  { label: "ABOUT", href: "#about" },
  { label: "CONTACT", href: "#contact" },
];

const FALLBACK_TESTIMONIALS = [
  {
    name: "Priya & Rahul Sharma",
    review:
      "Om Studio Rewa captured our wedding beautifully. Every precious moment was preserved with such artistry and emotion. We will cherish these photos forever.",
    occasion: "Wedding Photography",
    rating: BigInt(5),
  },
  {
    name: "Ananya Verma",
    review:
      "My portrait session was an absolute delight. The photographer made me feel so comfortable and the photos turned out incredibly stunning. Highly recommended!",
    occasion: "Portrait Session",
    rating: BigInt(5),
  },
  {
    name: "Arjun & Sneha Patel",
    review:
      "Our pre-wedding shoot at Om Studio Rewa was magical. The team is professional, creative, and truly passionate about their craft. 10/10!",
    occasion: "Pre-Wedding Shoot",
    rating: BigInt(5),
  },
];

const SERVICES = [
  {
    title: "Wedding Photography",
    description:
      "Timeless documentation of your most precious day. From intimate ceremonies to grand celebrations, we capture every emotion and detail.",
    icon: <Heart className="w-6 h-6" />,
    image: "/assets/generated/portfolio-wedding.dim_600x800.jpg",
  },
  {
    title: "Portrait Photography",
    description:
      "Professional portraits that reveal your authentic self. Studio or outdoor sessions tailored to showcase your unique personality.",
    icon: <Camera className="w-6 h-6" />,
    image: "/assets/generated/portfolio-portrait.dim_600x800.jpg",
  },
  {
    title: "Pre-Wedding Shoots",
    description:
      "Romantic storytelling sessions that celebrate your love journey. Creative concepts at beautiful locations across Madhya Pradesh.",
    icon: <Star className="w-6 h-6" />,
    image: "/assets/generated/portfolio-commercial.dim_600x400.jpg",
  },
];

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    serviceType: "",
  });
  const heroRef = useRef<HTMLDivElement>(null);

  const { data: testimonials } = useTestimonials();
  const { mutate: submitContact, isPending: isSubmitting } = useSubmitContact();

  const allTestimonials =
    testimonials && testimonials.length > 0
      ? testimonials
      : FALLBACK_TESTIMONIALS;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitContact(contactForm, {
      onSuccess: () => {
        toast.success("Message sent! We'll contact you soon.");
        setContactForm({
          name: "",
          email: "",
          phone: "",
          message: "",
          serviceType: "",
        });
      },
      onError: () => toast.error("Failed to send message. Please try again."),
    });
  };

  const prevTestimonial = () =>
    setTestimonialIdx(
      (i) => (i - 1 + allTestimonials.length) % allTestimonials.length,
    );
  const nextTestimonial = () =>
    setTestimonialIdx((i) => (i + 1) % allTestimonials.length);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Toaster richColors />

      {/* HEADER */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[oklch(0.16_0.007_225/0.97)] shadow-lg backdrop-blur-sm"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <a href="#home" className="flex items-center gap-3">
              <img
                src="/assets/generated/logo-transparent.dim_200x200.png"
                alt="Om Studio Rewa Logo"
                className="h-10 w-10 object-contain"
              />
              <div>
                <div className="font-serif text-gold text-sm font-semibold tracking-[0.15em] uppercase">
                  Om Studio
                </div>
                <div className="text-muted-foreground text-[10px] tracking-[0.2em] uppercase">
                  Rewa
                </div>
              </div>
            </a>

            {/* Desktop Nav */}
            <nav
              className="hidden md:flex items-center gap-8"
              data-ocid="header.panel"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="nav-link"
                  data-ocid="header.link"
                >
                  {link.label}
                </a>
              ))}
              <Button
                asChild
                size="sm"
                className="bg-gold text-primary-foreground hover:bg-gold-light uppercase tracking-widest text-xs px-5"
                data-ocid="header.primary_button"
              >
                <a href="#contact">Book Now</a>
              </Button>
            </nav>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              className="md:hidden text-foreground p-2"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              data-ocid="header.toggle"
            >
              {mobileOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="md:hidden bg-card border-t border-border px-6 py-4 flex flex-col gap-4"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="nav-link text-sm"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  window.location.hash = "contact";
                }}
                className="inline-flex items-center justify-center bg-gold text-primary-foreground uppercase tracking-widest text-xs px-5 py-2 text-sm font-medium"
                data-ocid="header.primary_button"
              >
                Book Now
              </button>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* HERO SECTION */}
      <section
        id="home"
        ref={heroRef}
        className="relative min-h-screen flex items-center overflow-hidden"
      >
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src="/assets/generated/hero-wedding.dim_1200x700.jpg"
            alt="Wedding photography"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent" />
          <div className="absolute inset-0 bg-background/40" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="max-w-xl"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-px bg-gold" />
              <span className="text-gold text-xs uppercase tracking-[0.3em]">
                Photography Studio
              </span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-foreground leading-tight mb-6">
              Capturing Life&apos;s
              <span className="text-gold italic block"> Golden Moments</span>
            </h1>
            <p className="text-muted-foreground text-base leading-relaxed mb-8">
              Premium photography services in Rewa, Madhya Pradesh. From
              weddings to corporate events — we preserve your most treasured
              memories with artistry and passion.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                asChild
                className="bg-gold text-primary-foreground hover:bg-gold-light uppercase tracking-widest text-xs px-8 py-6"
                data-ocid="hero.primary_button"
              >
                <a href="#portfolio">Explore Our Work</a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-gold text-gold hover:bg-gold/10 uppercase tracking-widest text-xs px-8 py-6"
                data-ocid="hero.secondary_button"
              >
                <a href="#contact">Get In Touch</a>
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <div className="w-px h-12 bg-gradient-to-b from-gold to-transparent" />
        </motion.div>
      </section>

      {/* PORTFOLIO SECTION */}
      <section id="portfolio" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="section-title">Our Portfolio</p>
            <div className="section-divider" />
            <p className="text-muted-foreground mt-4 max-w-xl mx-auto text-sm">
              A glimpse into the stories we&apos;ve told through our lens
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Tall left card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="relative overflow-hidden group cursor-pointer md:row-span-2"
              style={{ minHeight: 500 }}
              data-ocid="portfolio.item.1"
            >
              <img
                src="/assets/generated/portfolio-wedding.dim_600x800.jpg"
                alt="Wedding Photography"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                style={{ minHeight: 500 }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6">
                <p className="text-gold text-xs uppercase tracking-widest">
                  Category
                </p>
                <h3 className="font-serif text-2xl text-foreground mt-1">
                  Weddings
                </h3>
              </div>
            </motion.div>

            {/* Tall center card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative overflow-hidden group cursor-pointer md:row-span-2"
              style={{ minHeight: 500 }}
              data-ocid="portfolio.item.2"
            >
              <img
                src="/assets/generated/portfolio-portrait.dim_600x800.jpg"
                alt="Portrait Photography"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                style={{ minHeight: 500 }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6">
                <p className="text-gold text-xs uppercase tracking-widest">
                  Category
                </p>
                <h3 className="font-serif text-2xl text-foreground mt-1">
                  Portraits
                </h3>
              </div>
            </motion.div>

            {/* Right column stacked */}
            <div className="flex flex-col gap-4">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="relative overflow-hidden group cursor-pointer"
                style={{ minHeight: 240 }}
                data-ocid="portfolio.item.3"
              >
                <img
                  src="/assets/generated/portfolio-commercial.dim_600x400.jpg"
                  alt="Commercial Photography"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <p className="text-gold text-xs uppercase tracking-widest">
                    Category
                  </p>
                  <h3 className="font-serif text-lg text-foreground mt-1">
                    Commercial
                  </h3>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="relative overflow-hidden group cursor-pointer"
                style={{ minHeight: 240 }}
                data-ocid="portfolio.item.4"
              >
                <img
                  src="/assets/generated/about-photographer.dim_600x500.jpg"
                  alt="Studio Photography"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <p className="text-gold text-xs uppercase tracking-widest">
                    Category
                  </p>
                  <h3 className="font-serif text-lg text-foreground mt-1">
                    Events
                  </h3>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="section-title">Services We Offer</p>
            <div className="section-divider" />
            <p className="text-muted-foreground mt-4 max-w-xl mx-auto text-sm">
              Professional photography services tailored to your needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERVICES.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="bg-background border border-border group hover:border-gold transition-colors duration-300"
                data-ocid={`services.card.${i + 1}`}
              >
                <div className="overflow-hidden" style={{ height: 220 }}>
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="w-10 h-10 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center text-gold mb-4">
                    {service.icon}
                  </div>
                  <h3 className="font-serif text-xl text-foreground mb-3">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {service.description}
                  </p>
                  <a
                    href="#contact"
                    className="text-gold text-xs uppercase tracking-widest hover:text-gold-light transition-colors flex items-center gap-2"
                    data-ocid={`services.link.${i + 1}`}
                  >
                    Learn More <span>→</span>
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* OUR STORY / ABOUT SECTION */}
      <section id="about" className="py-0 overflow-hidden">
        <div
          style={{
            background:
              "linear-gradient(135deg, oklch(0.47 0.11 72), oklch(0.35 0.08 75))",
          }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="relative"
              >
                <div className="relative">
                  <img
                    src="/assets/generated/about-photographer.dim_600x500.jpg"
                    alt="Om Studio Rewa Photographer"
                    className="w-full object-cover shadow-2xl"
                    style={{ maxHeight: 460 }}
                  />
                  <div className="absolute -bottom-4 -right-4 w-24 h-24 border-2 border-foreground/30" />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
              >
                <p className="text-xs uppercase tracking-[0.3em] text-foreground/70 mb-4">
                  Our Story
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl text-foreground font-normal leading-snug mb-6">
                  Passion Behind
                  <span className="italic block"> Every Frame</span>
                </h2>
                <div className="w-12 h-px bg-foreground/50 mb-6" />
                <p className="text-foreground/80 text-sm leading-relaxed mb-4">
                  Based in the heart of Rewa, Madhya Pradesh, Om Studio has been
                  capturing the essence of life&apos;s most significant moments
                  for over a decade. Our founder&apos;s passion for storytelling
                  through photography has guided us to create timeless memories.
                </p>
                <p className="text-foreground/80 text-sm leading-relaxed mb-8">
                  We believe every photograph tells a story. Whether it&apos;s
                  the joy of a wedding day, the elegance of a portrait, or the
                  energy of a corporate event — we approach each session with
                  dedication, creativity, and heart.
                </p>
                <Button
                  asChild
                  className="bg-foreground text-background hover:bg-foreground/90 uppercase tracking-widest text-xs px-8"
                  data-ocid="about.primary_button"
                >
                  <a href="#contact">Meet the Photographer</a>
                </Button>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="py-24 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="section-title">What Our Clients Say</p>
            <div className="section-divider" />
          </motion.div>

          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={testimonialIdx}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.4 }}
                className="bg-card border border-border p-8 md:p-12 text-center"
                data-ocid="testimonials.card"
              >
                <div className="flex justify-center mb-6">
                  {STAR_KEYS.map((k) => (
                    <Star key={k} className="w-4 h-4 text-gold fill-current" />
                  ))}
                </div>
                <blockquote className="font-serif text-lg md:text-xl text-foreground/90 italic leading-relaxed mb-8">
                  &ldquo;{allTestimonials[testimonialIdx]?.review}&rdquo;
                </blockquote>
                <div className="flex flex-col items-center">
                  <Avatar className="w-12 h-12 mb-3 border-2 border-gold/30">
                    <AvatarFallback className="bg-gold/20 text-gold text-sm">
                      {allTestimonials[testimonialIdx]?.name?.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <p className="font-serif text-foreground">
                    {allTestimonials[testimonialIdx]?.name}
                  </p>
                  <p className="text-gold text-xs uppercase tracking-widest mt-1">
                    {allTestimonials[testimonialIdx]?.occasion}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Controls */}
            <div className="flex items-center justify-center gap-6 mt-8">
              <button
                onClick={prevTestimonial}
                className="w-10 h-10 border border-border hover:border-gold text-muted-foreground hover:text-gold transition-colors flex items-center justify-center"
                data-ocid="testimonials.pagination_prev"
                type="button"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="flex gap-2">
                {allTestimonials.map((t, i) => (
                  <button
                    key={t.name}
                    type="button"
                    onClick={() => setTestimonialIdx(i)}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      i === testimonialIdx ? "bg-gold" : "bg-border"
                    }`}
                    data-ocid="testimonials.toggle"
                  />
                ))}
              </div>
              <button
                onClick={nextTestimonial}
                className="w-10 h-10 border border-border hover:border-gold text-muted-foreground hover:text-gold transition-colors flex items-center justify-center"
                data-ocid="testimonials.pagination_next"
                type="button"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="section-title">Get In Touch</p>
            <div className="section-divider" />
            <p className="text-muted-foreground mt-4 text-sm">
              Ready to capture your special moments? Reach out to us.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="font-serif text-2xl text-foreground mb-6">
                Contact Details
              </h3>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 border border-gold/30 flex items-center justify-center text-gold shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-foreground text-sm font-medium">
                      Location
                    </p>
                    <p className="text-muted-foreground text-sm">
                      Rewa, Madhya Pradesh, India
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 border border-gold/30 flex items-center justify-center text-gold shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-foreground text-sm font-medium">Email</p>
                    <p className="text-muted-foreground text-sm">
                      contact@omstudiorewa.com
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 border border-gold/30 flex items-center justify-center text-gold shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-foreground text-sm font-medium">Phone</p>
                    <p className="text-muted-foreground text-sm">
                      +91 XXXXX XXXXX
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <form
                onSubmit={handleContactSubmit}
                className="space-y-4"
                data-ocid="contact.panel"
              >
                <Input
                  placeholder="Your Name"
                  value={contactForm.name}
                  onChange={(e) =>
                    setContactForm((p) => ({ ...p, name: e.target.value }))
                  }
                  required
                  className="bg-input border-border focus:border-gold"
                  data-ocid="contact.input"
                />
                <Input
                  type="email"
                  placeholder="Email Address"
                  value={contactForm.email}
                  onChange={(e) =>
                    setContactForm((p) => ({ ...p, email: e.target.value }))
                  }
                  required
                  className="bg-input border-border focus:border-gold"
                  data-ocid="contact.input"
                />
                <Input
                  type="tel"
                  placeholder="Phone Number"
                  value={contactForm.phone}
                  onChange={(e) =>
                    setContactForm((p) => ({ ...p, phone: e.target.value }))
                  }
                  className="bg-input border-border focus:border-gold"
                  data-ocid="contact.input"
                />
                <Select
                  value={contactForm.serviceType}
                  onValueChange={(v) =>
                    setContactForm((p) => ({ ...p, serviceType: v }))
                  }
                >
                  <SelectTrigger
                    className="bg-input border-border"
                    data-ocid="contact.select"
                  >
                    <SelectValue placeholder="Select Service" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="wedding">Wedding Photography</SelectItem>
                    <SelectItem value="portrait">
                      Portrait Photography
                    </SelectItem>
                    <SelectItem value="commercial">
                      Commercial Photography
                    </SelectItem>
                    <SelectItem value="prewedding">
                      Pre-Wedding Shoots
                    </SelectItem>
                    <SelectItem value="baby">Baby Shoots</SelectItem>
                    <SelectItem value="corporate">Corporate Events</SelectItem>
                  </SelectContent>
                </Select>
                <Textarea
                  placeholder="Your Message"
                  rows={4}
                  value={contactForm.message}
                  onChange={(e) =>
                    setContactForm((p) => ({ ...p, message: e.target.value }))
                  }
                  required
                  className="bg-input border-border focus:border-gold resize-none"
                  data-ocid="contact.textarea"
                />
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gold text-primary-foreground hover:bg-gold-light uppercase tracking-widest text-xs"
                  data-ocid="contact.submit_button"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </motion.div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="overflow-hidden border border-border"
            >
              <iframe
                src="https://maps.google.com/maps?q=Rewa,Madhya+Pradesh,India&t=&z=13&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{
                  minHeight: 300,
                  border: 0,
                  filter: "invert(90%) hue-rotate(180deg)",
                }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Om Studio Rewa Location"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[oklch(0.10_0.005_240)] border-t border-border pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img
                  src="/assets/generated/logo-transparent.dim_200x200.png"
                  alt="Om Studio Rewa"
                  className="h-10 w-10 object-contain"
                />
                <div>
                  <div className="font-serif text-gold text-sm tracking-[0.15em] uppercase">
                    Om Studio
                  </div>
                  <div className="text-muted-foreground text-[10px] tracking-[0.2em] uppercase">
                    Rewa
                  </div>
                </div>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                Capturing Life&apos;s Golden Moments with artistic excellence.
                Based in Rewa, Madhya Pradesh, India.
              </p>
              <p className="text-muted-foreground text-xs">
                contact@omstudiorewa.com
              </p>
              <p className="text-muted-foreground text-xs mt-1">
                +91 XXXXX XXXXX
              </p>
            </div>

            {/* Social Media */}
            <div>
              <h4 className="text-foreground text-xs uppercase tracking-[0.2em] mb-6">
                Follow Us
              </h4>
              <div className="flex gap-4">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 border border-border hover:border-gold text-muted-foreground hover:text-gold transition-colors flex items-center justify-center"
                  aria-label="Instagram"
                  data-ocid="footer.link"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 border border-border hover:border-gold text-muted-foreground hover:text-gold transition-colors flex items-center justify-center"
                  aria-label="Facebook"
                  data-ocid="footer.link"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 border border-border hover:border-gold text-muted-foreground hover:text-gold transition-colors flex items-center justify-center"
                  aria-label="YouTube"
                  data-ocid="footer.link"
                >
                  <Youtube className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-foreground text-xs uppercase tracking-[0.2em] mb-6">
                Quick Links
              </h4>
              <ul className="space-y-3">
                {NAV_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-muted-foreground text-sm hover:text-gold transition-colors"
                      data-ocid="footer.link"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-muted-foreground text-xs">
              © {new Date().getFullYear()} Om Studio Rewa. All rights reserved.
            </p>
            <p className="text-muted-foreground text-xs">
              Built with <Heart className="inline w-3 h-3 text-gold mx-1" />{" "}
              using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold hover:text-gold-light transition-colors"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
