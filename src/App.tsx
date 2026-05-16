import { motion } from "framer-motion";
import {
  Armchair,
  Clock,
  Coffee,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Smile,
  Star,
  Twitter,
  Wifi,
} from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

const menuCategories = [
  {
    title: "Coffee",
    items: [
      { name: "Crown Espresso", price: "22 MAD" },
      { name: "Velvet Cappuccino", price: "28 MAD" },
      { name: "Caramel Macchiato", price: "30 MAD" },
    ],
  },
  {
    title: "Tea",
    items: [
      { name: "Moroccan Mint", price: "18 MAD" },
      { name: "Earl Grey", price: "20 MAD" },
      { name: "Jasmine Pearl", price: "24 MAD" },
    ],
  },
  {
    title: "Desserts",
    items: [
      { name: "Date Crème Brulee", price: "32 MAD" },
      { name: "Honey Almond Tart", price: "34 MAD" },
      { name: "Chocolate Ganache", price: "36 MAD" },
    ],
  },
  {
    title: "Breakfast",
    items: [
      { name: "Saffron Brioche", price: "26 MAD" },
      { name: "Shakshuka Royal", price: "38 MAD" },
      { name: "Avo & Za'atar Toast", price: "34 MAD" },
    ],
  },
  {
    title: "Fresh Juices",
    items: [
      { name: "Orange Blossom", price: "24 MAD" },
      { name: "Pomegranate Zest", price: "28 MAD" },
      { name: "Golden Carrot", price: "22 MAD" },
    ],
  },
];

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80",
    alt: "Coffee cups",
  },
  {
    src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80",
    alt: "Desserts",
  },
  {
    src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
    alt: "Cafe interior",
  },
  {
    src: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=900&q=80",
    alt: "Outdoor seating",
  },
];

