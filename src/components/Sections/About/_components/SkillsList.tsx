import { motion } from "framer-motion";
import {
  containerVariants,
  itemVariants,
} from "../../../../utils/animVariants/animationVariants";
import type { SkillInfo } from "../../../../types/common";

interface Props {
  isInView: boolean;
  theme: "light" | "dark";
  skills: SkillInfo[];
}

const SkillsList: React.FC<Props> = ({ isInView, theme, skills }) => {
  return (
    <motion.div
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={containerVariants}
    >
      <ul className="grid grid-cols-2 gap-4">
        {skills.map((skill) => (
          <motion.li
            variants={itemVariants}
            whileHover={{ scale: 0.98 }}
            whileTap={{ scale: 0.9 }}
            key={skill.title}
            className={`rounded-2xl px-4 py-6 backgdrop-blur-sm flex items-center justify-center flex-col gap-3 shadow-md ${
              theme === "light" ? "bg-gray-50/80" : "bg-gray-800/50"
            }`}
          >
            <skill.icon size={48} color={skill.color} />
            <h4 className="font-medium mt-2">{skill.title}</h4>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
};

export default SkillsList;
