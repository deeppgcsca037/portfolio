import { motion } from "framer-motion";

const timeline = [
  {
    type: "Experience",
    title: "Software Engineer Intern",
    place: "Texas Instruments",
    period: "Jan 2025 — July 2025",
    description:
      "Developed and integrated SCIM 2.0 APIs with OAuth2.0 for automated identity provisioning across SaaS platforms. Improved system reliability, reduced access certification time by 97%, and resolved 25+ critical issues in provisioning workflows.",
    highlight: "Java · SCIM · OAuth2 · REST APIs · IdentityIQ"
  },
  {
    type: "Project",
    title: "Doubt Buster Live",
    place: "Real-time Collaboration System",
    period: "Jan 2024",
    description:
      "Built a real-time platform with video calls, chat, whiteboard, and collaborative editor using WebRTC and Socket.io. Designed scalable backend handling 100+ concurrent users with RBAC-based secure access.",
    highlight: "React · Node.js · WebRTC · Socket.io · MongoDB"
  },
  {
    type: "Project",
    title: "ChainVault Live",
    place: "Blockchain-based dApp",
    period: "Dec 2023",
    description:
      "Developed a decentralized application securing 1000+ certificates on Ethereum blockchain with 100% immutability. Implemented smart contracts for secure validation and optimized backend performance by 40%.",
    highlight: "Solidity · Node.js · Express · MongoDB · Blockchain"
  },
  {
    type: "Education",
    title: "Master of Computer Applications",
    place: "National Institute of Technology (NIT) Jamshedpur",
    period: "2022 — 2025",
    description:
      "Focused on Data Structures, Algorithms, Operating Systems, and System Design with strong problem-solving experience (1000+ DSA problems solved across platforms).",
    highlight: "DSA · System Design · Computer Networks · OS"
  }
];

export function Experience() {
  return (
    <section id="experience" className="relative py-24">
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
              Experience
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-50 sm:text-3xl">
              Experience & education
            </h2>
          </div>
          <p className="max-w-xl text-sm text-slate-400 sm:text-[0.95rem]">
            Experience building scalable systems, real-time applications, and
            solving complex problems using strong foundations in algorithms and
            system design.
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-[18px] top-3 bottom-3 w-px bg-gradient-to-b from-cyan-500/60 via-slate-700/80 to-fuchsia-500/60 md:left-1/2" />

          <div className="space-y-8 md:space-y-10">
            {timeline.map((item, index) => {
              const isLeft = index % 2 === 0;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: index * 0.08 }}
                  className="relative flex items-stretch gap-4 md:gap-10"
                >
                  <div className="relative mt-1.5 flex h-6 w-6 items-center justify-center rounded-full border border-cyan-400/60 bg-slate-950 shadow-[0_0_25px_rgba(56,189,248,0.4)] md:mt-0 md:translate-x-0 md:self-center" />

                  <div
                    className={`glass-card border border-slate-700/70 p-5 text-sm text-slate-300 md:w-[calc(50%-40px)] ${
                      isLeft ? "md:ml-auto" : ""
                    }`}
                  >
                    <div className="mb-2 flex items-center justify-between gap-3 text-xs">
                      <span className="rounded-full bg-slate-900/80 px-2.5 py-1 text-[0.65rem] uppercase tracking-[0.18em] text-cyan-200/90">
                        {item.type}
                      </span>
                      <span className="text-slate-400">{item.period}</span>
                    </div>
                    <h3 className="text-[1.02rem] font-semibold text-slate-50">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-400">{item.place}</p>
                    <p className="mt-3 text-sm text-slate-300">
                      {item.description}
                    </p>
                    <p className="mt-3 text-xs text-cyan-200">
                      {item.highlight}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}