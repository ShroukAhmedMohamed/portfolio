import { motion } from "framer-motion";
import {
  FaPython,
  FaReact,
  FaGitAlt,
  FaGithub,
  FaJava,
  FaHtml5,
  FaCss3Alt,
  FaMicrochip,
  FaRobot
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiJavascript,
  SiCplusplus,
  SiR,
  SiTensorflow,
  SiDotnet,
  SiMysql
} from "react-icons/si";

const skills = [
  { name: "Machine Learning", icon: SiTensorflow },
  { name: "Python", icon: FaPython },
  { name: "React", icon: FaReact },
  { name: "Tailwind", icon: SiTailwindcss },
  { name: "JavaScript", icon: SiJavascript },
  { name: "C++", icon: SiCplusplus },
  { name: "C#", icon: SiDotnet },
  { name: "SQL", icon: SiMysql },
  { name: "AI", icon: FaRobot },
  { name: "Git", icon: FaGitAlt },
  { name: "GitHub", icon: FaGithub },
  { name: "Java", icon: FaJava },
  { name: "Embedded", icon: FaMicrochip },
  { name: "R", icon: SiR },
  { name: "HTML", icon: FaHtml5 },
  { name: "CSS", icon: FaCss3Alt }
];

export default function Skills() {
  return (
    <section className="py-24 bg-[#0b001a] text-white overflow-hidden">
      <div className="max-w-6xl mx-auto">

        {/* Section title */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl text-center mb-25 text-purple-400 font-semibold"
        >
          Technical Skills
        </motion.h2>

        {/* Marquee container (fast scroll + pause on hover) */}
        <div
          className="
            flex whitespace-nowrap
            animate-marquee-fast
            hover:pause-marquee
          "
        >
          {[...skills, ...skills].map((skill, index) => {
            const Icon = skill.icon;

            return (
              <motion.div
                key={index}
                className="mx-8 flex flex-col items-center"
                whileHover={{ scale: 1.25 }}
              >
                {/* Icon */}
                {Icon ? (
                  <Icon
                    className="
                      text-6xl
                      text-gray-500
                      transition-all duration-300
                      hover:text-[#c084fc]
                      hover:drop-shadow(0 0 14px #c084fc)
                    "
                  />
                ) : (
                  <div className="w-14 h-14 bg-gray-700 rounded-lg" />
                )}

                {/* Skill name */}
                <span className="mt-3 text-base text-gray-400">
                  {skill.name}
                </span>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}