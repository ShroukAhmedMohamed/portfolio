import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";

export default function Projects() {
  const projects = [
    {
      title: "Student Academic Performance Prediction",
      description:
        "Developed a fully automated pipeline machine learning model to predict student academic performance using classification techniques and data-driven insights, leveraging historical and behavioral data to identify performance patterns and generate predictive outcomes.",
      languages: ["Python", "Pandas", "Scikit-Learn"],
      github: "https://github.com/ShroukAhmedMohamed/Student-Academic-Performance-Prediction.git",
    },
    {
      title: "Titanic Passenger Survival Prediction",
      description:
        "Built an end-to-end ML pipeline to predict passenger survival on the Titanic dataset using data preprocessing, feature engineering, and classification modeling for data-driven insights.",
      languages: ["Python", "Pandas", "Scikit-Learn"],
      github: "https://github.com/ShroukAhmedMohamed/Titanic-Passenger-Survival-Prediction.git",
    },
  ];

  return (
    <section  id="projects" className="py-24 px-6 bg-[#0f0024]">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16">
          My Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="bg-white/5 backdrop-blur-xl border border-white/10 
              rounded-2xl p-6 hover:scale-105 transition-all duration-300"
            >
              {/* Title */}
              <h3 className="text-xl font-semibold text-purple-400">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-gray-300 mt-3">
                {project.description}
              </p>

              {/* Language Badges */}
              <div className="mt-4 flex gap-3 justify-center flex-wrap">
                {project.languages.map((lang) => (
                  <span
                    key={lang}
                    className="px-4 py-1 bg-purple-600/20 text-purple-300 rounded-full text-sm"
                  >
                    {lang}
                  </span>
                ))}
              </div>

              {/* GitHub Button */}
              <a
                href={project.github}
                target="_blank"
                className="mt-6 inline-flex items-center gap-2 px-6 py-2 bg-purple-600 rounded-lg 
                hover:bg-purple-500 transition"
              >
                <FaGithub />
                 GitHub
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}