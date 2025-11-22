// import { useState } from "react";
import { useTheme } from "../../context/ThemeContext";
import { Logo } from "../Logo/Logo";
import { AnimatePresence, motion } from "framer-motion";
import { ThemeToggle } from "../ThemeToggle/ThemeToggle";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { DesktopNavbar } from "../Navbar/DesktopNavbar";
import { MobileNavbar } from "../Navbar/MobileNavbar";

export const Header: React.FC = () => {
  const { theme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };
  return (
    <motion.header
      className={`fixed top-0 w-full py-4 px-6 z-50 backdrop-blur-md border-b
        ${
          theme === "light"
            ? "bg-gray-50/80 border-gray-200"
            : "bg-gray-950/80 border-gray-800"
        }`}
    >
      <div className="max-w-8xl mx-auto flex items-center justify-between">
        <Logo />
        <div className="flex items-center space-x-4">
          <DesktopNavbar scrollToSection={scrollToSection} />
          <ThemeToggle />
          <motion.button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`md:hidden p-2 rounded-full transition-colors  ${
              theme === "light"
                ? "text-gray-600 hover:text-gray-900 hover:bg-gray-200"
                : "text-gray-400 hover:text-white hover:bg-gray-800"
            }`}
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </motion.button>
        </div>
      </div>
      <AnimatePresence>
        {isMenuOpen && <MobileNavbar scrollToSection={scrollToSection} />}
      </AnimatePresence>
    </motion.header>
  );
};
