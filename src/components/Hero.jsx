import { motion } from "framer-motion";
import { FaDownload } from "react-icons/fa";
import CanvasBackground from "./CanvasBackground";
import myImage from "../assets/me.png";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#0b001a] text-white"
    >
      <CanvasBackground />

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-16 md:gap-20 px-6 md:px-12 py-20">

        {/* IMAGE SECTION */}
        <motion.div
          initial={{ scale: 0.85 }}
          animate={{ scale: 1 }}
          className="order-1 md:order-2 relative flex flex-col items-center md:items-start md:-translate-x-70"
        >
          {/* glowing circle */}
          <motion.div
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ repeat: Infinity, duration: 4 }}
            className="
              absolute
              w-[220px] h-[220px]
              md:w-[400px] md:h-[400px]
              bg-purple-500
              rounded-full
              shadow-[0_0_120px_rgba(147,51,234,0.7)]
              md:-translate-x-10
            "
          />

          <img
            src={myImage}
            alt="Me"
            loading="lazy"
            className="relative z-10 w-52 md:w-70 h-auto object-cover"
          />

          {/* left badge */}
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 4 }}
            className="
              absolute
              -left-10 md:left-[-110px]  
              top-6
              w-28 md:w-40
              h-10 md:h-13
              text-xs md:text-sm
              border border-gray-500
              rounded-3xl
              flex items-center justify-center
              bg-gray-400
            "
          >
            Software Engineer
          </motion.div>

          {/* right badge */}
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 4 }}
            className="
              absolute
              -right-10 md:right-[-160px]
              top-24
              w-28 md:w-40
              h-10 md:h-13
              text-xs md:text-sm
              border border-purple-900
              rounded-3xl
              flex items-center justify-center
              bg-purple-500
            "
          >
            Machine Learning
          </motion.div>

        </motion.div>

        {/* TEXT SECTION */}
        <motion.div
          initial={{ opacity: 0, y: 70 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="order-2 md:order-1 w-full md:w-1/2"
        >
          {/* Desktop layout */}
          <div className="hidden md:block text-left">
            <h1 className="text-7xl font-bold">
              Hello I Am <span className="text-purple-400">Shrouk Ahmed</span>
            </h1>

            <p className="mt-2 text-3xl font-medium">
              Software Engineering || Machine Learning
            </p>

            <p className="mt-6 text-3xl font-medium">
              believes data tells the real story
            </p>

            {/* behavior + glowing lines (under behavior only) */}
            <p className="mt-4 text-3xl font-medium relative inline-block">
              by its{" "}
              <span className="relative inline-block text-purple-400 drop-shadow-[0_0_18px_rgba(168,85,247,1)]">
                behavior

                <motion.span
                  className="absolute left-0 -bottom-1 h-[2px] w-full bg-purple-400 shadow-[0_0_18px_rgba(168,85,247,1)]"
                  animate={{ x: [-6, 6, -6] }}
                  transition={{ repeat: Infinity, duration: 2.8, ease: "easeInOut" }}
                />

                <motion.span
                  className="absolute left-0 -bottom-3 h-[2px] w-full bg-purple-400 shadow-[0_0_14px_rgba(168,85,247,0.9)]"
                  animate={{ x: [6, -6, 6] }}
                  transition={{ repeat: Infinity, duration: 2.8, ease: "easeInOut" }}
                />
              </span>
            </p>

            <p className="mt-4 text-2xl font-medium">
              Because if you don’t understand the data, how can you trust the model
            </p>

            {/* Download on Desktop */}
            <div className="md:absolute md:-bottom-30 md:left-11 z-20 flex justify-center w-full md:w-auto mt-6">
              <a
                href="https://drive.google.com/file/d/1LljEgUMI7WbV2dyvV3Kbnvjj9fMbYvWz/view"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  px-8 py-3
                  bg-purple-600
                  rounded-xl
                  border border-purple-500
                  shadow-[0_0_20px_rgba(168,85,247,0.6)]
                  transition-all duration-300
                  hover:scale-105
                  hover:bg-purple-500
                  hover:shadow-[0_0_40px_rgba(168,85,247,1)]
                  text-lg font-semibold
                "
              >
                Download My CV
              </a>
            </div>
          </div>

          {/* Mobile layout */}
          <div className="md:hidden text-center">
            <h1 className="text-4xl font-bold">
              Hello I Am <span className="text-purple-400">Shrouk Ahmed</span>
            </h1>

            <p className="mt-4 text-xl font-medium">
              Software Engineering || Machine Learning
            </p>

            <p className="mt-4 text-lg font-medium">
              believes data tells the real story
            </p>

            {/* behavior + glowing lines mobile */}
            <p className="mt-4 text-lg font-medium relative inline-block">
              by its{" "}
              <span className="relative inline-block text-purple-400 drop-shadow-[0_0_18px_rgba(168,85,247,1)]">
                behavior

                <motion.span
                  className="absolute left-0 -bottom-1 h-[2px] w-full bg-purple-400 shadow-[0_0_18px_rgba(168,85,247,1)]"
                  animate={{ x: [-8, 8, -8] }}
                  transition={{ repeat: Infinity, duration: 2.4 }}
                />

                <motion.span
                  className="absolute left-0 -bottom-3 h-[2px] w-full bg-purple-500 shadow-[0_0_14px_rgba(168,85,247,0.9)]"
                  animate={{ x: [8, -8, 8] }}
                  transition={{ repeat: Infinity, duration: 2.4 }}
                />
              </span>
            </p>

            <p className="mt-4 text-base font-medium">
              Because if you don’t understand the data, how can you trust the model
            </p>

            {/* Download on mobile */}
            <div className="mt-6">
              <a
                href="https://drive.google.com/file/d/1LljEgUMI7WbV2dyvV3Kbnvjj9fMbYvWz/view"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  px-6 py-3
                  bg-purple-600
                  rounded-xl
                  border border-purple-500
                  shadow-[0_0_20px_rgba(168,85,247,0.6)]
                  transition-all duration-300
                  hover:scale-105
                  hover:bg-purple-500
                  hover:shadow-[0_0_40px_rgba(168,85,247,1)]
                "
              >
                Download My CV
              </a>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}