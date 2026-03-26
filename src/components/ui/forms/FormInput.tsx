import { forwardRef } from 'react';

interface FormInputProps {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  required?: boolean;
  type?: 'text' | 'email' | 'password' | 'number';
  disabled?: boolean;
  maxLength?: number;
}

const FormInput = forwardRef<HTMLInputElement, FormInputProps>(
  (
    {
      label,
      value,
      onChange,
      placeholder,
      error,
      required,
      type = 'text',
      disabled = false,
      maxLength,
    },
    ref,
  ) => {
    return (
      <div className="space-y-1">
        {label && (
          <label className="block text-sm font-medium text-slate-700">
            {label}
            {required && <span className="ml-1 text-red-500">*</span>}
          </label>
        )}
        <input
          ref={ref}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          maxLength={maxLength}
          className={`w-full rounded-lg border px-3 py-2 outline-none transition focus:ring-2 ${
            error
              ? 'border-red-300 bg-red-50 focus:border-red-500 focus:ring-red-200'
              : 'border-slate-300 focus:border-blue-500 focus:ring-blue-200'
          } ${disabled ? 'cursor-not-allowed bg-slate-100 text-slate-500' : 'bg-white'}`}
        />
        {error && <p className="text-xs text-red-600">{error}</p>}
      </div>
    );
  },
);

FormInput.displayName = 'FormInput';

export default FormInput;
