import { services } from "../../data/Services";

export default function Services() {
  return (
    <section className="lendex-section" id="service">
      <span className="section-subtitle">MY EXPERTISE</span>
      <h2 className="section-title">Core Expertise</h2>

      <div className="services-grid">
        {services.map((service) => (
          <div className="service-card" key={service.title}>
            <div className="service-icon-box">
              <span>{service.icon}</span>
            </div>

            <h3 className="service-card-title">{service.title}</h3>

            <h4 className="service-card-tagline">{service.tagline}</h4>

            <p className="service-card-desc">{service.description}</p>

            <h5 className="skillset-heading">Skillset & Tools</h5>

            <div className="skills-tags">
              {service.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
