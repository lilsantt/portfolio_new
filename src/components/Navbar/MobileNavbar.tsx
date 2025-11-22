import { motion } from "framer-motion";
import { NAVBAR_LINKS } from "../../utils/data";
import { useTheme } from "../../context/ThemeContext";

interface Props {
  scrollToSection: (id: string) => void;
}

export const MobileNavbar: React.FC<Props> = ({ scrollToSection }) => {
  const { theme } = useTheme();

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className={`md:hidden mt-4 p-4 rounded-lg border ${
        theme === "light"
          ? "bg-white border-gray-200"
          : "bg-gray-900 border-gray-800"
      }`}
    >
      <ul className="flex flex-col items-center space-y-4">
        {NAVBAR_LINKS.map(({ href, text }) => (
          <li key={href}>
            <motion.button
              onClick={() => scrollToSection(href)}
              whileHover={{ y: -2 }}
              className={`text-lg uppercase tracking-wider transition-colors ${
                theme === "light"
                  ? "text-gray-600 hover:text-gray-900"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              {text}
            </motion.button>
          </li>
        ))}
      </ul>
    </motion.nav>
  );
};
