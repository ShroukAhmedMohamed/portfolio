import { motion } from "framer-motion";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" }
  ];

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-white/5 border-b border-white/10"
    >
      <div className="w-full flex items-center justify-between px-6 py-4">

        {/* Logo */}
        <h1
          className="text-2xl font-semibold tracking-wide text-purple-400"
          style={{ fontFamily: "Yellowtail, cursive" }}
        >
          Shrouk Ahmed
        </h1>

        {/* Desktop Links */}
        <ul className="hidden md:flex gap-10 text-gray-300">
          {links.map((item) => (
            <li key={item.label} className="relative group">
              <a href={item.href} className="hover:text-purple-400 transition">
                {item.label}
              </a>
              <span className="
                absolute left-0 bottom-0 w-0 h-[2px]
                bg-purple-400
                group-hover:w-full
                transition-all duration-300
              " />
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(true)}
          className="md:hidden text-purple-400 text-2xl"
        >
          ☰
        </button>
      </div>

      {/* Drawer Menu (Right Side - Full Purple Background) */}
      {open && (
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ duration: 0.4 }}
          className="
            fixed top-0 right-0 h-full w-72
            bg-purple-400
            text-white
            shadow-2xl
            z-50
          "
        >
          {/* Close Button */}
          <button
            onClick={() => setOpen(false)}
            className="absolute top-4 right-4 text-white text-3xl"
          >
            ✕
          </button>

          <div className="flex flex-col items-start px-6 pt-20 space-y-4">
            {links.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="
                  text-lg
                  w-full
                  bg-purple-500
                  px-4 py-2
                  rounded-lg
                  shadow-md
                  hover:bg-purple-600
                  transition
                "
              >
                {item.label}
              </a>
            ))}
          </div>
        </motion.div>
      )}

      {/* Overlay (click outside to close) */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/40 z-40"
        />
      )}
    </motion.nav>
  );
}