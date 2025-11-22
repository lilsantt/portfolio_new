import { motion } from "framer-motion";
import React from "react";
import { useTheme } from "../../../../context/ThemeContext";
import { itemVariants } from "../../../../utils/animVariants/animationVariants";

interface Props {
  skills: string[];
}

export const SkillsList: React.FC<Props> = ({ skills }) => {
  const { theme } = useTheme();
  return (
    <motion.ul
      variants={itemVariants}
      className={`flex justify-center items-center space-x-6 lg:space-x-8 text-xs uppercase tracking-widest flex-wrap lg:flex-nowrap`}
    >
      {skills.map((skill, i) => (
        <motion.li
          key={skill}
          className={`${
            theme === "light"
              ? i % 2 === 0
                ? "text-gray-400"
                : "text-gray-500"
              : i % 2 === 0
              ? "text-gray-600"
              : "text-gray-700"
          }`}
        >
          {skill}
        </motion.li>
      ))}
    </motion.ul>
  );
};
