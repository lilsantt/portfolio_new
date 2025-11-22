import { motion } from "framer-motion";
import { useState } from "react";
import { NAVBAR_LINKS } from "../../utils/data";
import { useTheme } from "../../context/ThemeContext";
import { Menu, X } from "lucide-react";
export const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { theme } = useTheme();

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };
  return (
    <>
      <motion.nav className="hidden md:block">
        <ul className="flex items-center space-x-8">
          {NAVBAR_LINKS.map(({ href, text }) => (
            <li key={href}>
              <motion.button
                onClick={() => scrollToSection(href)}
                key={href}
                whileHover={{ y: -2 }}
                className={`text-sm uppercase tracking-wider transition colors theme-transition ${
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

      <motion.button
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`md:hidden p-2 rounded-full transition-colors ${
          theme === "light"
            ? "text-gray-600 hover:text-gray-900 hover:bg-gray-200"
            : "text-gray-400 hover:text-white hover:bg-gray-800"
        }`}
      >
        {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
      </motion.button>
    </>
  );
};
