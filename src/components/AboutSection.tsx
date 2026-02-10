import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Eye, Rocket } from "lucide-react";

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 bg-card">
      <div className="container mx-auto px-4 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">About Us</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mt-3 mb-4 text-foreground">
            Our Mission & Vision
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="bg-background rounded-2xl p-8 shadow-card"
          >
            <div className="w-12 h-12 rounded-xl bg-card flex items-center justify-center mb-5">
              <Rocket className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-display font-bold text-xl mb-3 text-foreground">Our Mission</h3>
            <p className="text-muted-foreground leading-relaxed">
              To improve healthcare access across Africa by connecting patients, healthcare providers, and NGOs on a unified digital platform that delivers trusted care, digitizes health records, and supports better health outcomes—starting with maternal health.

            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-background rounded-2xl p-8 shadow-card"
          >
            <div className="w-12 h-12 rounded-xl bg-card flex items-center justify-center mb-5">
              <Eye className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-display font-bold text-xl mb-3 text-foreground">Our Vision</h3>
            <p className="text-muted-foreground leading-relaxed">
An Africa where everyone has continuous, trusted, and accessible healthcare, powered by digital systems that eliminate fragmentation, strengthen health systems, and save lives.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
