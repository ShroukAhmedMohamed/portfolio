import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-[#0b001a] text-white">
      <div className="max-w-6xl mx-auto">

        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-bold text-center text-purple-400"
        >
          About Me
        </motion.h2>

        {/* Subtitle */}
        <motion.h3
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl font-semibold text-center mt-6 text-gray-300"
        >
          Who is Shrouk Ahmed?
        </motion.h3>

        {/* About Text */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="
            mt-6
            p-10
            rounded-xl
            border
            border-purple-500/30
            bg-white/5
            backdrop-blur-lg
            text-gray-300
            max-w-4xl
            mx-auto
            text-center
            text-lg
          "
        >
          I am a Software Engineering student specializing in Machine Learning,
          with a strong passion for building practical, scalable, and high-impact
          AI solutions. I focus on designing end-to-end machine learning pipelines
          that are production-ready and optimized for real-world applications.
          Beyond model development, I emphasize performance validation, system
          optimization, and deployment strategies to ensure solutions deliver
          measurable value. By combining analytical thinking, technical expertise,
          and continuous learning, I transform data into impactful insights and
          intelligent systems.
        </motion.div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-10 mt-16">
          {[
            {
              title: "ML Engineer",
              desc: "Building intelligent models and data-driven solutions."
            },
            {
              title: "Problem Solver",
              desc: "Turning complex challenges into practical solutions."
            },
            {
              title: "Data Enthusiast",
              desc: "Exploring data to uncover meaningful insights."
            }
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="
                bg-white/5
                backdrop-blur-xl
                border
                border-white/10
                rounded-2xl
                p-10
                text-center
                hover:scale-105
                transition-all
                duration-300
                hover:shadow-purple-500/40
              "
            >
              <h3 className="text-2xl font-semibold text-purple-400 mb-4">
                {item.title}
              </h3>
              <p className="text-lg text-gray-300">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}