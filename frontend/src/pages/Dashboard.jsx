import React from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  // Dummy Data
  const foodItems = [
    {
      id: 1,
      foodName: "Rice & Curry",
      quantity: 50,
      location: "Hyderabad",
      status: "Available",
    },
    {
      id: 2,
      foodName: "Veg Biryani",
      quantity: 30,
      location: "Warangal",
      status: "Available",
    },
    {
      id: 3,
      foodName: "Chapathi Meals",
      quantity: 40,
      location: "Karimnagar",
      status: "Pickup Pending",
    },
    {
      id: 4,
      foodName: "Fruit Packets",
      quantity: 25,
      location: "Nizamabad",
      status: "Delivered",
    },
  ];

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const totalMeals = foodItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <div className="container-fluid bg-light min-vh-100">
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-success shadow">
        <div className="container-fluid">
          <h3 className="text-white mb-0">
            🍽 Food Redistribution System
          </h3>

          <button className="btn btn-light" onClick={logout}>
            Logout
          </button>
        </div>
      </nav>

      <div className="container mt-4">
        <h2 className="mb-4">
          Welcome 👋
        </h2>

        {/* Cards */}
        <div className="row g-4">

          <div className="col-md-3">
            <div className="card text-center shadow">
              <div className="card-body">
                <h5>🍱 Food Items</h5>
                <h2>{foodItems.length}</h2>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card text-center shadow">
              <div className="card-body">
                <h5>🍛 Total Meals</h5>
                <h2>{totalMeals}</h2>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card text-center shadow">
              <div className="card-body">
                <h5>✅ Available</h5>
                <h2>
                  {
                    foodItems.filter(
                      (item) => item.status === "Available"
                    ).length
                  }
                </h2>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card text-center shadow">
              <div className="card-body">
                <h5>🚚 Pending</h5>
                <h2>
                  {
                    foodItems.filter(
                      (item) => item.status === "Pickup Pending"
                    ).length
                  }
                </h2>
              </div>
            </div>
          </div>
        </div>

        {/* Food Table */}
        <div className="card shadow mt-5">
          <div className="card-header bg-success text-white">
            <h4 className="mb-0">Available Food</h4>
          </div>

          <div className="card-body">
            <table className="table table-hover">
              <thead className="table-success">
                <tr>
                  <th>#</th>
                  <th>Food Name</th>
                  <th>Meals</th>
                  <th>Location</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {foodItems.map((item) => (
                  <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.foodName}</td>
                    <td>{item.quantity}</td>
                    <td>{item.location}</td>

                    <td>
                      {item.status === "Available" && (
                        <span className="badge bg-success">
                          Available
                        </span>
                      )}

                      {item.status === "Pickup Pending" && (
                        <span className="badge bg-warning text-dark">
                          Pickup Pending
                        </span>
                      )}

                      {item.status === "Delivered" && (
                        <span className="badge bg-primary">
                          Delivered
                        </span>
                      )}
                    </td>

                    <td>
                      <button className="btn btn-success btn-sm me-2">
                        View
                      </button>

                      <button className="btn btn-warning btn-sm me-2">
                        Edit
                      </button>

                      <button className="btn btn-danger btn-sm">
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-5">
          <h4>Quick Actions</h4>

          <div className="d-flex gap-3 flex-wrap mt-3">
            <button className="btn btn-success">
              ➕ Add Food
            </button>

            <button className="btn btn-primary">
              📦 View Requests
            </button>

            <button className="btn btn-warning">
              📜 Donation History
            </button>

            <button className="btn btn-dark">
              👤 Profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;