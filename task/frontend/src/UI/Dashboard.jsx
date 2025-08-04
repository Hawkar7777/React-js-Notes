import PropTypes from "prop-types";
import { FaTasks } from "react-icons/fa";
import { IoIosCloudDone } from "react-icons/io";
import { RiProgress2Fill } from "react-icons/ri";
import { RiTodoLine } from "react-icons/ri";
import DoughnutChart from "./DoughnutChart";

function Dashboard() {
  const data = {
    labels: ["Completed", "In Progress", "To Do"],
    datasets: [
      {
        label: "Task Status",
        data: [5, 3, 9], // Adjust the values as per your requirements
        backgroundColor: ["#4CAF50", "#FF9800", "#F44336"], // Colors for the segments
        borderColor: "#fff",
        borderWidth: 2,
      },
    ],
  };
  return (
    <>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] grid-rows-[auto_1fr]  gap-3 px-5 py-5 h-full">
        <CardTask
          icon={<FaTasks />}
          heading="Total Tasks"
          number="9"
          numLast="4"
        />
        <CardTask
          icon={<IoIosCloudDone />}
          heading="Completed Tasks"
          number="5"
          numLast="1"
        />
        <CardTask
          icon={<RiProgress2Fill />}
          heading="In Progress"
          number="3"
          numLast="1"
        />
        <CardTask
          icon={<RiTodoLine />}
          heading="To Dos"
          number="9"
          numLast="4"
        />
        <div className="col-span-full  flex items-center justify-center bg-stone-50 h-full">
          {<DoughnutChart data={data} />}
        </div>
      </div>
    </>
  );
}

function CardTask({ heading, number, numLast, icon: Icon }) {
  return (
    <div className="bg-stone-50 flex flex-col justify-between gap-3 px-4 py-4 shadow-md min-w-[250px]">
      <h2 className="font-light uppercase opacity-75">{heading}</h2>
      <div className="flex justify-between items-center">
        <span className="font-semibold">{number}</span>
        <div className="bg-blue-500 px-3 py-3 text-stone-50 rounded-full">
          {Icon}
        </div>
      </div>
      <span className="font-light opacity-50">{numLast} in last month</span>
    </div>
  );
}

CardTask.propTypes = {
  heading: PropTypes.string.isRequired,
  number: PropTypes.string.isRequired,
  numLast: PropTypes.string.isRequired,
  icon: PropTypes.node.isRequired,
};

export default Dashboard;
