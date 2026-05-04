import React from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const { cart } = useSelector((state) => state.cart);
  const navigate = useNavigate();

  return (
    <div className="w-11/12 max-w-[1000px] mx-auto py-10 text-richblack-5">
      <h1 className="text-3xl font-bold mb-10">Shopping Cart</h1>
      {cart && cart.length > 0 ? (
        <div className="bg-richblack-800 p-8 rounded-xl">
          <p className="text-lg mb-4">Your cart items will appear here (integrate with cartSlice).</p>
          <div className="flex gap-4">
            <button 
              className="px-6 py-2 bg-richblack-700 text-richblack-5 rounded-lg hover:bg-richblack-600 transition-all"
              onClick={() => navigate("/dashboard/my-profile")}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      ) : (
        <div className="text-center py-20 bg-richblack-800 rounded-xl">
          <p className="text-2xl mb-4">Your cart is empty</p>
          <button 
            className="px-8 py-3 bg-yellow-50 text-richblack-900 rounded-lg font-semibold hover:bg-yellow-100 transition-all"
            onClick={() => navigate("/")}
          >
            Browse Courses
          </button>
        </div>
      )}
    </div>
  );
};

export default Cart;

