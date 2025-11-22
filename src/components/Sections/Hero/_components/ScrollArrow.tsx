import { ArrowDown } from "lucide-react";
import { motion } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";

interface Props {
  scrollType: "top" | "screen";
}

export const ScrollArrow: React.FC<Props> = ({ scrollType }) => {
  const { theme } = useTheme();

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const scrollToScreen = () =>
    window.scrollTo({ top: window.innerHeight, behavior: "smooth" });

  return (
    <motion.div
      animate={{ y: [0, 8, 0] }}
      transition={{ duration: 2, repeat: Infinity }}
      className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer"
      onClick={() => (scrollType === "top" ? scrollToTop() : scrollToScreen())}
    >
      <ArrowDown
        size={20}
        className={`${theme === "light" ? "text-gray-400" : "text-gray-600"} ${
          scrollType === "top" ? "rotate-180" : ""
        }`}
      />
    </motion.div>
  );
};
