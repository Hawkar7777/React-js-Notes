/* eslint-disable */
import Modal from "./Modal";
import Input from "./Input";
import { IoMdPerson } from "react-icons/io";
import { Link } from "react-router-dom";
import { FaLock } from "react-icons/fa";
import { IoExit } from "react-icons/io5";

function UserInfo({ children }) {
  return (
    <Modal>
      <Modal.Open opens="user-details">{children}</Modal.Open>
      <Modal.Window name="user-details" position="top-right">
        <div className="flex items-center gap-3 text-[1.8rem]">
          <IoMdPerson />
          <Link className=" capitalize" to="/profile">
            profile
          </Link>
        </div>

        <div className="flex items-center gap-3 text-[1.6rem]">
          <FaLock />
          <Link className=" capitalize" to="/profile">
            change password
          </Link>
        </div>

        <div className="flex items-center gap-3 text-[1.8rem]">
          <IoExit />
          <Link className=" opacity-80 capitalize" to="/profile">
            logout
          </Link>
        </div>
      </Modal.Window>
    </Modal>
  );
}

export default UserInfo;
