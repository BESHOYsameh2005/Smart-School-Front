
import { useId } from "react";
import "./Input.css";

interface InputProps {
  label?: string;
  type?: "text" | "email" | "password" | "number" | "date" | "search";
  placeholder?: string;
  value?: string;
  disabled?: boolean;
  error?: string;
  required?: boolean;
  name?: string;
  autoComplete?: string;
  min?: number;
  max?: number;
  step?: number;
  onChange?: (value: string) => void;
}

function Input({
  label,
  type = "text",
  placeholder = "",
  value,
  disabled = false,
  error,
  required = false,
  name,
  autoComplete,
  min,
  max,
  step,
  onChange,
}: InputProps) {
  const generatedId = useId();
  const errorId = `${generatedId}-error`;

  return (
    <div className="input-group">
      {label && (
        <label htmlFor={generatedId} className="input-label">
          {label}
          {required && <span className="required-mark"> *</span>}
        </label>
      )}

      <input
        id={generatedId}
        name={name}
        type={type}
        className={`custom-input ${error ? "input-error" : ""}`}
        placeholder={placeholder}
        value={value}
        disabled={disabled}
        required={required}
        autoComplete={autoComplete}
        min={min}
        max={max}
        step={step}
        onChange={(event) => onChange?.(event.target.value)}
        aria-invalid={!!error}
        aria-describedby={error ? errorId : undefined}
      />

      {error && (
        <span id={errorId} className="input-error-message">
          {error}
        </span>
      )}
    </div>
  );
}

export default Input;
