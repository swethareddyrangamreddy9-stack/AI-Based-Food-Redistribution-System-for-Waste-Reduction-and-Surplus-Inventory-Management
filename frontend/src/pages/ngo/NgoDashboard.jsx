import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function NgoDashboard() {
  const navigate = useNavigate();

  const [donations, setDonations] = useState([]);

  useEffect(() => {
    fetchFoods();
  }, []);

  const fetchFoods = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/food");
      const data = await res.json();
      setDonations(data);
    } catch (err) {
      console.log(err);
    }
  };

  const acceptFood = async (id) => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/food/accept/${id}`,
        {
          method: "PUT",
        }
      );

      const data = await res.json();

      if (data.success) {
        fetchFoods();
      }
    } catch (err) {
      console.log(err);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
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

  return (
    <div>

      <nav className="navbar navbar-dark bg-primary">
        <div className="container-fluid">
          <span className="navbar-brand fw-bold">
            🏢 NGO Dashboard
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
          Welcome NGO 👋
        </h2>

        <div className="row mb-4">

          <div className="col-md-4">
            <div className="card shadow text-center">
              <div className="card-body">
                <h5>Available Donations</h5>
                <h2>{available}</h2>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow text-center">
              <div className="card-body">
                <h5>Accepted Donations</h5>
                <h2>{accepted}</h2>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow text-center">
              <div className="card-body">
                <h5>Total Meals</h5>
                <h2>{meals}</h2>
              </div>
            </div>
          </div>

        </div>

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
                  <th>Action</th>
                </tr>

              </thead>

              <tbody>

                {donations.map((item) => (

                  <tr key={item._id}>

                    <td>{item._id.slice(-5)}</td>

                    <td>
                      {item.donor
                        ? item.donor.name
                        : "Unknown"}
                    </td>

                    <td>{item.foodName}</td>

                    <td>{item.quantity}</td>

                    <td>{item.location}</td>

                    <td>
                      {new Date(
                        item.expiryDate
                      ).toLocaleDateString()}
                    </td>

                    <td>

                      <span
                        className={`badge ${
                          item.status === "Available"
                            ? "bg-success"
                            : "bg-primary"
                        }`}
                      >
                        {item.status}
                      </span>

                    </td>

                    <td>

                      {item.status === "Available" ? (

                        <button
                          className="btn btn-success btn-sm"
                          onClick={() =>
                            acceptFood(item._id)
                          }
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

                ))}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  );
}

export default NgoDashboard;