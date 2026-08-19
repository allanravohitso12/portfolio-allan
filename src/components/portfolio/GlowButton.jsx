import React, { useRef } from "react";
import { motion } from "framer-motion";

export default function GlowButton({ children, href, onClick, variant = "primary", className = "", ...props }) {
  const btnRef = useRef(null);

  const handleMouseMove = (e) => {
    const rect = btnRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    btnRef.current.style.setProperty("--glow-x", `${x}px`);
    btnRef.current.style.setProperty("--glow-y", `${y}px`);
  };

  const baseClasses = variant === "primary"
    ? "bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] text-white shadow-lg shadow-[#3B82F6]/20"
    : "glass-card text-foreground border border-transparent hover:border-[#3B82F6]/10";

  const Tag = href ? "a" : "button";
  const baseProps = href ? { href } : { onClick };
  const combinedProps = { ...baseProps, ...props };

  return (
    <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
      <Tag
        ref={btnRef}
        {...combinedProps}
        onMouseMove={handleMouseMove}
        className={`relative overflow-hidden inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 ${baseClasses} ${className}`}
        style={{ isolation: "isolate" }}
      >
        {/* Glow follow */}
        <span
          className="absolute w-40 h-40 rounded-full opacity-0 group-hover:opacity-50 transition-opacity duration-500 pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(255,255,255,0.35), transparent 70%)",
            left: "var(--glow-x, 50%)",
            top: "var(--glow-y, 50%)",
            transform: "translate(-50%, -50%)",
          }}
        />
        {/* Light sweep */}
        <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none" />
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </Tag>
    </motion.div>
  );
}
