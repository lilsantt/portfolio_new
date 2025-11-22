import { CircleX } from "lucide-react";
import React from "react";

interface Props {
  isDarkMode: boolean;
  value: string;
  name: string;
  onChange: (value: string) => void;
  label: string;
  placeholder?: string;
  className?: string;
  required?: boolean;
  error?: string;
}

const Textarea: React.FC<Props> = ({
  isDarkMode,
  value,
  onChange,
  label,
  name,
  placeholder,
  className,
  required = false,
  error,
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange(e.target.value);
  };

  return (
    <div className={`relative ${className}`}>
      <textarea
        value={value}
        name={name}
        id={name}
        placeholder={placeholder ? placeholder : ""}
        onChange={handleChange}
        required={required}
        className={`w-full scrollbar px-4 pt-10 pb-2 min-h-[150px] ring-1 rounded-xl transition-all duration-300 outline-none resize-none ${
          error
            ? "border-red-500 focus:border-red-500"
            : isDarkMode
            ? "bg-gray-800/50 text-white ring-gray-700 focus:ring-blue-500 focus:bg-gray-800/70 placeholder:text-gray-400 placeholder:text-xs"
            : "bg-white text-gray-900 ring-gray-300 focus:ring-blue-500 focus:bg-white/80 placeholder:text-gray-400 placeholder:text-xs"
        } ${error ? "pr-10" : ""}`}
      />

      <label
        htmlFor={name}
        className={`text-sm absolute w-full py-2 pl-4 t-0 right-0 rounded-tl-xl rounded-tr-xl pointer-events-none origin-left transition-colors ${
          error
            ? "text-red-500 bg-red-50/90"
            : isDarkMode
            ? "text-gray-300 bg-gray-800/90"
            : "text-gray-600 bg-white/90"
        } backdrop-blur-sm border-b ${
          error
            ? "border-red-200"
            : isDarkMode
            ? "border-gray-700"
            : "border-gray-200"
        }`}
      >
        {label} {required && "*"}
      </label>

      {error && (
        <div className="absolute right-4 top-2">
          <CircleX className="text-red-500" size={16} />
        </div>
      )}

      {error && <p className="text-red-500 text-xs mt-0 ml-1">{error}</p>}
    </div>
  );
};

export default Textarea;
