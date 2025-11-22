import { useState } from "react";

export type ValidationRules = {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: RegExp;
  custom?: (value: string) => string | null;
};

export interface ValidationErrors {
  [key: string]: string;
}

export const useValidation = () => {
  const [errors, setErrors] = useState<ValidationErrors>({});

  const validateField = (
    name: string,
    value: string,
    rules: ValidationRules
  ): string | null => {
    if (rules.required && !value.trim()) {
      return "Это поле обязательно";
    }

    if (rules.minLength && value.length < rules.minLength) {
      return `Минимум ${rules.minLength} символов`;
    }

    if (rules.maxLength && value.length > rules.maxLength) {
      return `Максимум ${rules.maxLength} символов`;
    }

    if (rules.pattern && !rules.pattern.test(value)) {
      return "Неверный формат";
    }

    if (rules.custom) {
      return rules.custom(value);
    }

    return null;
  };

  const validateForm = (fields: {
    [key: string]: { value: string; rules: ValidationRules };
  }): boolean => {
    const newErrors: ValidationErrors = {};

    Object.entries(fields).forEach(([name, { value, rules }]) => {
      const error = validateField(name, value, rules);
      if (error) {
        newErrors[name] = error;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const clearError = (name: string) => {
    setErrors((prev) => {
      const newErrors = { ...prev };
      delete newErrors[name];
      return newErrors;
    });
  };

  const clearAllErrors = () => {
    setErrors({});
  };

  return {
    errors,
    validateField,
    validateForm,
    clearError,
    clearAllErrors,
  };
};
