import { motion } from "framer-motion";
import "./Timeline.css";

interface Props {
  year: string;
  title: string;
  subtitle: string;
  description: string;
}

export default function TimelineItem({
  year,
  title,
  subtitle,
  description,
}: Props) {
  return (
    <motion.div
      className="timeline-item"
      initial={{ opacity: 0, x: -60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="timeline-dot" />

      <div className="timeline-content">
        <span className="timeline-year">{year}</span>

        <h3>{title}</h3>

        <h4>{subtitle}</h4>

        <p>{description}</p>
      </div>
    </motion.div>
  );
}