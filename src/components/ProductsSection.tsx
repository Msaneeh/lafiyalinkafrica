import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Heart, FileText, Stethoscope } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import mamacareImg from "@/assets/mamacare-mockup.jpg";

const products = [
  {
    icon: Heart,
    name: "MamaCare",
    tag: "Live",
    tagVariant: "default" as const,
    desc: "A maternal health companion for expectant mothers. Personalized reminders, antenatal tracking, health tips, and direct connection to nearby care providers.",
    features: ["Pregnancy milestone tracking", "Appointment reminders", "Health education content", "Provider matching"],
    image: mamacareImg,
  },
  {
    icon: FileText,
    name: "Digital Health Records",
    tag: "Live",
    tagVariant: "default" as const,
    desc: "Replacing paper-based antenatal and health records with secure, portable digital records accessible across any facility.",
    features: ["Paperless record keeping", "Cross-facility access", "Secure & encrypted", "Offline-capable"],
    image: null,
  },
  {
    icon: Stethoscope,
    name: "Provider Dashboard",
    tag: "Coming Soon",
    tagVariant: "secondary" as const,
    desc: "A comprehensive dashboard for healthcare providers to manage patient records, appointments, and coordinate care with NGO partners.",
    features: ["Patient management", "Appointment scheduling", "Analytics & reports", "NGO coordination"],
    image: null,
  },
];

const ProductsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="products" className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">Our Products</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mt-3 mb-4 text-foreground">
            Tools Built for African Healthcare
          </h2>
          <p className="text-muted-foreground text-lg">
            Purpose-built digital solutions addressing real challenges in maternal and primary healthcare.
          </p>
        </motion.div>

        <div className="space-y-12">
          {products.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 * i }}
              className={`bg-card rounded-2xl shadow-card overflow-hidden grid ${
                p.image ? "md:grid-cols-2" : "md:grid-cols-1"
              }`}
            >
              <div className="p-8 md:p-10 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-background flex items-center justify-center">
                    <p.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-foreground">{p.name}</h3>
                  <Badge variant={p.tagVariant} className="text-xs">{p.tag}</Badge>
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed">{p.desc}</p>
                <ul className="grid grid-cols-2 gap-2">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              {p.image && (
                <div className="bg-background flex items-center justify-center p-8">
                  <img
                    src={p.image}
                    alt={`${p.name} app mockup`}
                    className="rounded-2xl shadow-card max-w-[280px] w-full"
                  />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
