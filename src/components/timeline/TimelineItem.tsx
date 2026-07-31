import { motion } from "framer-motion";
import {
  FaGraduationCap,
  FaLaptopCode,
  FaRobot,
  FaBullseye,
} from "react-icons/fa";

import "./Timeline.css";

interface Props {
  index: number;
  year: string;
  title: string;
  subtitle: string;
  description: string;
}

export default function TimelineItem({
  index,
  year,
  title,
  subtitle,
  description,
}: Props) {

  const getIcon = () => {

    if (
      title.toLowerCase().includes("b.tech") ||
      title.toLowerCase().includes("bachelor")
    ) {
      return <FaGraduationCap />;
    }

    if (
      title.toLowerCase().includes("ai") ||
      title.toLowerCase().includes("machine")
    ) {
      return <FaRobot />;
    }

    if (
      title.toLowerCase().includes("software") ||
      title.toLowerCase().includes("goal")
    ) {
      return <FaBullseye />;
    }

    return <FaLaptopCode />;
  };

  return (
    <motion.div
      className="timeline-item"
      initial={{
        opacity: 0,
        x: index % 2 === 0 ? -60 : 60,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
      }}
      viewport={{
        once: true,
      }}
      transition={{
        duration: 0.6,
        delay: index * 0.15,
      }}
      whileHover={{
        y: -8,
      }}
    >
      <div className="timeline-dot" />

      <div className="timeline-content">

        <span className="timeline-year">
          {year}
        </span>

        <div className="timeline-header">

          <div className="timeline-icon">
            {getIcon()}
          </div>

          <div>
            <h3>{title}</h3>
            <h4>{subtitle}</h4>
          </div>

        </div>

        <p>{description}</p>

      </div>
    </motion.div>
  );
}