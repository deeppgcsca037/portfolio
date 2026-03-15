import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { HeroScene } from "./three/HeroScene.jsx";
import { useScrollProgress } from "../hooks/useScrollProgress.js";

const roles = [
  "Building scalable real-time applications with WebRTC & Socket.io",
  "Developing secure APIs with OAuth2, SCIM & RBAC",
  "Designing enterprise-grade backend systems using Java",
  "Optimizing backend performance & system scalability",
  "Crafting modern UIs with React, Next.js & Tailwind"
];

// Simple typing effect for the tagline text
function useTypingEffect(strings, typingSpeed = 40, pause = 1400) {
  const [index, setIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    const current = strings[index % strings.length];
    let charIndex = 0;

    const typeInterval = setInterval(() => {
      charIndex += 1;
      setDisplayed(current.slice(0, charIndex));

      if (charIndex === current.length) {
        clearInterval(typeInterval);
        setTimeout(() => {
          // Reset for next string
          setDisplayed("");
          setIndex((prev) => (prev + 1) % strings.length);
        }, pause);
      }
    }, typingSpeed);

    return () => clearInterval(typeInterval);
  }, [index, strings, typingSpeed, pause]);

    return displayed;
}

export function Hero() {
  const typedText = useTypingEffect(roles);
  const scrollProgress = useScrollProgress();

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      <HeroScene scrollProgress={scrollProgress} />
      <div className="gradient-blob -left-40 -top-40 h-[460px] w-[460px]" />
      <div className="gradient-blob bottom-0 right-[-10%] h-[520px] w-[520px]" />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center gap-10 px-4 pt-24 md:flex-row md:items-end md:pt-32">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="flex-1 space-y-6"
        >
         <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/90">
         {/* Software Engineer · Computer Science and Engineering @ NIT Jamshedpur */}
</p>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-50 sm:text-5xl lg:text-6xl">
            Hi, I&apos;m <span className="gradient-text">Deep Sen</span>.
            <br />
            Software Engineer
          </h1>

          <div className="max-w-xl space-y-3 text-sm text-slate-300 sm:text-base">
  <p className="flex items-center gap-2">
    <span className="inline-flex h-2 w-2 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_18px_rgba(16,185,129,0.9)]" />
    <span className="font-medium text-slate-200">
      Computer Science and Engineering Student at NIT Jamshedpur · Ex-Texas Instruments Intern
    </span>
  </p>

  <p className="text-slate-400">
    Full Stack Developer with experience in building scalable systems,
    real-time applications, and secure identity solutions. I focus on
    performance, reliability, and clean architecture.
  </p>

  <p className="text-cyan-200">
    {typedText}
    <span className="ml-1 inline-block h-4 w-[2px] animate-pulse bg-cyan-300 align-middle" />
  </p>
</div>

          <div className="flex flex-wrap gap-3 pt-2">
            <motion.button
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                document
                  .getElementById("projects")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="rounded-full bg-cyan-500/90 px-6 py-2.5 text-sm font-semibold text-slate-950 shadow-glow transition hover:bg-cyan-400"
            >
              View Projects
            </motion.button>
            <motion.button
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="rounded-full border border-cyan-400/50 bg-slate-900/50 px-6 py-2.5 text-sm font-semibold text-cyan-200 shadow-[0_0_25px_rgba(15,23,42,0.8)] backdrop-blur-xl transition hover:border-cyan-300 hover:text-cyan-100"
            >
              Contact Me
            </motion.button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.1, duration: 1, ease: "easeOut" }}
          className="pointer-events-none relative mt-6 flex-1 md:mt-0"
        >
          <div className="absolute -inset-10 rounded-[2.5rem] bg-gradient-to-br from-cyan-500/30 via-fuchsia-500/20 to-amber-400/25 opacity-70 blur-3xl" />
          <div className="relative glass-card border border-slate-700/60 p-6 shadow-glow">
            <div className="mb-4 flex items-center justify-between text-xs text-slate-400">
              <span className="flex items-center gap-1.5">
                <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                Available for opportunities
              </span>
              <span className="rounded-full bg-slate-900/60 px-3 py-1 text-[0.65rem] uppercase tracking-[0.18em]">
              Java · DSA · System Design · PostgreSQL
              </span>
            </div>
            <div className="space-y-4 text-sm text-slate-300">
  <p>
    • Built real-time collaboration platform with video calls, chat,
    whiteboard & screen sharing using WebRTC.
  </p>

  <p className="text-slate-400">
    • Developed SCIM 2.0 APIs with OAuth2 at Texas Instruments,
    improving identity automation & compliance.
  </p>

  <p className="text-slate-400">
    • Solved 1000+ DSA problems · CodeChef 3★ · Global Rank 133.
  </p>
</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

