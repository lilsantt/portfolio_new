import { motion } from "framer-motion";
import { NAVBAR_LINKS } from "../../utils/data";
import { useTheme } from "../../context/ThemeContext";

interface Props {
  scrollToSection: (id: string) => void;
}

export const DesktopNavbar: React.FC<Props> = ({ scrollToSection }) => {
  const { theme } = useTheme();

  return (
    <motion.nav className="hidden md:block">
      <ul className="flex items-center space-x-8">
        {NAVBAR_LINKS.map(({ href, text }) => (
          <li key={href}>
            <motion.button
              onClick={() => scrollToSection(href)}
              whileHover={{ y: -2 }}
              className={`text-sm uppercase tracking-wider transition-colors ${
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
