import { createContext, useContext, useState } from "react";

/* eslint-disable */

const ModalContext = createContext();

function ModalProvider({ children }) {
  const [taskTitle, setTaskTitle] = useState("");
  const [description, setDescription] = useState("");
  const [taskStage, setTaskStage] = useState("");
  const [priorityLevel, setPriorityLevel] = useState("");
  const [taskDate, setTaskDate] = useState("");
  const [stageType, setStageType] = useState("");

  return (
    <ModalContext.Provider
      value={{
        taskTitle,
        setTaskTitle,
        description,
        setDescription,
        taskStage,
        setTaskStage,
        priorityLevel,
        setPriorityLevel,
        taskDate,
        setTaskDate,
      }}
    >
      {children}
    </ModalContext.Provider>
  );
}

function useModal() {
  const context = useContext(ModalContext);
  if (context === undefined)
    throw new Error("context used outside of provider");
  return context;
}

export { useModal, ModalProvider };
