import React from "react";
import { motion } from "framer-motion";
import { Code2 } from "lucide-react";

export const Logo: React.FC = () => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="flex items-center space-x-2"
    >
      <Code2 size={24} className="text-blue-500" />
      <span className={`text-lg ml-1 ${"text-blue-500"}`}>ont0sha</span>
    </motion.div>
  );
};
