import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Baby, Building2, Globe2 } from "lucide-react";

const audiences = [
  {
    icon: Baby,
    title: "Expectant Patient",
    desc: "Access personalized care plans, track your pregnancy milestones, receive health tips, and find nearby maternity services — all from your phone.",
  },
  {
    icon: Building2,
    title: "Healthcare Providers",
    desc: "Digitize patient records, streamline appointments, and improve care quality with real-time data shared securely across your network.",
  },
  {
    icon: Globe2,
    title: "Maternal Health NGOs",
    desc: "Monitor program impact, coordinate with health facilities, and gain data-driven insights to optimize maternal health interventions.",
  },
];

const WhoWeServeSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="who-we-serve" className="py-24 bg-card">
      <div className="container mx-auto px-4 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">Who We Serve</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mt-3 mb-4 text-foreground">
            Built for Everyone in the Care Journey
          </h2>
          <p className="text-muted-foreground text-lg">
            From the Patient receiving care to the NGO monitoring outcomes — LafiyaLink empowers every stakeholder.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {audiences.map((a, i) => (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 * i }}
              className="bg-background rounded-2xl p-8 shadow-card hover:shadow-card-hover transition-all hover:-translate-y-1 text-center"
            >
              <div className="w-16 h-16 rounded-2xl bg-card flex items-center justify-center mx-auto mb-6">
                <a.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-display font-bold text-xl mb-3 text-foreground">{a.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{a.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhoWeServeSection;
