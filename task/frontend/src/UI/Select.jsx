/* eslint-disable */

// Select.js
function Select({
  label,
  options = [],
  id,
  className,
  value,
  onChange,
  ...props
}) {
  return (
    <div className="flex flex-col gap-3">
      <label htmlFor={id}>{label}</label>
      <select
        id={id}
        className={`rounded-full bg-stone-300 text-stone-900 px-4 py-2 ${className}`}
        value={value}
        onChange={onChange}
        {...props}
      >
        <option value="" disabled>
          choose one
        </option>
        {options.map((option, index) => (
          <option key={index} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default Select;
