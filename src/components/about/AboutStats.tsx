import { motion } from "framer-motion";
import { about } from "../../data/about";

export default function AboutStats() {
  return (
    <div className="about-stats">
      {about.stats.map((item, index) => (
        <motion.div
          key={item.label}
          className="stat-card"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            delay: index * 0.15,
          }}
        >
          <h3>{item.value}</h3>
          <span>{item.label}</span>
        </motion.div>
      ))}
    </div>
  );
}