import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { Provider } from "./UI/Context.jsx";
import { ModalProvider } from "./UI/ModalContext.jsx";
/*  eslint-disable */
function Providers({ children }) {
  return (
    <Provider>
      <ModalProvider>{children}</ModalProvider>
    </Provider>
  );
}

// In index.js
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Providers>
      <App />
    </Providers>
  </StrictMode>
);