const testimonials = [
  {
    name: "Nadia M.",
    quote:
      "The espresso is pure velvet and the ambiance feels like a boutique hotel lounge.",
  },
  {
    name: "Youssef R.",
    quote:
      "Luxury vibes, friendly staff, and the breakfast menu is worth the trip.",
  },
  {
    name: "Imane A.",
    quote:
      "Perfect spot to work with a latte. The lighting and music are immaculate.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function App() {
  return (
    <div className="bg-black text-neutral-100">
      <header className="fixed top-0 z-50 w-full">
        <nav className="section-padding flex items-center justify-between py-6">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-gold/20 ring-1 ring-gold/40" />
            <span className="font-serif text-lg tracking-wide">La Couronne d'Or</span>
          </div>
          <div className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm uppercase tracking-[0.2em] text-neutral-200/80 hover:text-gold transition"
              >
                {link.label}
              </a>
            ))}
          </div>
          <button className="rounded-full border border-gold/40 bg-gold/10 px-5 py-2 text-sm uppercase tracking-widest text-gold hover:bg-gold/20 transition">
            Visit Us
          </button>
        </nav>
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </header>

      <main className="pt-28">
        <section id="home" className="relative min-h-screen overflow-hidden">
          <video
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            loop
            muted
            playsInline
            src="https://cdn.coverr.co/videos/coverr-coffee-beans-1570/1080p.mp4"
          />
          <div className="absolute inset-0 bg-black/70" />
          <div className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-gold/20 blur-[120px]" />
          <div className="absolute right-0 top-1/2 h-64 w-64 rounded-full bg-latte/10 blur-[140px]" />

          <div className="relative section-padding flex min-h-screen flex-col justify-center gap-8">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              transition={{ duration: 0.8 }}
              className="max-w-2xl"
            >
              <p className="mb-4 text-sm uppercase tracking-[0.4em] text-gold/80">
                Salé, Morocco
              </p>
              <h1 className="heading text-white">La Couronne d'Or</h1>
              <p className="subheading mt-4">
                Premium coffee experience in Salé.
              </p>
            </motion.div>
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="flex flex-wrap gap-4"
            >
              <button className="rounded-full bg-gold px-6 py-3 text-sm uppercase tracking-widest text-black shadow-glow hover:translate-y-[-2px] transition">
                View Menu
              </button>
              <button className="rounded-full border border-white/20 px-6 py-3 text-sm uppercase tracking-widest text-white hover:border-gold/60 hover:text-gold transition">
                Book a Table
              </button>
            </motion.div>
          </div>
        </section>

        <section id="about" className="section-padding py-20">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              variants={fadeUp}
              transition={{ duration: 0.7 }}
            >
              <p className="text-sm uppercase tracking-[0.35em] text-gold/70">
                About
              </p>
              <h2 className="heading mt-4">Where craft meets calm</h2>
              <p className="mt-6 text-neutral-300 leading-relaxed">
                La Couronne d'Or is a refined coffee sanctuary in Salé. We blend
                meticulous brewing with a warm, intimate atmosphere designed for
                quiet mornings, business meetings, and evening escapes.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  { icon: Wifi, label: "Free Wi-Fi" },
                  { icon: Coffee, label: "Fresh Coffee" },
                  { icon: Smile, label: "Friendly Service" },
                  { icon: Armchair, label: "Comfortable Seating" },
                ].map((feature) => (
                  <div
                    key={feature.label}
                    className="glass flex items-center gap-3 rounded-2xl px-4 py-3"
                  >
                    <feature.icon className="h-5 w-5 text-gold" />
                    <span>{feature.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              variants={fadeUp}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1504753793650-d4a2b783c15e?auto=format&fit=crop&w=900&q=80"
                alt="Cozy cafe interior"
                className="h-[420px] w-full rounded-[32px] object-cover"
              />
              <div className="absolute -bottom-6 -left-6 hidden h-40 w-40 rounded-[28px] border border-white/10 bg-white/5 backdrop-blur-xl lg:block" />
            </motion.div>
          </div>
        </section>

        <section id="menu" className="section-padding py-20">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-gold/70">
                Menu
              </p>
              <h2 className="heading mt-4">Signature selections</h2>
            </div>
            <p className="max-w-xl text-neutral-300">
              Crafted for balance, intensity, and warmth. All prices listed in
              MAD.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {menuCategories.map((category) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6 }}
                className="glass rounded-3xl p-6"
              >
                <h3 className="font-serif text-2xl text-gold">
                  {category.title}
                </h3>
                <div className="mt-6 space-y-4">
                  {category.items.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center justify-between border-b border-white/10 pb-3"
                    >
                      <span className="text-neutral-200">{item.name}</span>
                      <span className="text-gold/90">{item.price}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="gallery" className="section-padding py-20">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-gold/70">
                Gallery
              </p>
              <h2 className="heading mt-4">A visual taste</h2>
            </div>
            <p className="max-w-xl text-neutral-300">
              A curated glimpse into our signature cups, desserts, and intimate
              spaces.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {galleryImages.map((image) => (
              <motion.div
                key={image.src}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6 }}
                className="group overflow-hidden rounded-[28px]"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </motion.div>
            ))}
          </div>
        </section>

        <section className="section-padding py-20">
          <div className="glass rounded-[36px] px-8 py-12">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-gold/70">
                  Testimonials
                </p>
                <h2 className="heading mt-4">Loved by locals</h2>
              </div>
              <p className="max-w-xl text-neutral-300">
                A luxury coffee experience praised for taste, ambiance, and
                service.
              </p>
            </div>
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {testimonials.map((testimonial) => (
                <motion.div
                  key={testimonial.name}
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 220 }}
                  className="rounded-3xl border border-white/10 bg-black/30 p-6"
                >
                  <div className="flex gap-1 text-gold">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star
                        key={index}
                        className="h-4 w-4 fill-gold text-gold"
                      />
                    ))}
                  </div>
                  <p className="mt-5 text-neutral-200">{testimonial.quote}</p>
                  <p className="mt-4 text-sm uppercase tracking-[0.2em] text-gold/70">
                    {testimonial.name}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section-padding py-20">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-6">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-gold/70">
                  Contact
                </p>
                <h2 className="heading mt-4">Visit our salon</h2>
                <p className="mt-4 text-neutral-300">
                  Experience the warmth of La Couronne d'Or in the heart of
                  Salé. Reserve a table or simply drop by.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="glass rounded-3xl p-5">
                  <MapPin className="h-5 w-5 text-gold" />
                  <p className="mt-3 text-neutral-200">
                    Avenue Hassan II, Salé, Morocco
                  </p>
                </div>
                <div className="glass rounded-3xl p-5">
                  <Clock className="h-5 w-5 text-gold" />
                  <p className="mt-3 text-neutral-200">
                    Daily: 8:00 AM - 11:00 PM
                  </p>
                </div>
                <div className="glass rounded-3xl p-5">
                  <Phone className="h-5 w-5 text-gold" />
                  <p className="mt-3 text-neutral-200">+212 5 37 00 00 00</p>
                </div>
                <div className="glass rounded-3xl p-5">
                  <Mail className="h-5 w-5 text-gold" />
                  <p className="mt-3 text-neutral-200">
                    hello@lacouronnedor.ma
                  </p>
                </div>
              </div>
              <form className="glass rounded-[32px] p-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    type="text"
                    placeholder="Full name"
                    className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white focus:border-gold/60 focus:outline-none"
                  />
                  <input
                    type="email"
                    placeholder="Email address"
                    className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white focus:border-gold/60 focus:outline-none"
                  />
                </div>
                <textarea
                  placeholder="Message"
                  rows={4}
                  className="mt-4 w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white focus:border-gold/60 focus:outline-none"
                />
                <button
                  type="submit"
                  className="mt-4 w-full rounded-full bg-gold px-6 py-3 text-sm uppercase tracking-widest text-black hover:translate-y-[-2px] transition"
                >
                  Send Message
                </button>
              </form>
            </div>
            <div className="glass overflow-hidden rounded-[32px]">
              <iframe
                title="La Couronne d'Or map"
                src="https://www.google.com/maps?q=Sal%C3%A9%2C%20Morocco&output=embed"
                className="h-full min-h-[420px] w-full border-0"
                loading="lazy"
              />
              <div className="flex items-center justify-between border-t border-white/10 bg-black/40 px-6 py-4">
                <p className="text-sm uppercase tracking-[0.2em] text-neutral-300">
                  Follow us
                </p>
                <div className="flex items-center gap-4 text-gold">
                  <Instagram className="h-5 w-5 hover:text-latte transition" />
                  <Facebook className="h-5 w-5 hover:text-latte transition" />
                  <Twitter className="h-5 w-5 hover:text-latte transition" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="section-padding border-t border-white/10 py-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-gold/20 ring-1 ring-gold/40" />
            <span className="font-serif text-lg">La Couronne d'Or</span>
          </div>
          <div className="flex flex-wrap gap-6 text-sm uppercase tracking-[0.2em] text-neutral-400">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="hover:text-gold transition">
                {link.label}
              </a>
            ))}
          </div>
          <p className="text-xs text-neutral-500">
            © 2026 La Couronne d'Or. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
