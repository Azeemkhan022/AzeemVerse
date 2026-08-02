import { motion } from "framer-motion";
import {
  FaAward,
  FaCalendarAlt,
  FaExternalLinkAlt,
} from "react-icons/fa";

import type { Certificate } from "../../data/certificates";

import "./Certificates.css";

interface Props {
  certificate: Certificate;
}

export default function CertificateCard({
  certificate,
}: Props) {
  const handleOpen = () => {
    window.open(certificate.image, "_blank");
  };

  return (
    <motion.div
      className={`certificate-card ${
        certificate.featured ? "featured" : ""
      }`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      whileHover={{
        y: -10,
        scale: 1.02,
      }}
    >
      {/* Top Badge */}
      <div
        className="certificate-badge"
        style={{
          background: certificate.color,
        }}
      >
        <FaAward />
      </div>

      {/* Category */}
      <span className="certificate-category">
        {certificate.category}
      </span>

      {/* Title */}
      <h3>{certificate.title}</h3>

      {/* Organization */}
      <p className="certificate-org">
        {certificate.organization}
      </p>

      {/* Date */}
      <div className="certificate-date">
        <FaCalendarAlt />
        <span>{certificate.date}</span>
      </div>

      {/* Verified */}
      <div className="certificate-status">
        ✅ Verified Certificate
      </div>

      {/* Button */}
      <button
        className="certificate-btn"
        onClick={handleOpen}
      >
        View Certificate
        <FaExternalLinkAlt />
      </button>
    </motion.div>
  );
}