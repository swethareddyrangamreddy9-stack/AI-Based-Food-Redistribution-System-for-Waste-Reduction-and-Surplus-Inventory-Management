import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import QRScanner from "../../components/QRScanner";

const DonorDashboard = () => {
  const navigate = useNavigate();

  const [foodItems, setFoodItems] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [showScanner, setShowScanner] = useState(false);
  const [formData, setFormData] = useState({
    foodName: "",
    category: "",
    quantity: "",
    location: "",
    expiryDate: "",
  });

  useEffect(() => {
    fetchFoods();
  }, []);

  const fetchFoods = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/food");
      const data = await response.json();
      setFoodItems(data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const addFood = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      const response = await fetch(
        "http://localhost:5000/api/food/add",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...formData,
            donor: user._id,
          }),
        }
      );

      const data = await response.json();

      if (data.success) {
        alert("Food Added Successfully");

        fetchFoods();

        setFormData({
          foodName: "",
          category: "",
          quantity: "",
          location: "",
          expiryDate: "",
        });

        document.getElementById("closeModal").click();
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const uploadCSV = async () => {
  if (!selectedFile) {
    alert("Please select a CSV file.");
    return;
  }

  try {
    const user = JSON.parse(localStorage.getItem("user"));

    console.log("User:", user);
    console.log("Selected File:", selectedFile);

    const data = new FormData();
    data.append("file", selectedFile);
    data.append("donor", user._id);

    const response = await fetch(
      "http://localhost:5000/api/csv/upload",
      {
        method: "POST",
        body: data,
      }
    );

    console.log("Status:", response.status);

    const result = await response.json();

    console.log("Response:", result);

    if (result.success) {
      alert(result.message);

      fetchFoods();

      setSelectedFile(null);

      document.getElementById("closeModal").click();
    } else {
      alert(result.message);
    }
  } catch (error) {
    console.error("Upload Error:", error);
  }
};


const handleScan = async (barcode) => {
  try {
    console.log("Scanned Barcode:", barcode);

    const response = await fetch(
      `https://world.openfoodfacts.org/api/v0/product/${barcode}.json`
    );

    const data = await response.json();

    if (data.status === 1) {
      const product = data.product;

      // Convert Open Food Facts category to your categories
      let category = "Snacks";

      const categories = (
        product.categories || ""
      ).toLowerCase();

      if (
        categories.includes("milk") ||
        categories.includes("dairy")
      ) {
        category = "Dairy";
      } else if (
        categories.includes("fruit")
      ) {
        category = "Fruits";
      } else if (
        categories.includes("vegetable")
      ) {
        category = "Vegetables";
      } else if (
        categories.includes("drink") ||
        categories.includes("juice") ||
        categories.includes("beverage")
      ) {
        category = "Beverages";
      } else if (
        categories.includes("bread") ||
        categories.includes("cake") ||
        categories.includes("bakery")
      ) {
        category = "Bakery";
      }

      setFormData((prev) => ({
        ...prev,
        foodName:
          product.product_name || "",
        category: category,
      }));

      alert("Product Found!");
    } else {
      alert(
        "Product not found.\nPlease enter details manually."
      );

      setFormData((prev) => ({
        ...prev,
        foodName: "",
      }));
    }
  } catch (error) {
    console.error(error);

    alert("Unable to fetch product details.");
  }

  setShowScanner(false);
};


  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const totalMeals = foodItems.reduce(
    (sum, item) => sum + Number(item.quantity),
    0
  );

  const pending = foodItems.filter(
    (item) => item.status === "Available"
  ).length;

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar navbar-dark bg-success">
        <div className="container-fluid">
          <span className="navbar-brand fw-bold">
            🍽 Food Redistribution System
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
          Welcome Donor 👋
        </h2>

        {/* Summary Cards */}

        <div className="row">

          <div className="col-md-4">
            <div className="card shadow text-center">
              <div className="card-body">
                <h5>Total Donations</h5>
                <h2>{foodItems.length}</h2>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow text-center">
              <div className="card-body">
                <h5>Total Meals</h5>
                <h2>{totalMeals}</h2>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow text-center">
              <div className="card-body">
                <h5>Available Donations</h5>
                <h2>{pending}</h2>
              </div>
            </div>
          </div>

        </div>

        <div className="mt-4 mb-3">

          <button
            className="btn btn-success"
            data-bs-toggle="modal"
            data-bs-target="#foodModal"
          >
            + Add Food
          </button>

        </div>
                {/* Food Table */}

        <div className="card shadow">

          <div className="card-header bg-success text-white">
            <h5 className="mb-0">
              My Food Donations
            </h5>
          </div>

          <div className="card-body">

            <table className="table table-bordered table-hover align-middle">

              <thead className="table-success">

                <tr>
                  <th>ID</th>
                  <th>Food Name</th>
                  <th>Category</th>
                  <th>Meals</th>
                  <th>Location</th>
                  <th>Expiry</th>
                  <th>Status</th>
                </tr>

              </thead>

              <tbody>

                {foodItems.length === 0 ? (

                  <tr>
                    <td colSpan="7" className="text-center">
                      No Food Donations Available
                    </td>
                  </tr>

                ) : (

                  foodItems.map((item) => {

                    const today = new Date();

                    const expiry = new Date(item.expiryDate);

                    const diffDays = Math.ceil(
                      (expiry - today) /
                        (1000 * 60 * 60 * 24)
                    );

                    let expiryBadge;

                    if (diffDays < 0) {
                      expiryBadge = (
                        <span className="badge bg-danger">
                          Expired
                        </span>
                      );
                    } else if (diffDays <= 2) {
                      expiryBadge = (
                        <span className="badge bg-warning text-dark">
                          Expiring Soon
                        </span>
                      );
                    } else {
                      expiryBadge = (
                        <span className="badge bg-success">
                          Fresh
                        </span>
                      );
                    }

                    return (

                      <tr key={item._id}>

                        <td>{item._id.slice(-5)}</td>

                        <td>{item.foodName}</td>

                        <td>{item.category}</td>

                        <td>{item.quantity}</td>

                        <td>{item.location}</td>

                        <td>
                          <div>
                            {new Date(
                              item.expiryDate
                            ).toLocaleDateString()}
                          </div>

                          {expiryBadge}
                        </td>

                        <td>

                          {item.status === "Available" && (
                            <span className="badge bg-success">
                              Available
                            </span>
                          )}

                          {item.status === "Accepted" && (
                            <span className="badge bg-primary">
                              Accepted
                            </span>
                          )}

                          {item.status === "Picked Up" && (
                            <span className="badge bg-warning text-dark">
                              Picked Up
                            </span>
                          )}

                          {item.status === "Delivered" && (
                            <span className="badge bg-dark">
                              Delivered
                            </span>
                          )}

                        </td>

                      </tr>

                    );

                  })

                )}

              </tbody>

            </table>

          </div>

        </div>
              {/* Add Food Modal */}

      <div
        className="modal fade"
        id="foodModal"
        tabIndex="-1"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-lg">

          <div className="modal-content">

            <div className="modal-header bg-success text-white">

              <h5 className="modal-title">
                🍽 Add Food Donation
              </h5>

              <button
                type="button"
                className="btn-close btn-close-white"
                data-bs-dismiss="modal"
                id="closeModal"
              ></button>

            </div>

            <div className="modal-body">

              <div className="row">

                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    Food Name
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    name="foodName"
                    value={formData.foodName}
                    onChange={handleChange}
                    placeholder="Enter Food Name"
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    Category
                  </label>

                  <select
                    className="form-select"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                  >
                    <option value="">
                      Select Category
                    </option>

                    <option value="Cooked Food">
                      Cooked Food
                    </option>

                    <option value="Fruits">
                      Fruits
                    </option>

                    <option value="Vegetables">
                      Vegetables
                    </option>

                    <option value="Bakery">
                      Bakery
                    </option>

                    <option value="Dairy">
                      Dairy
                    </option>

                    <option value="Snacks">
                      Snacks
                    </option>

                    <option value="Beverages">
                      Beverages
                    </option>

                  </select>

                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    Quantity
                  </label>

                  <input
                    type="number"
                    className="form-control"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                    placeholder="Meals"
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    Pickup Location
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="Enter Location"
                  />
                </div>

                <div className="col-md-12 mb-3">
                  <label className="form-label">
                    Expiry Date
                  </label>

                  <input
                    type="date"
                    className="form-control"
                    name="expiryDate"
                    value={formData.expiryDate}
                    onChange={handleChange}
                  />
                </div>

              </div>

              <hr />

              <h6 className="text-success">
                Additional Features
              </h6>

              <div className="d-flex gap-2">

               <input
  type="file"
  accept=".csv"
  className="form-control mb-3"
  onChange={(e) => setSelectedFile(e.target.files[0])}
/>

<button
  type="button"
  className="btn btn-outline-primary"
  onClick={uploadCSV}
>
  📂 Upload CSV
</button>

               <button
  type="button"
  className="btn btn-outline-success"
  onClick={() => setShowScanner(true)}
>
  📷 Scan QR / Barcode
</button>

              </div>
              {showScanner && (
  <div className="mt-4">

    <QRScanner onScan={handleScan} />

  </div>
)}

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
                onClick={addFood}
              >
                Save Food
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>

  </div>
);

};

export default DonorDashboard;