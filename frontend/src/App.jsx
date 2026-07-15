import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";

import DonorDashboard from "./pages/donor/DonorDashboard";
import NgoDashboard from "./pages/ngo/NgoDashboard";
import AdminDashboard from "./pages/admin/AdminDashboard";

import DonationHistory from "./pages/ngo/DonationHistory";
import NgoProfile from "./pages/ngo/NgoProfile";
import PickupSchedule from "./pages/ngo/PickupSchedule";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/donor-dashboard"
          element={<DonorDashboard />}
        />

        <Route
          path="/ngo-dashboard"
          element={<NgoDashboard />}
        />

        <Route
          path="/admin-dashboard"
          element={<AdminDashboard />}
        />

        <Route
          path="/ngo-profile"
          element={<NgoProfile />}
        />

        <Route
          path="/donation-history"
          element={<DonationHistory />}
        />

        <Route
          path="/pickup-schedule"
          element={<PickupSchedule />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;