import { techStack } from "../../data/TechStack";

export default function TechStack() {
  const handleHireMe = () => {
    window.location.href = "mailto:darshikawp@gmail.com";
  };

  return (
    <section className="lendex-section tech-stack-center">
      <span className="section-subtitle">COMPREHENSIVE</span>
      <h2 className="section-title">Tech Stack</h2>

      <div className="tech-chips-wrapper">
        {techStack.map((tech) => (
          <div className="tech-chip" key={tech}>
            {tech}
          </div>
        ))}
      </div>

      <button className="hire-me-bottom-btn" onClick={handleHireMe}>
        Hire Me &rarr;
      </button>
    </section>
  );
}
