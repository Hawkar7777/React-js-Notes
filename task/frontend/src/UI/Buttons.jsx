import PropTypes from "prop-types";

function Buttons({ children, onClick, style, disabled = false }) {
  const base =
    "capitalize  rounded-full border-0  w-full transition-all duration-300  ";

  const stylesheet = {
    primary:
      base +
      "bg-blue-500 focus:ring focus:ring-blue-400 focus:ring-offset-1 px-3 py-2 hover:bg-blue-400 text-white",
    cancel:
      base +
      " bg-transparent border border-1 focus:outline-none focus:ring focus:ring-offset-1 focus:ring-blue-400 hover:bg-stone-50 hover:text-blue-400 hover:font-semibold",
    submit:
      base +
      " border border-1 bg-stone-50 text-blue-500 font-semibold hover:bg-stone-200",
  };
  return (
    <button disabled={disabled} className={stylesheet[style]} onClick={onClick}>
      {children}
    </button>
  );
}
Buttons.propTypes = {
  children: PropTypes.node.isRequired,
  onClick: PropTypes.func,
  style: PropTypes.string,
  disabled: PropTypes.bool,
};

export default Buttons;
