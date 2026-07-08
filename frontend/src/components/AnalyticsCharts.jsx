import {
  Chart as ChartJS,
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Pie, Bar } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
);

function AnalyticsCharts({ foods }) {
  // Category Count
  const categoryMap = {};

  foods.forEach((food) => {
    const category = food.category || "Others";
    categoryMap[category] = (categoryMap[category] || 0) + 1;
  });

  // Status Count
  const statusMap = {};

  foods.forEach((food) => {
    statusMap[food.status] = (statusMap[food.status] || 0) + 1;
  });

  const pieData = {
    labels: Object.keys(categoryMap),

    datasets: [
      {
        label: "Food Categories",
        data: Object.values(categoryMap),

        backgroundColor: [
          "#4CAF50", // Green
          "#2196F3", // Blue
          "#FF9800", // Orange
          "#9C27B0", // Purple
          "#F44336", // Red
          "#00BCD4", // Cyan
          "#FFC107", // Amber
          "#795548", // Brown
        ],

        borderColor: "#ffffff",
        borderWidth: 2,
      },
    ],
  };

  const barData = {
    labels: Object.keys(statusMap),

    datasets: [
      {
        label: "Donation Status",
        data: Object.values(statusMap),

        backgroundColor: [
          "#28a745", // Available
          "#007bff", // Accepted
          "#ffc107", // Picked Up
          "#6c757d", // Delivered
        ],

        borderRadius: 8,
      },
    ],
  };

  const pieOptions = {
    responsive: true,
    maintainAspectRatio: false,

    plugins: {
      legend: {
        position: "top",
      },
    },
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,

    plugins: {
      legend: {
        position: "top",
      },
    },

    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  return (
    <div className="row mt-5">

      {/* Pie Chart */}

      <div className="col-md-6">

        <div className="card shadow">

          <div className="card-header bg-success text-white">
            <h5 className="mb-0">Food Categories</h5>
          </div>

          <div
            className="card-body"
            style={{ height: "400px" }}
          >
            <Pie
              data={pieData}
              options={pieOptions}
            />
          </div>

        </div>

      </div>

      {/* Bar Chart */}

      <div className="col-md-6">

        <div className="card shadow">

          <div className="card-header bg-primary text-white">
            <h5 className="mb-0">Donation Status</h5>
          </div>

          <div
            className="card-body"
            style={{ height: "400px" }}
          >
            <Bar
              data={barData}
              options={barOptions}
            />
          </div>

        </div>

      </div>

    </div>
  );
}

export default AnalyticsCharts;