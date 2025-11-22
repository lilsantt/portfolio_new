import { motion } from "framer-motion";
import type { ContactInfo } from "../../../../types/common";
import { itemVariants } from "../../../../utils/animVariants/animationVariants";

interface Props {
  isInView: boolean;
  theme: "light" | "dark";
  socials: ContactInfo[];
}
const SocialsList: React.FC<Props> = ({ isInView, theme, socials }) => {
  return (
    <motion.ul
      variants={itemVariants}
      className="flex justify-center space-x-6"
    >
      {socials.map(({ title, link, icon: Icon }, index) => (
        <motion.li
          key={title}
          whileHover={{ y: -2, scale: 1.1, rotate: [0, -5, 5, 0] }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{
            delay: index * 0.1 + 0.5,
            type: "spring",
            stiffness: 300,
          }}
          className={`rounded-full transition-all duration-300 backdrop-blur-sm ${
            theme === "light"
              ? "bg-gray-100/50 hover:bg-gray-200/50 text-gray-600 hover:text-gray-900"
              : "bg-gray-800/50  hover:bg-gray-700/50 text-gray-400 hover:text-white"
          }`}
        >
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 block"
          >
            <Icon size={24} />
          </a>
        </motion.li>
      ))}
    </motion.ul>
  );
};

export default SocialsList;
