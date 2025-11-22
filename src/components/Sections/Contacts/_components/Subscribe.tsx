import React from "react";
import { itemVariants } from "../../../../utils/animVariants/animationVariants";
import type { ContactInfo } from "../../../../types/common";
import { motion } from "framer-motion";
interface Props {
  socials: ContactInfo[];
  theme: "light" | "dark";
}
const Subscribe: React.FC<Props> = ({ socials, theme }) => {
  return (
    <motion.div variants={itemVariants}>
      <h3 className="text-2xl font-medium mb-6">Подписаться</h3>
      <ul className="grid md:grid-cols-2 gap-4">
        {socials.map((contact) => (
          <motion.a
            href={contact.link || "#"}
            key={contact.title}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -2, scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className={`flex items-center space-x-3 p-4 rounded-xl border transition-all duration-300 ${
              theme === "light"
                ? "bg-white/80 hover:bg-gray-300 border-gray-200"
                : "bg-gray-800/50 hover:bg-gray-600/50 border-gray-700"
            }`}
          >
            <contact.icon size={24} />
            <span className="font-medium">{contact.title}</span>
          </motion.a>
        ))}
      </ul>
    </motion.div>
  );
};

export default Subscribe;
