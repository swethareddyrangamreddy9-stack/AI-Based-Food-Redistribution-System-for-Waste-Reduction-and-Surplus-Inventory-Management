import food from "../assets/food.png";

function AuthLayout({ title, children }) {
  return (
    <div className="container-fluid min-vh-100">
      <div className="row h-100">

        {/* Left Section */}
        <div className="col-lg-6 d-none d-lg-flex flex-column justify-content-center align-items-center bg-success text-white p-5">

          <img
            src={food}
            alt="Food Redistribution"
            className="img-fluid mb-4"
            style={{ maxWidth: "350px" }}
          />

          <h1 className="fw-bold">
            Food Redistribution System
          </h1>

          <p className="text-center mt-3 fs-5">
            Reduce Food Waste.
            <br />
            Feed the Hungry.
          </p>

        </div>

        {/* Right Section */}
        <div className="col-lg-6 col-12 d-flex justify-content-center align-items-center">

          <div
            className="shadow p-4 rounded bg-white"
            style={{ width: "420px" }}
          >
            <h2 className="text-center mb-4">{title}</h2>

            {children}

          </div>

        </div>

      </div>
    </div>
  );
}

export default AuthLayout;