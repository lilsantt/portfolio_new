import React from "react";
import { motion } from "framer-motion";
import {
  containerVariants,
  itemVariants,
} from "../../utils/animVariants/animationVariants";
interface Props {
  title: string;
  subtitle: string;
  description?: string;
  isInView?: boolean;
  theme: "light" | "dark";
}
const SectionHeader: React.FC<Props> = ({
  title,
  subtitle,
  description,
  isInView,
  theme,
}) => {
  const getWrappedTitle = (title: string): React.ReactNode => {
    const words = title.split(" ");
    const lastWord = words.pop();
    const otherWords = words.join(" ");

    return (
      <>
        {otherWords}{" "}
        <span className="text-blue-500 font-medium">{lastWord}</span>
      </>
    );
  };
  return (
    <motion.div
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={containerVariants}
      className="text-center mb-20"
    >
      <motion.div
        variants={itemVariants}
        className={`text-sm uppercase tracking-widest mb-4 ${
          theme === "light" ? "text-gray-600" : "text-gray-500"
        }`}
      >
        {subtitle}
      </motion.div>
      <motion.h2
        variants={itemVariants}
        className="text-3xl md:text-5xl font-light mb-6"
      >
        {getWrappedTitle(title)}
      </motion.h2>
      {description && (
        <motion.p
          variants={itemVariants}
          //   className={`text-xl max-w-2xl mx-auto ${
          //     theme === "light" ? "text-gray-600" : "text-gray-400"
          //   }`}
          className={`text-lg max-w-2xl mx-auto font-light ${
            theme === "light" ? "text-gray-600" : "text-gray-400"
          }`}
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
};

export default SectionHeader;
