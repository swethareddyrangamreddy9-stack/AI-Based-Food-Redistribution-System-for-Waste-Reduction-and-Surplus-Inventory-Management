import { useEffect, useState } from "react";

function DonationHistory() {

  const [foods, setFoods] = useState([]);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {

    const user = JSON.parse(localStorage.getItem("user"));

    const response = await fetch(
      `http://localhost:5000/api/food/history/${user._id}`
    );

    const data = await response.json();

    if (data.success) {
      setFoods(data.foods);
    }
  };

  return (

    <div className="container mt-5">

      <h2 className="mb-4">
        Donation History
      </h2>

      <table className="table table-bordered table-hover">

        <thead className="table-primary">

          <tr>
            <th>Date</th>
            <th>Donor</th>
            <th>Food</th>
            <th>Category</th>
            <th>Meals</th>
            <th>Status</th>
          </tr>

        </thead>

        <tbody>

          {foods.map((food) => (

            <tr key={food._id}>

              <td>
                {new Date(food.acceptedAt).toLocaleDateString()}
              </td>

              <td>{food.donor?.name}</td>

              <td>{food.foodName}</td>

              <td>{food.category}</td>

              <td>{food.quantity}</td>

              <td>

                <span className="badge bg-success">

                  {food.status}

                </span>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );
}

export default DonationHistory;