import PropTypes from "prop-types";

function Input({
  style = "primary",
  type = "text",
  placeholder = "",
  value,
  onChange,
  className = "",
  minLength = 1,
  maxLength,
  required = false,
  ...props
}) {
  const base = "font-medium border-0 rounded-full ";
  const stylesheet = {
    primary:
      base +
      " bg-stone-300 px-4 py-2 focus:ring focus:ring-stone-300 focus:ring-offset-1",
  };

  return (
    <input
      type={type}
      className={`${stylesheet[style]} ${className}`}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      minLength={minLength}
      maxLength={maxLength}
      required={required}
      {...props}
    />
  );
}

Input.propTypes = {
  style: PropTypes.string,
  type: PropTypes.string,
  placeholder: PropTypes.string,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  onChange: PropTypes.func,
  className: PropTypes.string,
  minLength: PropTypes.number,
  maxLength: PropTypes.number,
  required: PropTypes.bool,
};

export default Input;
