import { motion } from "framer-motion";
import {
  containerVariants,
  itemVariants,
} from "../../../../utils/animVariants/animationVariants";
import type { ContactInfo } from "../../../../types/common";

interface Props {
  socials: ContactInfo[];
  theme: "light" | "dark";
  isInView: boolean;
}

const ContactsList: React.FC<Props> = ({ theme, isInView, socials }) => {
  return (
    <motion.div
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={containerVariants}
      className="space-y-8"
    >
      <motion.div variants={itemVariants}>
        <h3 className="text-2xl font-medium mb-6">Контакты</h3>
        <ul className="space-y-4">
          {socials.map((contact, index) => (
            <motion.li
              key={contact.title}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`flex items-center space-x-4 p-4 rounded-xl transition-all duration-300 ${
                theme === "light"
                  ? "bg-gray-50/50 hover:bg-gray-100/50"
                  : "bg-gray-800/30 hover:bg-gray-800/50"
              }`}
            >
              <div
                className={`p-3 rounded-lg ${
                  theme === "light" ? "bg-white" : "bg-gray-700"
                }`}
              >
                <contact.icon size={24} className="text-blue-500" />
              </div>
              <div>
                <div
                  className={`text-sm ${
                    theme === "light" ? "text-gray-600" : "text-gray-500"
                  }`}
                >
                  {contact.title}
                </div>
                <div className="font-medium">
                  {contact.text || contact.link}
                </div>
              </div>
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </motion.div>
  );
};

export default ContactsList;
