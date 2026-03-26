interface FormCheckboxProps {
  label?: string;
  checked: boolean;
  onChange: (value: boolean) => void;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  description?: string;
}

const FormCheckbox = ({
  label,
  checked,
  onChange,
  error,
  disabled = false,
  description,
}: FormCheckboxProps) => {
  return (
    <div className="space-y-1">
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          disabled={disabled}
          className={`h-4 w-4 rounded border-slate-300 outline-none transition focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
            disabled ? 'cursor-not-allowed bg-slate-100' : 'cursor-pointer'
          }`}
        />
        {label && (
          <label className={`text-sm font-medium ${disabled ? 'text-slate-500' : 'text-slate-700'}`}>
            {label}
          </label>
        )}
      </div>
      {description && <p className="text-xs text-slate-500">{description}</p>}
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
};

export default FormCheckbox;
