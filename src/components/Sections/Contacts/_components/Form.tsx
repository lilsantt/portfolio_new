import React, { useState } from "react";
import Input from "../../../Input/Input";
import { motion } from "framer-motion";
import { Send } from "lucide-react";
import {
  containerVariants,
  itemVariants,
} from "../../../../utils/animVariants/animationVariants";
import { useValidation } from "../../../../hooks/useValidation";
import Textarea from "../../../Input/Textarea";

interface Props {
  theme: "light" | "dark";
  isInView: boolean;
  isSubmitting?: boolean;
  onSubmit?: (formData: ContactFormData) => void;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}
const Form: React.FC<Props> = ({ theme, isInView, onSubmit, isSubmitting }) => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    message: "",
  });

  const { errors, validateField, validateForm, clearError } = useValidation();

  const validationRules = {
    name: { required: true, minLength: 2 },
    email: {
      required: true,
      pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    },
    message: { required: true, minLength: 10 },
  };

  const handleInputChange = (key: keyof ContactFormData, value: string) => {
    setFormData((prevData) => ({
      ...prevData,
      [key]: value,
    }));
    if (errors[key]) {
      const error = validateField(key, value, validationRules[key]);
      if (!error) {
        clearError(key);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const isValid = validateForm({
      name: { value: formData.name, rules: validationRules.name },
      email: { value: formData.email, rules: validationRules.email },
      message: { value: formData.message, rules: validationRules.message },
    });

    if (isValid) {
      onSubmit?.(formData);
      setFormData({
        name: "",
        email: "",
        message: "",
      });
    }
  };
  return (
    <motion.div
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={containerVariants}
    >
      <motion.div
        variants={itemVariants}
        className={`md:p-8 p-4 rounded-2xl border ${
          theme === "light"
            ? "border-gray-200 bg-gray-50/80 backdrop-blur-sm"
            : "bg-gray-800/50 border-gray-700 backdrop-blur-sm"
        }`}
      >
        <h3 className="text-2xl font-medium md:mb-8 mb-4">
          Отправить сообщение
        </h3>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="grid md:grid-cols-2 gap-6">
            <Input
              isDarkMode={theme === "dark"}
              label="Имя"
              name="name"
              type="text"
              error={errors.name}
              value={formData?.name || ""}
              onChange={(value) => handleInputChange("name", value)}
            />
            <Input
              isDarkMode={theme === "dark"}
              label="Email"
              type="email"
              name="email"
              error={errors.email}
              value={formData?.email || ""}
              onChange={(value) => handleInputChange("email", value)}
            />
          </div>
          <Textarea
            isDarkMode={theme === "dark"}
            label="Сообщение"
            name="message"
            error={errors.message}
            value={formData?.message || ""}
            onChange={(value) => handleInputChange("message", value)}
          />
          <motion.button
            type="submit"
            whileHover={{ y: -2, scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            disabled={isSubmitting}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white py-4 rounded-xl text-sm uppercase tracking-wider font-medium transition-all duration-300 flex items-center justify-center space-x-2 disabled:bg-blue-400"
          >
            {isSubmitting ? (
              <>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 1,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className=" w-4 h-4 border-2 border-white rounded-full border-t-transparent "
                />
                <span>Отправка...</span>
              </>
            ) : (
              <>
                <Send size={18} />
                <span>Отправить</span>
              </>
            )}
          </motion.button>
        </form>
      </motion.div>
    </motion.div>
  );
};

export default Form;
