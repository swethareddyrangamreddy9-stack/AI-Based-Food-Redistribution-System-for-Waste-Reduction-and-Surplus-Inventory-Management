import React, { useEffect, useState } from "react";

function PickupSchedule() {
  const [pickups, setPickups] = useState([]);

  useEffect(() => {
    fetchPickups();
  }, []);

  const fetchPickups = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      const response = await fetch(
        `http://localhost:5000/api/food/pickups/${user._id}`
      );

      const data = await response.json();

      setPickups(data);

    } catch (error) {
      console.log(error);
    }
  };

  const markPickedUp = async (id) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/food/picked/${id}`,
        {
          method: "PUT",
        }
      );

      const data = await response.json();

      if (data.success) {
        alert("Food Picked Up Successfully");
        fetchPickups();
      }

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container mt-4">

      <h2 className="mb-4">
        📅 Pickup Schedule
      </h2>

      <div className="card shadow">

        <div className="card-header bg-success text-white">
          Scheduled Pickups
        </div>

        <div className="card-body">

          <table className="table table-bordered table-hover">

            <thead className="table-success">

              <tr>
                <th>Food</th>
                <th>Donor</th>
                <th>Meals</th>
                <th>Location</th>
                <th>Pickup Date</th>
                <th>Pickup Time</th>
                <th>Status</th>
                <th>Action</th>
              </tr>

            </thead>

            <tbody>

              {pickups.length === 0 ? (

                <tr>

                  <td colSpan="8" className="text-center">
                    No Scheduled Pickups
                  </td>

                </tr>

              ) : (

                pickups.map((food) => (

                  <tr key={food._id}>

                    <td>{food.foodName}</td>

                    <td>{food.donor?.name}</td>

                    <td>{food.quantity}</td>

                    <td>{food.location}</td>

                    <td>
                      {new Date(food.pickupDate).toLocaleDateString()}
                    </td>

                    <td>{food.pickupTime}</td>

                    <td>

                      <span
                        className={`badge ${
                          food.status === "Picked Up"
                            ? "bg-success"
                            : "bg-warning text-dark"
                        }`}
                      >
                        {food.status}
                      </span>

                    </td>

                    <td>

                      {food.status !== "Picked Up" && (

                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() =>
                            markPickedUp(food._id)
                          }
                        >
                          ✔ Mark Picked Up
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
  );
}

export default PickupSchedule;