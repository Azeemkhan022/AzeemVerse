import { motion } from "framer-motion";
import "./Contact.css";

interface Props {
  title: string;
  value: string;
}

export default function ContactCard({ title, value }: Props) {
  return (
    <motion.div
      className="contact-card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.4 }}
    >
      <h3>{title}</h3>
      <p>{value}</p>
    </motion.div>
  );
}