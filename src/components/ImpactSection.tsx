import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { TrendingUp, Target, Heart, Users } from "lucide-react";

const stats = [
  { icon: Heart, value: "30%", label: "Reduction in missed antenatal visits" },
  { icon: Users, value: "10,000+", label: "Mothers enrolled on MamaCare" },
  { icon: TrendingUp, value: "85%", label: "Digital record adoption rate" },
  { icon: Target, value: "5", label: "SDGs directly supported" },
];

const sdgs = [
  { num: 3, title: "Good Health & Well-Being" },
  { num: 5, title: "Gender Equality" },
  { num: 9, title: "Industry, Innovation & Infrastructure" },
  { num: 10, title: "Reduced Inequalities" },
  { num: 17, title: "Partnerships for the Goals" },
];

const ImpactSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="impact" className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">Our Impact</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mt-3 mb-4 text-foreground">
            Measurable Change in Maternal Health
          </h2>
          <p className="text-muted-foreground text-lg">
            Every feature we build is measured against real health outcomes for mothers and children.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * i }}
              className="bg-card rounded-2xl p-6 shadow-card text-center"
            >
              <div className="w-10 h-10 rounded-xl bg-background flex items-center justify-center mx-auto mb-3">
                <s.icon className="w-5 h-5 text-primary" />
              </div>
              <p className="font-display text-3xl font-bold text-primary mb-1">{s.value}</p>
              <p className="text-muted-foreground text-xs">{s.label}</p>
            </motion.div>
          ))}
        </div>

        {/* SDG alignment */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="bg-card rounded-2xl p-8 md:p-10 shadow-card"
        >
          <h3 className="font-display font-bold text-xl mb-6 text-foreground text-center">
            Aligned with the UN Sustainable Development Goals
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {sdgs.map((s) => (
              <div
                key={s.num}
                className="bg-primary text-primary-foreground rounded-xl px-5 py-3 text-center min-w-[140px]"
              >
                <p className="font-display font-bold text-lg">SDG {s.num}</p>
                <p className="text-xs opacity-90">{s.title}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ImpactSection;
