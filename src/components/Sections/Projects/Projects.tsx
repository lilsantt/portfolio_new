import React from "react";
import { useTheme } from "../../../context/ThemeContext";
import { useInView } from "framer-motion";

import { PROJECTS } from "../../../utils/data";
import SectionHeader from "../../SectionHeader/SectionHeader";
import ProjectsList from "./_components/ProjectsList";

const Projects = () => {
  const { theme } = useTheme();
  const sectionRef = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  return (
    <section
      id="work"
      ref={sectionRef}
      className={`py-24 px-6 relative overflow-hidden ${
        theme === "light"
          ? "bg-gray-50 text-gray-900"
          : "bg-gray-950 text-white"
      }`}
    >
      <div className="absolute inset-0 overflow-hidden">
        <div
          className={`absolute top-20 left-1/4 w-96 h-96 roundex-full blur-3xl opacity-5 ${
            theme === "light" ? "bg-blue-400" : "bg-blue-500"
          }`}
        />
        <div
          className={`absolute bottom-20 right-1/4 w-80 h-80 rounded-full blur-3xl opacity-5 ${
            theme === "light" ? "bg-purple-400" : "bg-purple-500"
          }`}
        />
      </div>
      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeader
          isInView={isInView}
          theme={theme}
          subtitle="Мои творения"
          title="Недавние проекты"
          description="Да, это не стартапы на миллион, но каждый из них — кусочек моего роста как разработчика. Каждая работа — это шаг вперёд. Здесь я учился, экспериментировал и просто кайфовал от процесса."
        />

        <ProjectsList projects={PROJECTS} isInView={isInView} theme={theme} />
      </div>
    </section>
  );
};

export default Projects;
