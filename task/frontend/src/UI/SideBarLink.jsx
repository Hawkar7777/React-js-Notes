import PropTypes from "prop-types";
import { NavLink } from "react-router-dom";

function SidebarLink({ to, icon: Icon, label }) {
  return (
    <NavLink
      to={to}
      className="hover:bg-blue-200 transition-all duration-100 flex items-center gap-3 rounded-full px-4 py-2 text-[2rem]"
    >
      <Icon className="text-stone-900" />
      <span className="text-stone-900 capitalize text-[1.6rem]">{label}</span>
    </NavLink>
  );
}

SidebarLink.propTypes = {
  to: PropTypes.string,
  icon: PropTypes.elementType,
  label: PropTypes.string,
};

export default SidebarLink;
