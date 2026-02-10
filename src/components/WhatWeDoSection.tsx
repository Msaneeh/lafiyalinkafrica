import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { FileWarning, Link2, ShieldCheck } from "lucide-react";

const problems = [
  {
    icon: FileWarning,
    title: "Fragmented Healthcare",
    desc: "Patients move between clinics with no shared records, leading to missed diagnoses and duplicated tests.",
  },
  {
    icon: Link2,
    title: "Paper-Based Records",
    desc: "Critical health data trapped on paper — lost, damaged, or inaccessible when it matters most.",
  },
  {
    icon: ShieldCheck,
    title: "Disconnected Stakeholders",
    desc: "Mothers, providers, and NGOs operate in silos with no shared visibility into care pathways.",
  },
];

const WhatWeDoSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="what-we-do" className="py-24 bg-card">
      <div className="container mx-auto px-4 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">What We Do</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mt-3 mb-4 text-foreground">
            Bridging the Gap in African Healthcare
          </h2>
          <p className="text-muted-foreground text-lg">
            We replace fragmented, paper-based systems with a unified digital platform
            that connects every stakeholder in the healthcare journey.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {problems.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 * i }}
              className="bg-background rounded-2xl p-8 shadow-card hover:shadow-card-hover transition-shadow"
            >
              <div className="w-12 h-12 rounded-xl bg-card flex items-center justify-center mb-5">
                <p.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display font-bold text-lg mb-2 text-foreground">{p.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Solution banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="bg-primary rounded-2xl p-8 md:p-12 text-center"
        >
          <h3 className="font-display text-2xl md:text-3xl font-bold text-primary-foreground mb-3">
            Our Solution: One Platform, Complete Care
          </h3>
          <p className="text-primary-foreground/80 max-w-xl mx-auto">
            LafiyaLink digitizes health records, connects care providers, and empowers
            mothers with the information they need — all on one secure platform.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default WhatWeDoSection;
