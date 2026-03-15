import { motion } from "framer-motion";
import { useState } from "react";

export function Contact() {
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("Thanks for reaching out! I’ll get back to you soon.");
  };

  return (
    <section id="contact" className="relative py-24">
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
              Contact
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-50 sm:text-3xl">
              Let&apos;s build something
            </h2>
          </div>
          <p className="max-w-xl text-sm text-slate-400 sm:text-[0.95rem]">
            Whether it&apos;s an internship, a collaboration, or just a quick
            chat about frontend and CS, my inbox is always open.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="glass-card border border-slate-700/70 p-6"
          >
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-1.5 text-sm">
                <label htmlFor="name" className="text-xs text-slate-300">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  placeholder="Your name"
                  className="w-full rounded-xl border border-slate-700/80 bg-slate-900/60 px-3 py-2 text-sm text-slate-100 outline-none ring-0 transition placeholder:text-slate-500 focus:border-cyan-400/80 focus:ring-2 focus:ring-cyan-500/40"
                />
              </div>
              <div className="space-y-1.5 text-sm">
                <label htmlFor="email" className="text-xs text-slate-300">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-slate-700/80 bg-slate-900/60 px-3 py-2 text-sm text-slate-100 outline-none ring-0 transition placeholder:text-slate-500 focus:border-cyan-400/80 focus:ring-2 focus:ring-cyan-500/40"
                />
              </div>
            </div>
            <div className="mt-4 space-y-1.5 text-sm">
              <label htmlFor="message" className="text-xs text-slate-300">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                placeholder="Tell me a bit about what you have in mind..."
                className="w-full resize-none rounded-xl border border-slate-700/80 bg-slate-900/60 px-3 py-2 text-sm text-slate-100 outline-none ring-0 transition placeholder:text-slate-500 focus:border-cyan-400/80 focus:ring-2 focus:ring-cyan-500/40"
              />
            </div>

            <div className="mt-5 flex items-center justify-between gap-4">
              <motion.button
                type="submit"
                whileHover={{ y: -2, scale: 1.01 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center rounded-full bg-cyan-500/90 px-6 py-2.5 text-sm font-semibold text-slate-950 shadow-glow transition hover:bg-cyan-400"
              >
                Send message
              </motion.button>
              {status && (
                <p className="text-xs text-emerald-300/90">{status}</p>
              )}
            </div>
          </motion.form>

          <motion.aside
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="glass-card flex flex-col justify-between border border-slate-700/70 p-6 text-sm text-slate-300"
          >
            <div>
              <p className="text-xs uppercase tracking-[0.23em] text-cyan-300/90">
                Connect
              </p>
              <p className="mt-2 text-sm text-slate-300">
                Prefer reaching out directly? You can also find me here:
              </p>
              <div className="mt-4 space-y-2 text-sm">
                <a
                  href="https://www.linkedin.com/in/deep7sen/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-xl border border-slate-700/80 bg-slate-900/60 px-3 py-2 text-slate-200 transition hover:border-cyan-400/70 hover:text-cyan-200"
                >
                  <span>LinkedIn</span>
                  <span className="text-[0.7rem]">↗</span>
                </a>
                <a
                  href="https://github.com/Deepsen7744"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-xl border border-slate-700/80 bg-slate-900/60 px-3 py-2 text-slate-200 transition hover:border-cyan-400/70 hover:text-cyan-200"
                >
                  <span>GitHub</span>
                  <span className="text-[0.7rem]">↗</span>
                </a>
              </div>
            </div>

            <p className="mt-6 text-xs text-slate-500">
              I usually respond within a day. Looking forward to hearing what you
              want to build.
            </p>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}

