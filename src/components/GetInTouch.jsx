import { motion } from "framer-motion";
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";

const socialLinks = [
  {
    icon: FaLinkedin,
    url: "https://www.linkedin.com/in/shrouk-ahmad-63ba02287",
    label: "LinkedIn"
  },
  {
    icon: FaGithub,
    url: "https://github.com/ShroukAhmedMohamed",
    label: "GitHub"
  },
  {
    icon: FaEnvelope,
    url: "mailto:shroukahmad33@gmail.com",
    label: "Email"
  }
];

export default function GetInTouch() {
  return (
    <section id="getintouch" className="bg-[#0b001a] text-white px-6 py-24">

      <div className="max-w-6xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >

          <div className="text-center md:text-left">
            <h2 className="text-5xl md:text-8xl font-bold text-white ">
              Get in
            </h2>

            <h2 className="text-5xl md:text-8xl font-bold text-purple-400 leading-none ">
              touch
            </h2>
          </div>

          <p className="mt-10 text-lg md:text-3xl text-gray-300 leading-relaxed max-w-3xl mx-auto md:mx-0 text-center md:text-left">
            I’m very approachable and would love to speak to you. Feel free to call, send me an email.
            <br />
            Follow me on social media or simply complete the enquiry form.
          </p>

          {/* Social Cards (Mobile Friendly) */}
          <div className="flex flex-wrap justify-center gap-6 mt-16">

            {socialLinks.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={index}
                  className="
                    w-32 h-32
                    bg-purple-600
                    rounded-xl
                    flex flex-col items-center justify-center
                    shadow-lg
                    transition-all duration-300
                    hover:shadow-[0_0_25px_rgba(168,85,247,0.8)]
                    hover:scale-105
                  "
                >
                  <Icon className="text-4xl mb-2" />
                  <span className="text-sm">{item.label}</span>

                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      mt-3
                      px-4 py-2
                      rounded-lg
                      text-xs
                      bg-purple-500
                      transition-all
                      hover:bg-purple-400
                      hover:shadow-[0_0_20px_rgba(168,85,247,1)]
                    "
                  >
                    Welcome✨
                  </a>
                </motion.div>
              );
            })}

          </div>

        </motion.div>

      </div>

    </section>
  );
}