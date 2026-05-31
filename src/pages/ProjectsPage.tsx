import { projects } from "../data/projects";

export default function ProjectsPage() {
  return (
    <div style={{ padding: "50px" }}>
      <h1>All Projects</h1>

      {projects.map((p) => (
        <div key={p.id} style={{ marginBottom: "20px" }}>
          <h2>{p.title}</h2>
          <p>{p.type}</p>
          <p>{p.description}</p>
          <small>{p.stack}</small>
        </div>
      ))}
    </div>
  );
}
