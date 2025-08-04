import PropTypes from "prop-types";
import { useContext } from "react";
import { useState } from "react";
import { createContext } from "react";

const TaskContext = createContext();

function Provider({ children }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(true);

  return (
    <TaskContext.Provider
      value={{
        username,
        setUsername,
        password,
        setPassword,
        isAuthenticated,
        setIsAuthenticated,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

function useTask() {
  const context = useContext(TaskContext);
  if (context === undefined) throw new Error("context used outside provider");
  return context;
}

Provider.propTypes = {
  children: PropTypes.node.isRequired,
};

export { Provider, useTask };
