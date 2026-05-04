import React from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { VscDashboard, VscVm, VscPass, VscSettingsGear } from "react-icons/vsc";
import { IoIosArrowBack } from "react-icons/io";

const DashboardLayout = () => {
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.profile);

  const navLinks = [
    {
      icon: VscDashboard,
      label: "My Profile",
      path: "/dashboard/my-profile"
    },
    {
      icon: VscVm,
      label: "Cart",
      path: "/dashboard/cart"
    },
    {
      icon: VscPass,
      label: "Enrolled Courses",
      path: "/dashboard/enrolled-courses"
    },
    {
      icon: VscSettingsGear,
      label: "Settings",
      path: "/dashboard/settings"
    }
  ];

  return (
    <div className="flex min-h-[calc(100vh-160px)] bg-richblack-900">
      {/* Sidebar */}
      <div className="w-[280px] bg-richblack-800 border-r border-richblack-700">
        <div className="flex flex-col">
          <div 
            className="flex items-center gap-3 p-6 border-b border-richblack-700 cursor-pointer hover:bg-richblack-700"
            onClick={() => navigate("/")}
          >
            <IoIosArrowBack className="text-lg" />
            <p className="text-lg font-medium">Back to Home</p>
          </div>
          <div className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <img 
                src={user?.image} 
                className="w-12 h-12 rounded-full object-cover"
                alt="Avatar"
              />
              <div>
                <p className="font-semibold text-richblack-5">{user?.firstName} {user?.lastName}</p>
                <p className="text-sm text-richblack-400">{user?.accountType}</p>
              </div>
            </div>
            <nav className="space-y-2">
              {navLinks.map((link, index) => (
                <button
                  key={index}
                  onClick={() => navigate(link.path)}
                  className="w-full flex items-center gap-3 p-3 text-richblack-400 hover:text-richblack-50 hover:bg-richblack-700 rounded-lg transition-all"
                >
                  <link.icon className="text-lg" />
                  <span>{link.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>
      </div>
      
      {/* Main Content */}
      <div className="flex-1 p-8">
        <Outlet />
      </div>
    </div>
  );
};

export default DashboardLayout;

