import { motion } from "framer-motion";
import React from "react";
import { SOCIALS } from "../../../../utils/data";
import { useTheme } from "../../../../context/ThemeContext";
import { itemVariants } from "../../../../utils/animVariants/animationVariants";

export const SocialLinks: React.FC = () => {
  const { theme } = useTheme();
  return (
    <motion.ul
      variants={itemVariants}
      className="flex justify-center lg:justify-start space-x-6 mb-8"
    >
      {SOCIALS.map(({ title, link, icon: Icon }) => (
        <motion.li
          key={title}
          whileHover={{ y: -3, scale: 1.1 }}
          className={`p-3 rounded-full transition-colors ${
            theme === "light"
              ? "text-gray-600 hover:text-gray-900 hover:bg-gray-200"
              : "text-gray-400 hover:bg-gray-800 hover:text-white"
          }`}
        >
          <a href={link}>
            <Icon size={20} />
          </a>
        </motion.li>
      ))}
    </motion.ul>
  );
};
