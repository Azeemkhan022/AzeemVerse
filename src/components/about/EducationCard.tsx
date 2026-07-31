import { motion } from "framer-motion";
import { education } from "../../data/education";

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

      {education.map((item) => (
        <div key={item.id} className="education-item">
          <h4>{item.degree}</h4>

          <p>{item.institute}</p>

          <span>{item.duration}</span>

          <div className="cgpa-box">
            <strong>{item.score}</strong>
          </div>
        </div>
      ))}
    </motion.div>
  );
}