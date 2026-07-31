import { motion } from "framer-motion";
import "./Contact.css";

interface Props {
  icon: React.ReactNode;
  title: string;
  value: string;
}

export default function ContactCard({
  icon,
  title,
  value,
}: Props) {
  return (
    <motion.div
      className="contact-card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      viewport={{ once: true }}
    >
      <div className="contact-icon">
        {icon}
      </div>

      <h3>{title}</h3>

      <p>{value}</p>
    </motion.div>
  );
}