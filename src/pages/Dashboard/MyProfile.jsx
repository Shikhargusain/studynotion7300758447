import React from "react";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const MyProfile = () => {
  const { user } = useSelector((state) => state.profile);
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch fresh profile data
    if (user) {
      // Dispatch getUserDetails from profileAPI.js later after implementing thunk
      console.log("User already loaded:", user);
    } else {
      navigate("/login");
    }
  }, [user, navigate]);

  return (
    <div className="w-11/12 max-w-[1000px] mx-auto py-10 flex flex-col gap-10 text-richblack-5">
      <h1 className="text-3xl font-bold text-richblack-5">My Profile</h1>
      {user ? (
        <div className="flex flex-col gap-10 p-8 bg-richblack-800 rounded-xl">
          <div className="flex flex-col lg:flex-row gap-10 items-center lg:items-start">
            <img
              src={user.image}
              alt="Profile"
              className="aspect-square w-40 rounded-full object-cover border-4 border-richblack-700"
            />
            <div className="flex-1 flex flex-col gap-4">
              <p className="text-xl font-bold text-richblack-5">{`${user.firstName} ${user.lastName}`}</p>
              <p className="text-base">{user.email}</p>
              <p className="text-sm text-richblack-400">Account Type: {user.accountType}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={() => navigate("/dashboard/settings")}
              className="px-6 py-2 bg-richblack-700 text-richblack-5 rounded-lg hover:bg-richblack-600 transition-all"
            >
              Edit Profile
            </button>
            <button 
              onClick={() => navigate("/dashboard/cart")}
              className="px-6 py-2 bg-richblack-700 text-richblack-5 rounded-lg hover:bg-richblack-600 transition-all"
            >
              View Cart
            </button>
          </div>
        </div>
      ) : (
        <p>Loading profile...</p>
      )}
    </div>
  );
};

export default MyProfile;

