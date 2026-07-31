import "./Timeline.css";
import { motion } from "framer-motion";

import TimelineItem from "./TimelineItem";
import { timeline } from "../../data/timeline";

export default function Timeline() {
  return (
    <section
      className="timeline"
      id="timeline"
    >
      {/* Background Glow */}

      <div className="timeline-blur timeline-blur-left"></div>
      <div className="timeline-blur timeline-blur-right"></div>

      <div className="timeline-container">

        <motion.p
          className="section-tag"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          MY JOURNEY
        </motion.p>

        <motion.h2
          className="timeline-title"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: .2 }}
          viewport={{ once: true }}
        >
          Education &
          <br />
          Professional Growth
        </motion.h2>

        <motion.p
          className="timeline-subtitle"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: .35 }}
          viewport={{ once: true }}
        >
          Every milestone has helped me become a better
          developer—from learning programming fundamentals
          to building full-stack applications and preparing
          for a Software Engineering career.
        </motion.p>

        <div className="timeline-line">

          {timeline.map((item, index) => (

            <TimelineItem
              key={item.title}
              {...item}
              index={index}
            />

          ))}

        </div>

      </div>
    </section>
  );
}