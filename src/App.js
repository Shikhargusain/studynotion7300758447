import "./App.css";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Navbar from "./components/core/HomPage/commen/Navbar";
import OpenRoute from "./components/core/auth/OpenRoute";
import ProtectedRoute from "./components/core/auth/ProtectedRoute";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import About from "./pages/About";
import ForgotPassword from "./pages/ForgotPassword";
import UpdatePassword from "./pages/UpdatePassword";
import VerifyEmail from "./pages/VerifyEmail";
import DashboardLayout from "./pages/Dashboard/DashboardLayout";
import MyProfile from "./pages/Dashboard/MyProfile";
import Cart from "./pages/Dashboard/Cart";
import Settings from "./pages/Dashboard/Settings";

function App() {
  return (
    <div className="w-screen min-h-screen bg-richblack-900 flex flex-col font-inter">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="about" element={<About />} />
        
        {/* Open Routes */}
        <Route
          path="login"
          element={
            <OpenRoute>
              <Login />
            </OpenRoute>
          }
        />
        <Route
          path="signup"
          element={
            <OpenRoute>
              <Signup />
            </OpenRoute>
          }
        />
        <Route
          path="forgot-password"
          element={
            <OpenRoute>
              <ForgotPassword />
            </OpenRoute>
          }
        />
        <Route
          path="update-password/:id"
          element={
            <OpenRoute>
              <UpdatePassword />
            </OpenRoute>
          }
        />
        <Route
          path="verify-email"
          element={
            <OpenRoute>
              <VerifyEmail />
            </OpenRoute>
          }
        />
        
        {/* Protected Dashboard Routes */}
        <Route 
          path="dashboard" 
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route path="my-profile" element={<MyProfile />} />
          <Route path="cart" element={<Cart />} />
          <Route path="settings" element={<Settings />} />
          <Route path="enrolled-courses" element={<div>Enrolled Courses - Coming Soon</div>} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
