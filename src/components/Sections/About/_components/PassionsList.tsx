import { motion } from "framer-motion";
import {
  containerVariants,
  itemVariants,
} from "../../../../utils/animVariants/animationVariants";
import type { Passion } from "../../../../types/common";

interface Props {
  theme: "light" | "dark";
  passions: Passion[];
}
const PassionsList: React.FC<Props> = ({ theme, passions }) => {
  return (
    <motion.div variants={itemVariants} className="space-y-4">
      <h3 className="text-2xl font-medium mb-6">Что мне нравится</h3>
      <motion.ul variants={containerVariants} className="grid gap-4">
        {passions.map((passion) => (
          <motion.li
            key={passion.title}
            // variants={itemVariants}
            whileHover={{ x: 4 }}
            className={`flex items-center space-x-4 rounded-xl transition-all duration-300 p-4 ${
              theme === "light"
                ? "bg-gray-50/50 hover:bg-gray-100/50 "
                : "bg-gray-800/30 hover:bg-gray-800/50 "
            }`}
          >
            <div
              className={`p-3 rounded-lg ${
                theme === "light" ? "bg-white" : "bg-gray-700"
              }`}
            >
              <passion.icon size={24} className="text-blue-500" />
            </div>
            <div className="">
              <h4 className="font-medium mb-1">{passion.title}</h4>
              <p
                className={`text-sm ${
                  theme === "light" ? "text-gray-600" : "text-gray-400"
                }`}
              >
                {passion.description}
              </p>
            </div>
          </motion.li>
        ))}
      </motion.ul>
    </motion.div>
  );
};

export default PassionsList;
