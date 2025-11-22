import { motion } from "framer-motion";
import React from "react";
import { useTheme } from "../../../../context/ThemeContext";
import { HERO_SECTION } from "../../../../utils/data";

interface Props {
  large?: boolean;
}

export const ProfileImage: React.FC<Props> = ({ large = false }) => {
  const { theme } = useTheme();

  if (!large)
    return (
      <div className="w-32 h-32 mx-auto relative">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className={`w-full rounded-2xl overflow-hidden border-4 shadow-2xl ${
            theme === "light" ? "border-gray-300" : "border-gray-800"
          }`}
        >
          <img
            src={HERO_SECTION.profile_image}
            alt="фотография профиля"
            className="w-full h-full object-cover"
          />
        </motion.div>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute -inset-2 rounded-2xl border border-blue-500/20"
        />
      </div>
    );

  return (
    <>
      <motion.div
        whileHover={{ scale: 1.02 }}
        className={`w-80 h-96 rounded-3xl overflow-hidden border-4 shadow-2xl ${
          theme === "light" ? "border-gray-300" : "border-gray-800"
        }`}
      >
        <img
          src={HERO_SECTION.profile_image}
          alt="Фотография профиля"
          className="w-full h-full object-cover"
        />
      </motion.div>
      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute -inset-4 rounded-3xl border border-blue-500/20"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute -inset-8 rounded-3xl border border-purple-500/10"
      />
    </>
  );
};
