import Page from "../components/Page.jsx";
import Rack from "../components/Rack.jsx";
import Cmd from "../components/Cmd.jsx";

// EDIT ME: add a repoUrl to any entry to show a "View source" link.
const projects = [
  {
    name: "Poletti Pump Service",
    url: "https://polettipumpservice.com",
    description:
      "Marketing site and service-inquiry form for a local pump and well service company.",
    stack: ["Node.js", "Express", "Nodemailer"],
    repoUrl: null
  },
  {
    name: "Car Maintenance Log",
    description:
      "Self-hosted vehicle maintenance tracker that reads live from Google Sheets and works out when maintenance is next due.",
    stack: ["React", "Vite", "Express"],
    repoUrl: null
  }
];

// Physical machines, top of the rack to the bottom. Source: Obsidian vault
// (Homelab/homelab-infrastructure, device-naming-scheme, ollama-server),
// updated 2026-12-08. Hostnames are shown only where the name is in use.
// The marshal nodes are physical Dell OptiPlex machines (confirmed by Ross).
const controlPlane = ["marshal-01", "marshal-02", "marshal-03"].map((host) => ({
  name: "Dell OptiPlex",
  kind: "Debian",
  height: 1,
  runs: [{ host, what: "K3s control plane" }]
}));

const rackUnits = [
  ...controlPlane,
  {
    name: "Proxmox host",
    kind: "Hypervisor for network VMs",
    height: 2,
    runs: [
      { what: "pfSense firewall, segmented VLANs" },
      { host: "pony-express", what: "Cloudflare Tunnel" },
      { host: "lookout", what: "LibreNMS monitoring" }
    ]
  },
  {
    name: "GPU server",
    kind: "Proxmox, RTX 3070 Ti passed through",
    height: 2,
    runs: [{ host: "doc", what: "Ollama and Open WebUI for local models" }]
  },
  {
    name: "Unraid NAS",
    kind: "Storage and extra compute",
    height: 3,
    runs: [
      { host: "deputy-04, 05", what: "K3s workers" },
      { what: "File and photo storage" }
    ]
  }
];

const clusterApps = [
  "This site",
  "polettipumpservice.com",
  "Car maintenance log",
  "samuelpsmith.us",
  "Immich photo backup",
  "n8n automation"
];

const clusterPlatform = [
  "Flux for GitOps",
  "Keel for image updates",
  "SOPS and age for secrets",
  "Traefik and MetalLB",
  "Longhorn storage",
  "cert-manager",
  "Rancher"
];

// The real path from a commit to a running pod. In order, so numbered.
const pipeline = [
  {
    title: "Push",
    body: "Work lands on the staging branch first. Production only moves when staging is merged into main."
  },
  {
    title: "Build",
    body: "Each merge builds a container image and pushes it to GitHub Container Registry."
  },
  {
    title: "Roll out",
    body: "Keel watches the registry. When a new image appears, it updates the running Deployment."
  },
  {
    title: "Reconcile",
    body: "Flux pulls a private config repo about once a minute and makes the cluster match it. Secrets in that repo are encrypted with SOPS and age, and only the cluster can decrypt them."
  },
  {
    title: "Serve",
    body: "Traffic reaches the cluster through an outbound-only Cloudflare Tunnel, so no ports are open at home. The firewall keeps internet-facing machines away from everything else."
  }
];

function ProjectRow({ project }) {
  return (
    <article className="project-row">
      <h3>
        {project.url ? (
          <a href={project.url} target="_blank" rel="noreferrer">
            {project.name}
          </a>
        ) : (
          project.name
        )}
      </h3>
      <p>{project.description}</p>
      <ul className="tag-list">
        {project.stack.map((tech) => (
          <li key={tech}>{tech}</li>
        ))}
      </ul>
      {project.repoUrl ? (
        <a className="text-link" href={project.repoUrl} target="_blank" rel="noreferrer">
          View source
        </a>
      ) : null}
    </article>
  );
}

export default function Projects() {
  return (
    <Page>
      <h2>Projects</h2>
      <div className="project-list">
        {projects.map((project) => (
          <ProjectRow key={project.name} project={project} />
        ))}
      </div>

      <section className="homelab" aria-labelledby="homelab-title">
        <h2 id="homelab-title">Homelab</h2>
        <p className="page-intro">
          Everything I build, including this site, runs on hardware at home: a
          five-node K3s cluster made of three Dell OptiPlex machines and two
          workers on the NAS, plus a Proxmox host for the network and a GPU server
          for local AI models.
        </p>

        <div className="homelab-grid">
          <div>
            <Cmd className="rack-cmd">kubectl get nodes</Cmd>
            <Rack units={rackUnits} />
          </div>

          <div className="cluster-list">
            <h3>On the cluster</h3>
            <h4 className="meta">Apps</h4>
            <ul>
              {clusterApps.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <h4 className="meta">Platform</h4>
            <ul>
              {clusterPlatform.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <h3 className="subsection-heading">How a change reaches production</h3>
        <ol className="pipeline">
          {pipeline.map((step, index) => (
            <li key={step.title}>
              <span className="pipeline-num" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h4>{step.title}</h4>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </section>
    </Page>
  );
}
