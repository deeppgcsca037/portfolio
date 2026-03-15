import { motion } from "framer-motion";
import { TiltCard } from "./ui/TiltCard.jsx";

const projects = [
  {
    title: "Doubt Buster Live",
    description:
      "A real-time collaboration platform supporting video calls, screen sharing, whiteboard, messaging, and collaborative editing using WebRTC and WebSockets. Designed to handle 100+ concurrent users with secure RBAC-based access control and optimized backend performance.",
    tech: ["React", "Next.js", "Node.js", "Express", "MongoDB", "WebRTC", "Socket.io"],
    github: "https://github.com/Deepsen7744/doubtSolving",
    live: "https://doubt-buster.vercel.app/"
  },
  {
    title: "ChainVault Live",
    description:
      "A decentralized application (dApp) securing 1000+ certificates on the Ethereum blockchain with 100% immutability. Built 20+ smart contracts for cryptographic validation and access control, ensuring tamper-proof document storage and decentralized verification.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Solidity", "Ganache", "MetaMask"],
    github: "https://github.com/",
    live: "https://chain-vault-five.vercel.app/"
  },
  {
    title: "Identity & Access Automation System",
    description:
      "Developed SCIM 2.0 APIs integrated with OAuth2.0 for automated identity provisioning across SaaS platforms at Texas Instruments. Improved system reliability, reduced certification time by 97%, and enhanced access governance with custom workflows.",
    tech: ["Java", "SQL", "REST APIs", "OAuth2", "SCIM", "LDAP", "IdentityIQ"],
    github: "https://github.com/",
    live: "https://"
  }
];

export function Projects() {
  return (
    <section id="projects" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.7 }}
          className="mb-10 flex items-end justify-between gap-8"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-300/90">
              Projects
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-50 sm:text-3xl">
              Selected work
            </h2>
          </div>
          <p className="max-w-xl text-sm text-slate-400 sm:text-[0.95rem]">
            Projects focused on scalable systems, real-time communication,
            backend architecture, and performance optimization under real-world
            constraints.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className="group"
            >
              <TiltCard className="glass-card flex h-full flex-col border border-slate-700/70 p-5 transition-shadow duration-300 group-hover:shadow-glow">
                <div className="mb-4 flex items-center justify-between gap-2">
                  <h3 className="text-[1.05rem] font-semibold text-slate-50">
                    {project.title}
                  </h3>
                  <span className="rounded-full bg-slate-900/70 px-2.5 py-1 text-[0.65rem] uppercase tracking-[0.18em] text-cyan-200/90">
                    {index + 1 < 10 ? `0${index + 1}` : index + 1}
                  </span>
                </div>
                <p className="mb-4 text-sm text-slate-400">{project.description}</p>
                <div className="mb-4 flex flex-wrap gap-1.5 text-[0.7rem] text-cyan-200">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-slate-900/70 px-2.5 py-1 text-[0.7rem]"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex items-center gap-3 pt-1 text-xs">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-slate-300 transition hover:text-cyan-300"
                  >
                    <span>GitHub</span>
                    <span className="text-[0.7rem]">↗</span>
                  </a>
                  <span className="h-1 w-1 rounded-full bg-slate-600" />
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-slate-300 transition hover:text-cyan-300"
                  >
                    <span>Live</span>
                    <span className="text-[0.7rem]">↗</span>
                  </a>
                </div>
              </TiltCard>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}