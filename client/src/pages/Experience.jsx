import Page from "../components/Page.jsx";

// Newest first. `start`/`end` are the dates shown on the timeline.
const experience = [
  {
    role: "IT Technician",
    company: "Redwire",
    start: "Aug 2024",
    end: "Present",
    detail: "San Luis Obispo, part-time",
    description: "Supporting IT infrastructure on-site, part-time alongside coursework.",
    skills: ["Information technology infrastructure"]
  },
  {
    role: "Swim Coach",
    company: "SLO Swim Club",
    start: "Jun 2024",
    end: "Present",
    detail: "part-time",
    description: "Coaching age-group and masters swimmers, including meet-day operations.",
    skills: ["USA Swimming certified coach", "Working with children", "Sports coaching"]
  },
  {
    role: "Information Technology Intern",
    company: "Redwire",
    start: "May 2024",
    end: "Aug 2024",
    detail: "part-time",
    description: "IT infrastructure internship supporting hardware deployment and end-user support.",
    skills: ["Dell computers", "Laptops"]
  },
  {
    role: "Warehouse Team Member",
    company: "Farm Supply Company",
    start: "Jun 2021",
    end: "May 2024",
    detail: "part-time",
    description: "Fulfilled customer orders of pet and ranch supplies and managed inventory levels.",
    skills: ["Warehouse operations", "Forklift operation"]
  }
];

export default function Experience() {
  return (
    <Page>
      <h2>Experience</h2>
      <ol className="timeline">
        {experience.map((item) => (
          <li
            className="timeline-item"
            data-current={item.end === "Present" || undefined}
            key={`${item.company}-${item.role}`}
          >
            <p className="timeline-date meta">
              <time>{item.start}</time> to <time>{item.end}</time>
            </p>
            <div className="timeline-body">
              <h3>{item.role}</h3>
              <p className="timeline-org">
                {item.company}, {item.detail}
              </p>
              <p>{item.description}</p>
              <ul className="tag-list">
                {item.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Page>
  );
}
