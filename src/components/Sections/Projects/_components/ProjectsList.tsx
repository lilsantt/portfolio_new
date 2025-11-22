import React from "react";
import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";
import type { Project } from "../../../../types/project";

interface Props {
  projects: Project[];
  isInView: boolean;
  theme: "light" | "dark";
}

const ProjectsList: React.FC<Props> = ({ projects, isInView, theme }) => {
  return (
    <motion.ul
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
    >
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          project={project}
          isDarkMode={theme === "dark"}
        />
      ))}
    </motion.ul>
  );
};

export default ProjectsList;
