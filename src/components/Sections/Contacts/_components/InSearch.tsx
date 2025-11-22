import React from "react";
import { motion } from "framer-motion";
import { itemVariants } from "../../../../utils/animVariants/animationVariants";
import { InSearchInfo } from "../../../../utils/data";

interface Props {
  theme: "light" | "dark";
  isFree?: boolean;
  title?: string;
  description?: string;
}

const InSearch: React.FC<Props> = ({
  theme,
  isFree = true,
  title,
  description,
}) => {
  return (
    <motion.div
      variants={itemVariants}
      aria-live="polite"
      className={`p-6 rounded-xl border ${
        theme === "light"
          ? isFree
            ? "bg-green-50 border-green-200"
            : "bg-red-50 border-red-200"
          : isFree
          ? "bg-green-500/10 border-green-500/20"
          : "bg-red-500/10 border-red-500/20"
      }`}
    >
      <div className="flex items-center space-x-3 mb-2">
        <div
          className={`w-3 h-3 ${
            isFree ? "bg-green-500" : "bg-red-500"
          } rounded-full animate-pulse `}
        />
        <span
          className={`font-medium ${
            isFree ? "text-green-500" : "text-red-500"
          }`}
        >
          {title
            ? title
            : isFree
            ? InSearchInfo.free.title
            : InSearchInfo.busy.title}
        </span>
      </div>
      <p
        className={`text-sm ${
          theme === "light" ? "text-gray-600" : "text-gray-400"
        }`}
      >
        {description
          ? description
          : isFree
          ? InSearchInfo.free.description
          : InSearchInfo.busy.description}
      </p>
    </motion.div>
  );
};

export default InSearch;
