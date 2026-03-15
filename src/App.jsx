import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Navbar } from "./components/Navbar.jsx";
import { Hero } from "./components/Hero.jsx";
import { About } from "./components/About.jsx";
import { Projects } from "./components/Projects.jsx";
import { Experience } from "./components/Experience.jsx";
import { Contact } from "./components/Contact.jsx";

// Simple loading splash
function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-ds-bg"
    >
      <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl bg-slate-900/70 shadow-glow">
        <motion.div
          className="absolute inset-2 rounded-2xl border border-cyan-400/40"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 2.2, ease: "linear" }}
        />
        <motion.div
          className="h-7 w-7 rounded-2xl bg-gradient-to-br from-cyan-400 via-indigo-400 to-fuchsia-400"
          animate={{ y: [-8, 8, -8] }}
          transition={{ repeat: Infinity, duration: 1.4, ease: "easeInOut" }}
        />
      </div>
    </motion.div>
  );
}

// Custom glow that follows the cursor
function CursorGlow() {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("pointermove", handleMove);
    return () => window.removeEventListener("pointermove", handleMove);
  }, []);

  return (
    <div className="cursor-glow">
      <motion.div
        className="cursor-glow-circle"
        animate={{ x: pos.x, y: pos.y }}
        transition={{ type: "spring", stiffness: 120, damping: 30, mass: 0.8 }}
      />
    </div>
  );
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => setIsLoading(false), 900);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-gradient-to-b from-slate-950 via-slate-950 to-slate-950 text-slate-100">
      <CursorGlow />
      <Navbar />

      <AnimatePresence>{isLoading && <LoadingScreen />}</AnimatePresence>

      <main className="relative mx-auto max-w-6xl px-4 pb-16 pt-24 md:pt-28">
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Contact />
      </main>
    </div>
  );
}

