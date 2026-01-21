"use client";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
} from "chart.js";
import { Bar } from "react-chartjs-2";
ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip);

const options = {
  responsive: true,
  maintainAspectRatio: false,

  // // 🔴 Disable all interactivity
  // events: [],
  // interaction: {
  //   mode: null,
  // },

  plugins: {
    legend: {
      display: false,
    },
    tooltip: {
      // enabled: false,
    },
  },

  scales: {
    x: {
      grid: { display: false },
      ticks: {
        padding: 1,
        font: { size: 10 },
      },
    },
    y: {
      grid: { display: false },
      ticks: {
        display: false,
        padding: 2,
      },
    },
  },
};

function StepsChart({
  dataValues,
  color,
  labels = ["M", "T", "W", "T", "F", "S", "S"],
}) {
  const data = {
    labels: labels,
    datasets: [
      {
        label: "Steps",
        data: dataValues,
        backgroundColor: color,
        borderRadius: 3, // same radius for all bars
        borderSkipped: false, // force rounding on all corners
        barThickness: 15,
        categoryPercentage: 0.8,
        barPercentage: 1.0,
      },
    ],
  };
  return <Bar data={data} options={options} />;
}

export default StepsChart;
