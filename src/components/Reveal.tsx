"use client";
import { motion } from "framer-motion";

export default function Reveal({
  children, delay = 0, className = "", immediate = false,
}: { children: React.ReactNode; delay?: number; className?: string; immediate?: boolean }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      {...(immediate
        ? { animate: { opacity: 1, y: 0 } }
        : { whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-60px" } })}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
