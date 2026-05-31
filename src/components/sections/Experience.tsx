import { experiences } from "../../data/experience";

export default function Experience() {
  return (
    <section className="lendex-section" id="experience">
      <span className="section-subtitle">JOURNEY</span>
      <h2 className="section-title">My Career & Experience</h2>

      <div className="experience-timeline">
        {experiences.map((experience) => (
          <div
            className="timeline-row"
            key={`${experience.company}-${experience.date}`}
          >
            <div className="timeline-date">
              <h4>{experience.date}</h4>
            </div>

            <div className="timeline-marker">
              <div className="dot"></div>
            </div>

            <div className="timeline-content">
              <h3>{experience.role}</h3>
              <h5>{experience.company}</h5>
              <p>{experience.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
