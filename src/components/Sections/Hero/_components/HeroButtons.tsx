import { motion } from "framer-motion";
import React from "react";
import { useTheme } from "../../../../context/ThemeContext";
import { itemVariants } from "../../../../utils/animVariants/animationVariants";

interface Props {
  scrollToSection: (id: string) => void;
}

export const HeroButtons: React.FC<Props> = ({ scrollToSection }) => {
  const { theme } = useTheme();

  return (
    <motion.div
      className="flex flex-col sm:flex-row gap-4 justify-center items-center lg:justify-start mb-8"
      variants={itemVariants}
    >
      <motion.button
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => scrollToSection("work")}
        className={`bg-blue-500 hover:bg-blue-600 text-white lg:px-8 lg:py-4 px-8 py-3 rounded-full text-sm uppercase tracking-wider font-medium transition-all duration-300`}
      >
        Работы
      </motion.button>
      <motion.button
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => scrollToSection("contacts")}
        className={`border px-8 py-3 lg:px-8 lg:py-4 rounded-full text-sm uppercase tracking-wider font-medium transition-all duration-300 ${
          theme === "light"
            ? "border-gray-300 hover:border-gray-400 text-gray-700"
            : "border-gray-700 hover:border-gray-600 text-gray-300"
        }`}
      >
        Контакты
      </motion.button>
    </motion.div>
  );
};
