
import { useId } from "react";
import "./Select.css";

export interface SelectOption {
  label: string;
  value: string;
}

interface SelectProps {
  label?: string;
  options: SelectOption[];
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  error?: string;
  required?: boolean;
  name?: string;
  autoFocus?: boolean;
}

function Select({
  label,
  options,
  value,
  onChange,
  placeholder = "Select an option",
  disabled = false,
  error,
  required = false,
  name,
  autoFocus = false,
}: SelectProps) {
  const generatedId = useId();
  const errorId = `${generatedId}-error`;

  return (
    <div className="select-group">
      {label && (
        <label htmlFor={generatedId} className="select-label">
          {label}
          {required && <span className="required-mark"> *</span>}
        </label>
      )}

      <select
        id={generatedId}
        name={name}
        className={`custom-select ${error ? "select-error" : ""}`}
        value={value ?? ""}
        disabled={disabled}
        required={required}
        autoFocus={autoFocus}
        onChange={(event) => onChange?.(event.target.value)}
        aria-invalid={!!error}
        aria-describedby={error ? errorId : undefined}
      >
        <option value="" disabled={required}>
          {placeholder}
        </option>

        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      {error && (
        <span id={errorId} className="select-error-message">
          {error}
        </span>
      )}
    </div>
  );
}

export default Select;
