import "./Timeline.css";

import TimelineItem from "./TimelineItem";
import { timeline } from "../../data/timeline";

export default function Timeline() {
  return (
    <section className="timeline" id="timeline">
      <div className="timeline-container">
        <p className="section-tag">MY JOURNEY</p>

        <h2 className="timeline-title">
          Education & Experience
        </h2>

        <div className="timeline-line">
          {timeline.map((item) => (
            <TimelineItem
              key={item.title}
              {...item}
            />
          ))}
        </div>
      </div>
    </section>
  );
}