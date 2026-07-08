import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AnalyticsCharts from "../../components/AnalyticsCharts";

const AdminDashboard = () => {
  const navigate = useNavigate();

  const [stats, setStats] = useState({});
  const [users, setUsers] = useState([]);
  const [foods, setFoods] = useState([]);
  const [userSearch, setUserSearch] = useState("");
  const [foodSearch, setFoodSearch] = useState("");
  useEffect(() => {
    fetchStats();
    fetchUsers();
    fetchFoods();
  }, []);

  const fetchStats = async () => {
    const res = await fetch("http://localhost:5000/api/admin/stats");
    const data = await res.json();
    setStats(data);
  };

  const fetchUsers = async () => {
    const res = await fetch("http://localhost:5000/api/admin/users");
    const data = await res.json();
    setUsers(data);
  };

  const fetchFoods = async () => {
    const res = await fetch("http://localhost:5000/api/admin/foods");
    const data = await res.json();
    setFoods(data);
  };

  const deleteUser = async (id) => {
    if (!window.confirm("Delete this user?")) return;

    await fetch(`http://localhost:5000/api/admin/users/${id}`, {
      method: "DELETE",
    });

    fetchUsers();
    fetchStats();
  };

  const deleteFood = async (id) => {
    if (!window.confirm("Delete this food donation?")) return;

    await fetch(`http://localhost:5000/api/admin/foods/${id}`, {
      method: "DELETE",
    });

    fetchFoods();
    fetchStats();
  };

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };
  const filteredUsers = users.filter((user) =>
  user.name.toLowerCase().includes(userSearch.toLowerCase()) ||
  user.email.toLowerCase().includes(userSearch.toLowerCase()) ||
  user.role.toLowerCase().includes(userSearch.toLowerCase())
);
const filteredFoods = foods.filter((food) =>
  food.foodName.toLowerCase().includes(foodSearch.toLowerCase()) ||
  (food.category || "")
    .toLowerCase()
    .includes(foodSearch.toLowerCase()) ||
  food.location.toLowerCase().includes(foodSearch.toLowerCase()) ||
  food.status.toLowerCase().includes(foodSearch.toLowerCase())
);

  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-dark bg-dark">
        <div className="container-fluid">
          <span className="navbar-brand fw-bold">
            👨‍💼 Admin Dashboard
          </span>

          <button
            className="btn btn-light"
            onClick={logout}
          >
            Logout
          </button>
        </div>
      </nav>

      <div className="container mt-4">

        <h2 className="mb-4">
          Welcome Admin 👋
        </h2>

        {/* Statistics Cards */}
        <div className="row g-3">

          <div className="col-md-4">
            <div className="card shadow text-center">
              <div className="card-body">
                <h5>Total Users</h5>
                <h2>{stats.totalUsers}</h2>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow text-center">
              <div className="card-body">
                <h5>Total NGOs</h5>
                <h2>{stats.totalNGOs}</h2>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow text-center">
              <div className="card-body">
                <h5>Total Donations</h5>
                <h2>{stats.totalFood}</h2>
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card shadow text-center">
              <div className="card-body">
                <h5>Available Food</h5>
                <h2>{stats.availableFood}</h2>
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card shadow text-center">
              <div className="card-body">
                <h5>Expiring Food</h5>
                <h2>{stats.expiringFood}</h2>
              </div>
            </div>
          </div>

        </div>
{/* Analytics Charts */}
<div className="mt-5">
  <AnalyticsCharts foods={foods} />
</div>
        {/* Users Table */}
        <div className="mb-3">
  <input
    type="text"
    className="form-control"
    placeholder="🔍 Search Users..."
    value={userSearch}
    onChange={(e) => setUserSearch(e.target.value)}
  />
</div>
        <div className="card shadow mt-5">

          <div className="card-header bg-primary text-white">
            <h5>User Management</h5>
          </div>

          <div className="card-body">

            <table className="table table-bordered">

              <thead>

                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Action</th>
                </tr>

              </thead>

              <tbody>

                {filteredUsers.map(user => (

                  <tr key={user._id}>

                    <td>{user.name}</td>

                    <td>{user.email}</td>

                    <td>{user.role}</td>

                    <td>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => deleteUser(user._id)}
                      >
                        Delete
                      </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

        {/* Food Table */}
        <div className="mb-3">
  <input
    type="text"
    className="form-control"
    placeholder="🔍 Search Food..."
    value={foodSearch}
    onChange={(e) => setFoodSearch(e.target.value)}
  />
</div>

        <div className="card shadow mt-5">

          <div className="card-header bg-success text-white">
            <h5>Food Management</h5>
          </div>

          <div className="card-body">

            <table className="table table-bordered">

              <thead>

                <tr>
                  <th>Food</th>
                  <th>Category</th>
                  <th>Meals</th>
                  <th>Location</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>

              </thead>

              <tbody>

                {filteredFoods.map(food => (

                  <tr key={food._id}>

                    <td>{food.foodName}</td>

                    <td>{food.category}</td>

                    <td>{food.quantity}</td>

                    <td>{food.location}</td>

                    <td>{food.status}</td>

                    <td>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => deleteFood(food._id)}
                      >
                        Delete
                      </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      </div>
    </>
  );
};

export default AdminDashboard;