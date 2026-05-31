import { Link } from "react-router-dom";
import { projects } from "../../data/projects";

export default function Work() {
  return (
    <section className="lendex-section" id="work">
      <span className="section-subtitle">FEATURED PROJECTS</span>
      <h2 className="section-title">My Work</h2>

      <div className="work-grid">
        {projects.map((project) => (
          <div className="work-card" key={project.id}>
            <div className="work-meta">
              <span className="work-id">{project.id}</span>
              <div className="work-info">
                <h3>{project.title}</h3>
                <span className="work-type">{project.type}</span>
              </div>
            </div>
            <p className="work-tools">
              <strong>Tools:</strong> {project.stack}
            </p>
          </div>
        ))}
      </div>

      <div className="work-footer">
        <h3>Want to see more?</h3>
        <p>Explore all of my projects and creations</p>

        <Link to="/projects" className="see-all-btn">
          See All Works &rarr;
        </Link>
      </div>
    </section>
  );
}
