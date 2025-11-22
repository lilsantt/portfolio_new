import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useTheme } from "../../../context/ThemeContext";
import { useRef } from "react";
import SectionHeader from "../../SectionHeader/SectionHeader";
import { containerVariants } from "../../../utils/animVariants/animationVariants";
import { PASSIONS, SKILLS_INFO } from "../../../utils/data";
import SkillsList from "./_components/SkillsList";
import PassionsList from "./_components/PassionsList";
import AboutInfo from "./_components/AboutInfo";

const About = () => {
  const { theme } = useTheme();
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);
  return (
    <section
      id="about"
      ref={sectionRef}
      className={`py-24 px-6 relative overflow-hidden ${
        theme === "light" ? "bg-white text-gray-900" : "bg-gray-900 text-white"
      }`}
    >
      <motion.div style={{ y }} className="absolute inset-0 overflow-hidden">
        <div className="absolute top-40 right-1/3 w-80 h-80 rounded-full blur-3xl opacity-5 bg-blue-400" />
        <div className="absolute bottom-20 left-1/3 w-96 h-96 rounded-full blur-3xl opacity-5 bg-purple-400" />
      </motion.div>
      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeader
          isInView={isInView}
          theme={theme}
          title="Обо мне"
          subtitle="Краткая история"
        />

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={containerVariants}
            className="space-y-8"
          >
            <AboutInfo theme={theme} />
            <PassionsList theme={theme} passions={PASSIONS} />
          </motion.div>
          <SkillsList isInView={isInView} theme={theme} skills={SKILLS_INFO} />
        </div>
      </div>
    </section>
  );
};

export default About;
