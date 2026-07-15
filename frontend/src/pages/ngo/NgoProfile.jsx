import React, { useEffect, useState } from "react";

const NgoProfile = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  const [profile, setProfile] = useState({
    organizationName: "",
    registrationNumber: "",
    address: "",
    serviceArea: "",
    contactPerson: "",
    phone: "",
    email: "",
    operatingHours: "",
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/ngo-profile/${user._id}`
      );

      const data = await response.json();

      if (data.success && data.profile) {
        setProfile(data.profile);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const saveProfile = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/ngo-profile",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...profile,
            user: user._id,
            email: user.email,
          }),
        }
      );

      const data = await response.json();

      if (data.success) {
        alert("Profile Saved Successfully");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container mt-5">

      <div className="card shadow">

        <div className="card-header bg-primary text-white">
          <h3>🏢 NGO Profile</h3>
        </div>

        <div className="card-body">

          <div className="row">

            <div className="col-md-6 mb-3">
              <label>Organization Name</label>

              <input
                type="text"
                className="form-control"
                name="organizationName"
                value={profile.organizationName}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label>Registration Number</label>

              <input
                type="text"
                className="form-control"
                name="registrationNumber"
                value={profile.registrationNumber}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label>Address</label>

              <input
                type="text"
                className="form-control"
                name="address"
                value={profile.address}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label>Service Area</label>

              <input
                type="text"
                className="form-control"
                name="serviceArea"
                value={profile.serviceArea}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label>Contact Person</label>

              <input
                type="text"
                className="form-control"
                name="contactPerson"
                value={profile.contactPerson}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label>Phone</label>

              <input
                type="text"
                className="form-control"
                name="phone"
                value={profile.phone}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label>Email</label>

              <input
                type="email"
                className="form-control"
                value={user.email}
                disabled
              />
            </div>

            <div className="col-md-6 mb-3">
              <label>Operating Hours</label>

              <input
                type="text"
                className="form-control"
                name="operatingHours"
                value={profile.operatingHours}
                onChange={handleChange}
                placeholder="9 AM - 6 PM"
              />
            </div>

          </div>

          <button
            className="btn btn-primary"
            onClick={saveProfile}
          >
            Save Profile
          </button>

        </div>

      </div>

    </div>
  );
};

export default NgoProfile;