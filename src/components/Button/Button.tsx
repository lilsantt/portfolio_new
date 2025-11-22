import clsx from "clsx";
import { motion } from "framer-motion";

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  type?: "button" | "submit";
  theme: "light" | "dark";
}

export const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
  className,

  disabled,
  type,
  theme,
}) => {
  return (
    <motion.button
      className={clsx(className, {
        "bg-orange-50 text-orange-950": theme === "light",
        "bg-orange-950 text-orange-50": theme === "dark",
      })}
      onClick={onClick}
      disabled={disabled}
      type={type}
    >
      {children}
    </motion.button>
  );
};
