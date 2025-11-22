import React from "react";
import type { Project } from "../../../../types/project";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FiGithub } from "react-icons/fi";

interface Props {
  project: Project;
  isDarkMode: boolean;
}
const ProjectCard: React.FC<Props> = ({ project, isDarkMode }) => {
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut" as const,
      },
    },
  };
  return (
    <motion.li
      variants={cardVariants}
      whileHover={{ y: -8, transition: { duration: 0.3, ease: "easeOut" } }}
      className="group relative"
    >
      <div
        className={`rounded-2xl overflow-hidden border transition-all duration-500 backdrop-blur-sm ${
          isDarkMode
            ? "bg-gray-900/50 border-gray-800 hover:border-gray-700 hover:shadow-2xl hover:shadow-blue-500/10"
            : "bg-white/80 border-gray-200 hover:border-gray-300 hover:shadow-2xl hover:shadow-blue-500/10"
        }`}
      >
        <div className="relative overflow-hidden">
          <img
            src={project.image}
            alt={project.name}
            className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute top-4 right-4">
            <span
              className={`text-xs px-3 py-1 rounded-full font-medium backdrop-blur-sm ${
                isDarkMode
                  ? "bg-gray-800/80 text-gray-300"
                  : "bg-white/80 text-gray-700"
              }`}
            >
              {project.technologies[0]}
            </span>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center space-x-4 "
          >
            <motion.a
              href={project.link}
              initial={{ opacity: 0.5, y: 20 }}
              whileHover={{ opacity: 1, y: 0, scale: 1.05 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-full flex items-center space-x-2 text-sm font-medium transition-colors "
            >
              <ExternalLink size={16} />
              <span>Перейти на сайт</span>
            </motion.a>
            <motion.a
              href={project.githubLink}
              initial={{ opacity: 0.5, y: 20 }}
              whileHover={{ opacity: 1, y: 0, scale: 1.05 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-4 py-2 rounded-full flex items-center space-x-2 text-sm font-medium transition-all duration-300"
            >
              <FiGithub size={16} />
              <span>GitHub</span>
            </motion.a>
          </motion.div>
        </div>
        <div className="p-6">
          <h3 className="text-xl font-medium mb-3 group-hover:text-blue-500 transition-colors">
            {project.name}
          </h3>
          <p
            className={`text-sm leading-relaxed mb-4 ${
              isDarkMode ? "text-gray-400" : "text-gray-600"
            }`}
          >
            {project.description}
          </p>
          <ul className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className={`text-xs px-3 py-1 rounded-full font-medium backdrop-blur-sm ${
                  isDarkMode
                    ? "bg-gray-800/80 text-gray-300"
                    : "bg-white/100 text-gray-700"
                }`}
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.li>
  );
};

export default ProjectCard;
