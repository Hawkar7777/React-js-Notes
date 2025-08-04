/* eslint-disable */
import {
  createContext,
  useContext,
  useState,
  cloneElement,
  useEffect,
  useRef,
} from "react";

// Create Modal context
export const ModalContext = createContext();

function Modal({ children }) {
  const [openName, setOpenName] = useState(""); // Modal state to track which modal is open

  const close = () => setOpenName(""); // Function to close the modal
  const open = (name) => setOpenName(name); // Function to open a specific modal by name

  return (
    <ModalContext.Provider value={{ openName, open, close }}>
      {children} {/* Pass openName, open, and close functions via context */}
    </ModalContext.Provider>
  );
}

// Button to trigger opening the modal
function Open({ children, opens }) {
  const { open } = useContext(ModalContext); // Get `open` function from context
  return cloneElement(children, { onClick: () => open(opens) }); // Trigger modal on click
}

// Modal window that shows content if it's open, with flexible positioning
function Window({ children, name, position = "center" }) {
  const { openName, close } = useContext(ModalContext); // Get `openName` from context
  const ref = useRef();

  useEffect(function () {
    function handleClose(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        close();
      }
    }

    document.addEventListener("click", handleClose, true);

    return () => document.removeEventListener("click", handleClose);
  }, []);

  if (name !== openName) return null; // Only render if this modal window is open

  // Determine modal position styles based on the `position` prop
  let positionStyles;
  switch (position) {
    case "top-right":
      positionStyles = "top-16 right-5";
      break;
    case "center":
      positionStyles =
        "top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2";
      break;
    default:
      positionStyles = "top-16 right-5"; // Default position is top-right
  }

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm z-0"></div>
      <div
        ref={ref}
        className={`z-10 text-stone-100 flex flex-col gap-5 rounded-md px-5 py-5 absolute ${positionStyles} bg-blue-400`}
      >
        {children}
      </div>
    </>
  );
}

Modal.Open = Open;
Modal.Window = Window;

export default Modal;
