/* eslint-disable */
import { FaCircle, FaListOl } from "react-icons/fa";
import { MdOutlineDashboard } from "react-icons/md";
import { NavLink } from "react-router-dom";
import Buttons from "./Buttons";
import Input from "./Input";
import Modal, { ModalContext } from "./Modal";
import Select from "./Select";
import { PiCaretDoubleUp } from "react-icons/pi";
import { HiOutlineDotsHorizontal } from "react-icons/hi";
import { useModal } from "./ModalContext";
import { useContext } from "react";

const tasks = [
  {
    id: 0,
    title: "learn react js",
    description: "according to these mr abdullah is node js developer",
    priority: "low",
    date: "09/04/2001",
  },
  {
    id: 1,
    title: "learn react js",
    description: "according to these mr abdullah is node js developer",
    priority: "low",
    date: "09/04/2001",
  },
  {
    id: 2,
    title: "learn react js",
    description: "according to these mr abdullah is node js developer",
    priority: "low",
    date: "09/04/2001",
  },
];

function Tasks() {
  return (
    <Modal>
      <div className="flex  flex-col gap-16 px-6 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className=" font-semibold text-[2.8rem] capitalize">tasks</h3>
          </div>
          <div>
            <Modal.Open opens="create-task">
              <Buttons style="primary">create task</Buttons>
            </Modal.Open>
          </div>
        </div>
        <div className="flex gap-3 items-center">
          <NavLink
            className="flex items-center gap-3 shadow-md shadow-stone-200 bg-blue-50 capitalize font-medium px-3 py-2 text-blue-600"
            to="board-view"
          >
            <MdOutlineDashboard />
            <span>board view</span>
          </NavLink>
          <NavLink
            className="flex items-center gap-3 shadow-md shadow-stone-200 bg-blue-50 capitalize font-medium px-3 py-2 text-blue-600"
            to="board-view"
          >
            <FaListOl />
            <span>list view</span>
          </NavLink>
        </div>

        <div className="grid grid-cols-3 gap-10">
          <AddTask
            text="todo"
            color="text-blue-600"
            opens="todo-task"
            onClick={() => setTaskStage("todo")}
          />
          <AddTask
            text="in progress"
            color="text-orange-600"
            opens="inprogress-task"
            onClick={() => setTaskStage("in progress")}
          />
          <AddTask
            text="completed"
            color="text-green-600"
            opens="completed-task"
            onClick={() => setTaskStage("completed")}
          />

          {tasks.map((task) => (
            <TasksUI
              taskTitle={task.title}
              taskDescription={task.description}
              taskPriority={task.priority}
              taskDate={task.date}
              key={task.id}
            />
          ))}
        </div>

        {/* Task Creation Modal */}
        <Modal.Window name="create-task">
          <TaskModalContent />
        </Modal.Window>

        {/* Task Specific Modals */}
        <Modal.Window name="todo-task">
          <TaskModalContent title="Todo Task" />
        </Modal.Window>
        <Modal.Window name="inprogress-task">
          <TaskModalContent title="In Progress Task" />
        </Modal.Window>
        <Modal.Window name="completed-task">
          <TaskModalContent title="Completed Task" />
        </Modal.Window>
      </div>
    </Modal>
  );
}

function AddTask({ text, color, opens, onClick }) {
  return (
    <Modal.Open opens={opens}>
      <div
        onClick={onClick}
        className="cursor-pointer px-3 py-3 text-[1.8rem] flex items-center gap-3 bg-stone-50 rounded-s-md grow justify-between"
      >
        <div className="flex items-center gap-3 capitalize">
          <FaCircle className={color} />
          <span className="opacity-60">{text}</span>
        </div>
        <Buttons>+</Buttons>
      </div>
    </Modal.Open>
  );
}

// Task modal content component
// Task modal content component
function TaskModalContent() {
  const {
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
  } = useModal();

  const { close } = useContext(ModalContext);

  function handleSubmit(e) {
    e.preventDefault();
    // if one of the state(variable) is empty not allowed
    if (!taskTitle || !description || !taskStage || !priorityLevel || !taskDate)
      return;

    // otherwise allow
  }

  return (
    <form
      className="flex capitalize flex-col gap-10 w-[50rem]"
      onSubmit={handleSubmit}
    >
      <h3 className="text-2xl font-semibold">create task</h3>
      <div className="flex flex-col gap-3">
        <label htmlFor="title">task title</label>
        <Input
          className="text-stone-700"
          value={taskTitle}
          onChange={(e) => setTaskTitle(e.target.value)}
        />
      </div>

      <div className="flex flex-col gap-3 ">
        <label htmlFor="description">description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="font-semibold resize-none rounded-full px-6 py-6 text-stone-700 bg-stone-300"
        ></textarea>
      </div>

      <Select
        label="task stage"
        id="task-stage"
        options={[
          { value: "todo", label: "todo" },
          { value: "in progress", label: "in progress" },
          { value: "completed", label: "completed" },
        ]}
        value={taskStage}
        onChange={(e) => setTaskStage(e.target.value)}
      />

      <Select
        label="priority level"
        id="priority-level"
        options={[
          { value: "high", label: "high" },
          { value: "normal", label: "normal" },
          { value: "low", label: "low" },
        ]}
        value={priorityLevel}
        onChange={(e) => setPriorityLevel(e.target.value)}
      />

      <div className="flex flex-col gap-3">
        <label htmlFor="task-date">task date</label>
        <Input
          type="date"
          className="text-stone-700"
          value={taskDate}
          onChange={(e) => setTaskDate(e.target.value)}
        />
      </div>
      <div className="flex items-center justify-end gap-3 w-[30rem] self-end space-x-3">
        <Buttons onClick={close} style="cancel">
          cancel
        </Buttons>
        <Buttons style="submit">submit</Buttons>
      </div>
    </form>
  );
}

function TasksUI({
  taskTitle,
  taskDescription,
  taskPriority,
  taskDate,
  color,
}) {
  return (
    <div className="bg-stone-50 px-5 py-5 ">
      <div className="flex items-center justify-between mb-[.6rem]">
        <h5 className="text-red-700 uppercase flex items-center gap-2 text-[1.4rem]">
          <PiCaretDoubleUp /> <span>{taskPriority}</span>
        </h5>
        <Buttons>
          <HiOutlineDotsHorizontal />
        </Buttons>
      </div>

      <div>
        <h2 className="flex items-center gap-3 mb-[.4rem] ">
          <span>
            <FaCircle className={color} />
          </span>
          <span className="font-semibold">{taskTitle}</span>
        </h2>
      </div>

      <div className="mb-[.6rem]">
        <p className="text-[1.5rem]">{taskDescription}</p>
      </div>
      <div>
        <span className="text-stone-500 text-[1.4rem]">{taskDate}</span>
      </div>
    </div>
  );
}

export default Tasks;
