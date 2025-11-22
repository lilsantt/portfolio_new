import { CircleX } from "lucide-react";
import React from "react";

interface Props {
  isDarkMode: boolean;
  value: string;
  name: string;
  onChange: (value: string) => void;
  label: string;
  type?: string;
  placeholder?: string;
  className?: string;
  required?: boolean;
  error?: string;
}

const Input: React.FC<Props> = ({
  isDarkMode,
  value,
  name,
  onChange,
  label,
  className,
  required = false,
  type = "text",
  placeholder,
  error,
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  return (
    <div className={`relative ${className}`}>
      <input
        value={value}
        name={name}
        id={name}
        onChange={handleChange}
        placeholder={placeholder ? placeholder : ""}
        required={required}
        type={type}
        className={`w-full px-4 pt-7 pb-2 border rounded-xl transition-all duration-300 outline-none resize-none ${
          error
            ? "border-red-500 focus:border-red-500"
            : isDarkMode
            ? "bg-gray-800/50 text-white border-gray-700 focus:border-blue-500 focus:bg-gray-800/70"
            : "bg-white text-gray-900 border-gray-300 focus:border-blue-500 focus:bg-white/80"
        } ${error ? "pr-10" : ""}`}
      />

      <label
        htmlFor={name}
        className={`text-sm absolute left-4 top-2 pointer-events-none origin-left transition-colors ${
          error ? "text-red-500" : "text-gray-500"
        }`}
      >
        {label} {required && "*"}
      </label>

      {error && (
        <div className="absolute right-4 top-2">
          <CircleX size={16} className="text-red-500" />
        </div>
      )}

      {error && <p className="text-red-500 text-xs mt-1 ml-1">{error}</p>}
    </div>
  );
};

export default Input;
