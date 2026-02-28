import { motion } from "framer-motion";

const stars = Array.from({ length: 35 });
const shootingStars = Array.from({ length: 5 });

export default function Contact() {
  return (
    <section id="contact" className="relative py-28 px-6 bg-[#0b001a] overflow-hidden">

      {/* النجوم */}
      {stars.map((_, i) => (
        <motion.span
          key={`star-${i}`}
          className="absolute text-purple-300 text-xs"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{
            opacity: [0.2, 1, 0.3],
            scale: [0.5, 1.2, 0.7],
            rotate: [0, 20, -20, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 2 + Math.random() * 3,
            ease: "easeInOut",
          }}
        >
          ✦
        </motion.span>
      ))}

      {/* الشهب */}
      {shootingStars.map((_, i) => (
        <motion.div
          key={`shoot-${i}`}
          className="
            absolute
            w-1 h-1
            bg-purple-300
            rounded-full
            shadow-[0_0_10px_rgba(168,85,247,0.9)]
          "
          style={{
            top: `${Math.random() * 60}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{
            x: [0, 200],
            y: [0, 80],
            opacity: [1, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 2.5 + Math.random() * 3,
            delay: Math.random() * 4,
            ease: "easeOut",
          }}
        />
      ))}

      {/* glow خلفي */}
      <div className="
          absolute inset-0
          bg-purple-600/10
          blur-[140px]
          opacity-50
      "></div>

      <div className="max-w-4xl mx-auto relative z-10">

        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-bold text-center mb-12 text-white"
        >
          Contact Me
        </motion.h2>

        {/* فورم Formspree */}
        <form
          action="https://formspree.io/f/mgolqznj"
          method="POST"
          className="
            bg-purple-600/10
            backdrop-blur-xl
            border border-purple-500/30
            rounded-2xl
            p-8
            shadow-[0_0_30px_rgba(168,85,247,0.25)]
          "
        >

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            className="
              w-full p-3 rounded-lg
              bg-transparent
              border border-purple-400/40
              mb-4
              text-white
            "
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            className="
              w-full p-3 rounded-lg
              bg-transparent
              border border-purple-400/40
              mb-4
              text-white
            "
            required
          />

          <textarea
            name="message"
            placeholder="Your Message"
            className="
              w-full p-3 rounded-lg
              bg-transparent
              border border-purple-400/40
              mb-4
              text-white
            "
            required
          ></textarea>

          <button
            type="submit"
            className="
              px-6 py-3
              bg-purple-600
              rounded-lg
              hover:bg-purple-500
              transition-all
              shadow-[0_0_14px_rgba(168,85,247,0.7)]
              hover:shadow-[0_0_28px_rgba(168,85,247,1)]
            "
          >
            Send Message
          </button>

        </form>

        {/* الحقوق - مناسب للموبايل */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-10 text-gray-400 text-xs md:text-sm "
        >
          © 2026 Shrouk Ahmed. All rights reserved.
        </motion.div>

      </div>
    </section>
  );
}