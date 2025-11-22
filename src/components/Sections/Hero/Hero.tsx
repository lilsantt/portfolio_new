import { motion, useScroll, useTransform } from "framer-motion";
import React from "react";
import { useTheme } from "../../../context/ThemeContext";
import { imageVariants } from "./Header.variants";
import { containerVariants } from "../../../utils/animVariants/animationVariants";
import { HERO_SECTION, SKILLS } from "../../../utils/data";
import { HeroButtons } from "./_components/HeroButtons";
import { SocialLinks } from "./_components/SocialLinks";
import { HeroText } from "./_components/HeroTitle";
import { ProfileImage } from "./_components/ProfileImage";
import { SkillsList } from "./_components/SkillsList";
import { ScrollArrow } from "./_components/ScrollArrow";

export const Hero: React.FC = () => {
  const { theme } = useTheme();
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 500], [0, -100]);

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div
      className={`min-h-screen transition-all duration-500 ${
        theme === "light"
          ? "bg-gray-50 text-gray-900"
          : "bg-gray-950 text-white"
      }`}
    >
      <motion.section
        id="hero"
        style={{ y: heroY }}
        className="min-h-screen flex items-center justify-center relative px-6 pt-10"
      >
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{ scale: [1, 1.1, 1], rotate: [0, 180, 360] }}
            transition={{ duration: 20, ease: "linear", repeat: Infinity }}
            className={`absolute top-20 right-20 w-64 h-64 rounded-full blur-3xl opacity-10 ${
              theme === "light" ? "bg-blue-400" : "bg-blue-500"
            }`}
          />
          <motion.div
            animate={{ scale: [1.1, 1, 1.1], rotate: [360, 180, 0] }}
            transition={{ duration: 25, ease: "linear", repeat: Infinity }}
            className={`absolute bottom-20 left-20 w-48 h-48 rounded-full blur-3xl opacity-10 ${
              theme === "light" ? "bg-purple-400" : "bg-purple-500"
            }`}
          />
        </div>
        <div className="max-w-7xl mx-auto w-full z-10 mt-20">
          <div className="block lg:hidden">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={containerVariants}
              className="text-center"
            >
              <motion.div variants={imageVariants} className="mb-8">
                <ProfileImage />
              </motion.div>
              <HeroText
                title={HERO_SECTION.title}
                description={HERO_SECTION.description}
              />
              <HeroButtons scrollToSection={scrollToSection} />

              <SocialLinks />
              <SkillsList skills={SKILLS} />
            </motion.div>
          </div>
          {/* DESKTOP */}
          <div className="hidden lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={containerVariants}
              className="text-left"
            >
              <HeroText
                title={HERO_SECTION.title}
                description={HERO_SECTION.description}
              />
              <HeroButtons scrollToSection={scrollToSection} />
              <SocialLinks />
            </motion.div>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={imageVariants}
              className="flex justify-center lg:justify-end"
            >
              <div className="relative">
                <motion.div className="absolute -top-16 -left-28">
                  <SkillsList skills={SKILLS} />
                </motion.div>

                <ProfileImage large />
              </div>
            </motion.div>
          </div>
        </div>
        <ScrollArrow scrollType="screen" />
      </motion.section>
    </div>
  );
};
