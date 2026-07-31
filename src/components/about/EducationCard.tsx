import { motion } from "framer-motion";

export default function EducationCard() {
  return (
    <motion.div
      className="education-card"
      initial={{ opacity: 0, x: 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <h3>🎓 Education</h3>

      <h4>B.Tech - Computer Science & Data Science</h4>

      <p>Axis Institute of Technology & Management</p>

      <span>2023 - 2027</span>

      <div className="cgpa-box">
        CGPA <strong>6.4</strong>
      </div>
    </motion.div>
  );
}