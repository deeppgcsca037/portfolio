import { motion } from "framer-motion";

const navItems = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" }
];

export function Navbar() {
  const handleScroll = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-40"
    >
      <div className="mx-auto max-w-6xl px-4 pt-4 pb-3">
        <div className="glass-card flex items-center justify-between px-4 py-2.5">
          <button
            className="flex items-center gap-2"
            onClick={() => handleScroll("hero")}
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-900/70 shadow-glow">
              <span className="text-lg font-semibold text-cyan-300">D</span>
            </div>
            <div className="text-left">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                Portfolio
              </p>
              <p className="text-sm font-medium text-slate-100">Deep Sen</p>
            </div>
          </button>

          <nav className="hidden gap-6 text-sm font-medium text-slate-300 md:flex">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleScroll(item.id)}
                className="relative transition-colors hover:text-cyan-300"
              >
                <span>{item.label}</span>
                <span className="absolute inset-x-0 -bottom-1 h-px scale-x-0 bg-gradient-to-r from-cyan-400 via-indigo-400 to-fuchsia-400 transition-transform duration-200 group-hover:scale-x-100" />
              </button>
            ))}
          </nav>

          <button
            onClick={() => handleScroll("contact")}
            className="hidden rounded-full bg-cyan-500/90 px-4 py-1.5 text-xs font-semibold text-slate-950 shadow-glow transition hover:bg-cyan-400 md:inline-flex"
          >
            Let&apos;s talk
          </button>
        </div>
      </div>
    </motion.header>
  );
}

