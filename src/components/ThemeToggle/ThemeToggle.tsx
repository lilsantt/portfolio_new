"use client";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { motion } from "framer-motion";

export const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={toggleTheme}
      className={`p-2 rounded-full transition-colors ${
        theme === "light"
          ? "text-gray-600 hover:text-gray-900 hover:bg-gray-200"
          : "text-gray-400 hover:text-white hover:bg-gray-800"
      }`}
    >
      {theme === "light" ? <Sun size={18} /> : <Moon size={18} />}
    </motion.button>
  );
};
