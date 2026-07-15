import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import NotificationBell from "../../components/NotificationBell";

function NgoDashboard() {
  const navigate = useNavigate();

  const [donations, setDonations] = useState([]);
  const [search, setSearch] = useState("");

  const [pickupDate, setPickupDate] = useState("");
  const [pickupTime, setPickupTime] = useState("");
  const [selectedFood, setSelectedFood] = useState(null);

  useEffect(() => {
    fetchFoods();
  }, []);

  const fetchFoods = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/food");
      const data = await response.json();
      setDonations(data);
    } catch (error) {
      console.log(error);
    }
  };

  const acceptFood = async (id) => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      const response = await fetch(
        `http://localhost:5000/api/food/accept/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ngoId: user._id,
          }),
        }
      );

      const data = await response.json();

      if (data.success) {
        fetchFoods();
      }
    } catch (error) {
      console.log(error);
    }
  };

  const schedulePickup = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      const response = await fetch(
        `http://localhost:5000/api/food/schedule/${selectedFood}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ngoId: user._id,
            pickupDate,
            pickupTime,
          }),
        }
      );

      const data = await response.json();

      if (data.success) {
        alert("Pickup Scheduled Successfully");

        setPickupDate("");
        setPickupTime("");
        setSelectedFood(null);

        fetchFoods();

        document.getElementById("closePickupModal").click();
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const available = donations.filter(
    (item) => item.status === "Available"
  ).length;

  const accepted = donations.filter(
    (item) => item.status === "Accepted"
  ).length;

  const meals = donations.reduce(
    (sum, item) => sum + Number(item.quantity),
    0
  );

  const filteredDonations = donations.filter(
    (item) =>
      item.foodName?.toLowerCase().includes(search.toLowerCase()) ||
      item.location?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      {/* Navbar */}

      <nav className="navbar navbar-dark bg-primary shadow">
        <div className="container-fluid">

          <span className="navbar-brand fw-bold">
            🏢 NGO Dashboard
          </span>

          <div className="d-flex align-items-center">

            <NotificationBell />

            <Link
              to="/ngo-profile"
              className="btn btn-warning ms-3"
            >
              🏢 Profile
            </Link>

            <button
              className="btn btn-light ms-3"
              onClick={logout}
            >
              Logout
            </button>

          </div>

        </div>
      </nav>

      <div className="container mt-4">

        <h2 className="mb-4">
          Welcome NGO 👋
        </h2>

        {/* Statistics */}

        <div className="row mb-4">

          <div className="col-md-4">

            <div className="card shadow border-0 bg-success text-white">

              <div className="card-body text-center">

                <h5>Available Donations</h5>

                <h2>{available}</h2>

              </div>

            </div>

          </div>

          <div className="col-md-4">

            <div className="card shadow border-0 bg-primary text-white">

              <div className="card-body text-center">

                <h5>Accepted Donations</h5>

                <h2>{accepted}</h2>

              </div>

            </div>

          </div>

          <div className="col-md-4">

            <div className="card shadow border-0 bg-warning text-dark">

              <div className="card-body text-center">

                <h5>Total Meals</h5>

                <h2>{meals}</h2>

              </div>

            </div>

          </div>

        </div>

        {/* Search */}

        <div className="mb-3">

          <input
            type="text"
            className="form-control"
            placeholder="🔍 Search Food or Location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

        </div>

        {/* Food Table */}

        <div className="card shadow">

          <div className="card-header bg-primary text-white">

            <h5 className="mb-0">
              Food Donations
            </h5>

          </div>

          <div className="card-body">

            <table className="table table-bordered table-hover">

              <thead className="table-primary">

                <tr>

                  <th>ID</th>
                  <th>Donor</th>
                  <th>Food</th>
                  <th>Meals</th>
                  <th>Location</th>
                  <th>Expiry</th>
                  <th>Status</th>
                  <th>Pickup Date</th>
                  <th>Pickup Time</th>
                  <th>Action</th>

                </tr>

              </thead>

              <tbody>

                {filteredDonations.length === 0 ? (

                  <tr>

                    <td colSpan="10" className="text-center">
                      No Food Donations Available
                    </td>

                  </tr>

                ) : (

                  filteredDonations.map((item) => (

                    <tr key={item._id}>

                      <td>{item._id.slice(-5)}</td>

                      <td>
                        {item.donor?.name || "Unknown"}
                      </td>

                      <td>{item.foodName}</td>

                      <td>{item.quantity}</td>

                      <td>{item.location}</td>

                      <td>
                        {new Date(item.expiryDate).toLocaleDateString()}
                      </td>

                      <td>

                        <span
                          className={`badge ${
                            item.status === "Available"
                              ? "bg-success"
                              : item.status === "Accepted"
                              ? "bg-primary"
                              : item.status === "Picked Up"
                              ? "bg-warning text-dark"
                              : "bg-dark"
                          }`}
                        >
                          {item.status}
                        </span>

                      </td>

                      <td>
                        {item.pickupDate
                          ? new Date(item.pickupDate).toLocaleDateString()
                          : "-"}
                      </td>

                      <td>
                        {item.pickupTime || "-"}
                      </td>

                      <td>

                        {item.status === "Available" ? (

                          <button
                            className="btn btn-success btn-sm"
                            data-bs-toggle="modal"
                            data-bs-target="#pickupModal"
                            onClick={() => {
                              setSelectedFood(item._id);
                            }}
                          >
                            Accept
                          </button>

                        ) : (

                          <button
                            className="btn btn-secondary btn-sm"
                            disabled
                          >
                            Accepted
                          </button>

                        )}

                      </td>

                    </tr>

                  ))

                )}

              </tbody>

            </table>
                      </div>

        </div>

      </div>

      {/* Pickup Schedule Modal */}

      <div
        className="modal fade"
        id="pickupModal"
        tabIndex="-1"
        aria-hidden="true"
      >

        <div className="modal-dialog">

          <div className="modal-content">

            <div className="modal-header bg-success text-white">

              <h5 className="modal-title">
                📅 Schedule Pickup
              </h5>

              <button
                id="closePickupModal"
                type="button"
                className="btn-close btn-close-white"
                data-bs-dismiss="modal"
              ></button>

            </div>

            <div className="modal-body">

              <div className="mb-3">

                <label className="form-label fw-bold">
                  Pickup Date
                </label>

                <input
                  type="date"
                  className="form-control"
                  value={pickupDate}
                  onChange={(e) =>
                    setPickupDate(e.target.value)
                  }
                />

              </div>

              <div className="mb-3">

                <label className="form-label fw-bold">
                  Pickup Time
                </label>

                <input
                  type="time"
                  className="form-control"
                  value={pickupTime}
                  onChange={(e) =>
                    setPickupTime(e.target.value)
                  }
                />

              </div>

            </div>

            <div className="modal-footer">

              <button
                className="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Cancel
              </button>

              <button
                className="btn btn-success"
                onClick={schedulePickup}
              >
                Save Schedule
              </button>

            </div>

          </div>

        </div>

      </div>

    </>
  );
}

export default NgoDashboard;