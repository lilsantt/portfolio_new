import React from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { itemVariants } from "../../../../utils/animVariants/animationVariants";

interface Props {
  theme: "light" | "dark";
}

const CloseInfo: React.FC<Props> = ({ theme }) => {
  return (
    <>
      <motion.div
        variants={itemVariants}
        className="flex items-center justify-center space-x-4"
      >
        <div
          className={`h-px w-16 ${
            theme === "light" ? "bg-gray-300" : "bg-gray-700"
          }`}
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-red-500"
        >
          <Heart size={16} fill="currentColor" className="animate-pulse" />
        </motion.div>
        <div
          className={`h-px w-16 ${
            theme === "light" ? "bg-gray-300" : "bg-gray-700"
          }`}
        />
      </motion.div>
      <motion.div variants={itemVariants} className="space-y-2">
        <p
          className={`text-sm ${
            theme === "light" ? "text-gray-600" : "text-gray-500"
          }`}
        >
          © {new Date().getFullYear()} ont0sha | Все права защищены
        </p>
        <p
          className={`text-xs ${
            theme === "light" ? "text-gray-600" : "text-gray-500"
          }`}
        >
          Создано на React и Framer Motion
        </p>
      </motion.div>
    </>
  );
};

export default CloseInfo;
