import { motion } from "motion/react";
import Page from "../components/Page.jsx";
import Card from "../components/Card.jsx";
import { rise } from "../lib/motion.js";

// EDIT ME: add your real hands-on projects here — what you worked on, what you did,
// and the outcome. One entry per project; `tags` is optional.
const handsOnProjects = [
  {
    name: "Vehicle Maintenance & Repair",
    category: "Vehicles",
    description: "Hands-on maintenance and repair work on my own vehicles.",
    tags: ["Maintenance", "Repair"]
  }
];

function HandsOnCard({ project }) {
  return (
    <Card className="project-card">
      <span className="cert-issuer">{project.category}</span>
      <h3>{project.name}</h3>
      <p>{project.description}</p>
      {project.tags?.length ? (
        <ul className="tag-list">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      ) : null}
    </Card>
  );
}

export default function HandsOn() {
  return (
    <Page>
      <motion.h2 variants={rise}>Hands-On Projects</motion.h2>
      <motion.p className="page-intro" variants={rise}>
        Beyond software, I like working with my hands — vehicle maintenance and
        repair, and other physical builds.
      </motion.p>
      {handsOnProjects.length ? (
        <div className="project-grid">
          {handsOnProjects.map((project) => (
            <HandsOnCard key={project.name} project={project} />
          ))}
        </div>
      ) : (
        <motion.p className="page-intro" variants={rise}>
          More project write-ups coming soon.
        </motion.p>
      )}
    </Page>
  );
}
