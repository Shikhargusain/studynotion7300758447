import React from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const Settings = () => {
  const { user } = useSelector((state) => state.profile);
  const navigate = useNavigate();

  return (
    <div className="w-11/12 max-w-[1000px] mx-auto py-10 flex flex-col gap-8 text-richblack-5">
      <h1 className="text-3xl font-bold">Settings</h1>
      <div className="bg-richblack-800 p-8 rounded-xl flex flex-col gap-6">
        <div>
          <h2 className="text-xl font-semibold mb-4">Account Details</h2>
          <p className="text-lg mb-2">{user?.email}</p>
          {/* Add form for update profile later */}
          <button className="px-6 py-2 bg-richblack-700 rounded-lg hover:bg-richblack-600 mt-4">
            Update Profile
          </button>
        </div>
        <div>
          <h2 className="text-xl font-semibold mb-4">Change Password</h2>
          <p>Coming soon...</p>
        </div>
        <div className="flex gap-4 mt-8">
          <button 
            className="px-6 py-2 bg-yellow-50 text-richblack-900 rounded-lg font-semibold hover:bg-yellow-100"
            onClick={() => navigate("/dashboard/my-profile")}
          >
            Back to Profile
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;

