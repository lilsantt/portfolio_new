import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useTheme } from "../../../context/ThemeContext";
import { useRef } from "react";
import {
  containerVariants,
  itemVariants,
} from "../../../utils/animVariants/animationVariants";
import { Logo } from "../../Logo/Logo";
import { SOCIALS } from "../../../utils/data";
import { ScrollArrow } from "../Hero/_components/ScrollArrow";
import SocialsList from "./_components/SocialsList";
import CloseInfo from "./_components/CloseInfo";

const Footer = () => {
  const { theme } = useTheme();
  const footerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(footerRef, { once: true, margin: "-50px" });
  const { scrollYProgress } = useScroll();
  const scrollY = useTransform(scrollYProgress, [0, 1], [0, -50]);

  const AnimatedGradientLine = () => {
    return (
      <div className="absolute top-0 left-0 w-full h-px overflow-hidden">
        <motion.div
          initial={{ width: "0%", opacity: 0 }}
          animate={isInView ? { width: "100%", opacity: 1 } : {}}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className={`h-px bg-gradient-to-r ${
            theme === "light"
              ? "from-transparent via-blue-600 to-transparent"
              : "from-transparent via-blue-500 to-transparent"
          }`}
        />
        <motion.div
          animate={{ x: ["-50%", "calc(100vw + 50%)"] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 6,
              ease: "linear",
              delay: 1,
            },
          }}
          className={`absolute top-0 h-px w-32 bg-gradient-to-r blur-sm ${
            theme === "light"
              ? "from-blue-500 via-purple-600 to-blue-500"
              : "from-blue-400 via-purple-500 to-blue-400"
          }`}
        />
      </div>
    );
  };

  return (
    <footer
      ref={footerRef}
      className={`relative overflow-hidden ${
        theme === "light" ? "bg-white text-gray-900" : "bg-gray-900 text-white"
      }`}
    >
      <AnimatedGradientLine />
      <motion.div
        style={{ y: scrollY }}
        className="absolute inset-0 overflow-hidden pointer-events-none"
      >
        <div
          className={`absolute bottom-10 left-1/4 w-64 h-64 rounded-full blur-3xl opacity-3 ${
            theme === "light" ? "bg-blue-400" : "bg-blue-500"
          } `}
        />
        <div
          className={`absolute top-10 right-1/3 w-48 h-48 rounded-full blur-3xl opacity-3 ${
            theme === "light" ? "bg-purple-400" : "bg-purple-500"
          }`}
        />
      </motion.div>
      <div className="relative z-10 px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={containerVariants}
            className="text-center space-y-8"
          >
            <motion.div variants={itemVariants} className="space-y-4">
              <motion.div
                className="inline-flex items-center space-x-2 text-2xl font-medium"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <Logo />
              </motion.div>
              <motion.p
                variants={itemVariants}
                className={`text-sm max-w-md mx-auto ${
                  theme === "light" ? "text-gray-600" : "text-gray-400"
                }`}
              >
                Создаю сайты и приложения. Разрабатываю интерфейсы и дизайн.
              </motion.p>
            </motion.div>
            <SocialsList isInView={isInView} theme={theme} socials={SOCIALS} />
            <CloseInfo theme={theme} />
            <ScrollArrow scrollType="top" />
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
