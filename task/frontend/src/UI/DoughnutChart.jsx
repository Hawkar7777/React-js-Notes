// DoughnutChart.jsx
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

/* eslint-disable*/

// Register the necessary components from Chart.js
ChartJS.register(ArcElement, Tooltip, Legend);

const DoughnutChart = ({ data }) => {
  return (
    <div className="w-[40rem] h-[40rem] py-10 px-10">
      {/* Adjust height as needed */}
      <Doughnut
        data={data}
        options={{ responsive: true, maintainAspectRatio: false }}
      />
    </div>
  );
};

export default DoughnutChart;
