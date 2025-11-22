import { motion } from "framer-motion";
import React from "react";
import { useTheme } from "../../../../context/ThemeContext";
import { textVariants } from "./../Header.variants";
import { itemVariants } from "../../../../utils/animVariants/animationVariants";

interface Props {
  title: string;
  description: string;
}

export const HeroText: React.FC<Props> = ({ title, description }) => {
  const { theme } = useTheme();
  return (
    <>
      <motion.span
        variants={textVariants}
        className={`block text-sm uppercase tracking-widest mb-4 ${
          theme === "light" ? "text-gray-600" : "text-gray-500"
        }`}
      >
        {title}
      </motion.span>
      <motion.h1
        variants={itemVariants}
        className={`${"lg:text-5xl xl:text-7xl text-3xl md:text-5xl"} font-light leading-tight mb-4`}
      >
        <span
          className={`${theme === "light" ? "text-gray-900" : "text-white"}`}
        >
          Тестовый
        </span>
        <br className="lg:block hidden" />
        <span className="text-blue-500 font-medium ml-2">текст</span>
        <br />
        <span
          className={`${theme === "light" ? "text-gray-900" : "text-white"}`}
        >
          для теста
        </span>
      </motion.h1>
      <motion.p
        variants={itemVariants}
        className={`${"lg:text-xl lg:mb-12 lg:max-w-lg lg:text-left text-base md:text:lg lg:mx-0 mb-8 max-w-xl mx-auto "} font-light leading-relaxed ${
          theme === "light" ? "text-gray-600" : "text-gray-400"
        }`}
      >
        {description}
      </motion.p>
    </>
  );
};
