import "./Certificates.css";

import { motion } from "framer-motion";

import { certificates } from "../../data/certificates";
import CertificateCard from "./CertificateCard";

export default function Certificates() {
  return (
    <section
      id="certificates"
      className="certificates"
    >
      {/* Background Blur */}
      <div className="certificates-blur certificates-blur-left" />
      <div className="certificates-blur certificates-blur-right" />

      <div className="certificates-container">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="section-tag">
            CERTIFICATIONS
          </span>

          <h2 className="certificates-title">
            Learning Never Stops.
          </h2>

          <p className="certificates-subtitle">
            My internships, certifications and workshops
            reflect my passion for continuous learning,
            problem-solving, and staying updated with
            modern technologies.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="certificates-grid">
          {certificates.map((certificate) => (
            <CertificateCard
              key={certificate.id}
              certificate={certificate}
            />
          ))}
        </div>
      </div>
    </section>
  );
}