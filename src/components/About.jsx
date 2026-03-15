import { motion } from "framer-motion";
import { TiltCard } from "./ui/TiltCard.jsx";

const skills = [
  { name: "Data Structures & Algorithms", level: 92 },
  { name: "Java / C++", level: 88 },
  { name: "System Design", level: 85 },
  { name: "Backend (Node.js, Express)", level: 86 },
  { name: "Databases (PostgreSQL, MongoDB)", level: 84 }
];

export function About() {
  return (
    <section id="about" className="relative py-24">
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
              About
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-50 sm:text-3xl">
              A bit about me
            </h2>
          </div>
          <p className="max-w-xl text-sm text-slate-400 sm:text-[0.95rem]">
            I&apos;m a Computer Science student with a strong foundation in Data
            Structures, Algorithms, and system design. I enjoy solving complex
            problems and building scalable systems that perform efficiently under
            real-world constraints.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="relative"
          >
            <TiltCard className="glass-card relative overflow-hidden border border-slate-700/70 p-6 transition-shadow duration-300 hover:shadow-glow">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.28),transparent_55%)] opacity-70" />
              <div className="relative space-y-3 text-sm text-slate-300">
                <p>
                  I have solved 1000+ problems across platforms like LeetCode,
                  CodeChef, and Codeforces, building a strong foundation in
                  problem-solving and algorithmic thinking.
                </p>
                <p className="text-slate-400">
                  I enjoy working on real-world systems involving backend
                  architecture, real-time communication, and performance
                  optimization — focusing on scalability, reliability, and clean
                  design.
                </p>
              </div>
            </TiltCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="space-y-4"
          >
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                className="glass-card border border-slate-700/70 p-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.5,
                  delay: 0.1 + index * 0.06,
                  ease: "easeOut"
                }}
              >
                <div className="flex items-center justify-between text-xs text-slate-300">
                  <span>{skill.name}</span>
                  <span className="text-slate-400">{skill.level}%</span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-800/80">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-indigo-400 to-fuchsia-400 shadow-glow"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}