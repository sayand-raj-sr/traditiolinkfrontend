import React from "react";
import { Link } from "react-router-dom";
import UserHeader from "../components/UserHeader";
import Footer from "../../components/Footer";

function PaymentSuccess() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-[#fdf6e3] to-[#fff7ea]">
      <UserHeader />

      <main className="flex-grow flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-2xl bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl border border-[#f1d3a1] overflow-hidden">
          
          {/* Top Banner */}
          <div className="bg-gradient-to-r from-[#b26f2f] to-[#f2c96d] p-6">
            <h1 className="text-4xl font-extrabold text-white text-center">
              TraditioLink
            </h1>
            <p className="text-center text-white/90 mt-2">
              Your ticket is confirmed 🎫✨
            </p>
          </div>

          {/* Content */}
          <div className="p-8 text-center">
            <div className="mx-auto w-28 h-28 rounded-full bg-[#fdf0d5] border border-[#f1d3a1] flex items-center justify-center shadow-lg">
              <img
                src="https://www.lappymaker.com/images/greentick-unscreen.gif"
                alt="Success"
                className="w-24 h-24"
              />
            </div>

            <h2 className="mt-6 text-3xl font-extrabold text-[#8b3e0f]">
              Payment Successful!
            </h2>

            <p className="mt-3 text-lg text-[#6b4a2a]">
              Thank you for booking with TraditioLink. <br />
              Your seat is confirmed for the cultural event.
            </p>

            {/* Buttons */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <Link to="/user/events">
                <button className="w-full px-6 py-3 rounded-full bg-[#8b3e0f] hover:bg-[#a14d20] text-white font-semibold transition duration-300 shadow-md">
                  Book More Events
                </button>
              </Link>

              <Link to="/user/mybookings">
                <button className="w-full px-6 py-3 rounded-full bg-white border border-[#8b3e0f] text-[#8b3e0f] font-semibold hover:bg-[#fff3e5] transition duration-300 shadow-sm">
                  View My Bookings
                </button>
              </Link>
            </div>

            <div className="mt-10 text-[#6b4a2a] text-sm">
              <p>
                You will receive a confirmation message shortly.
              </p>
              <p className="mt-2">
                For support, contact{" "}
                <span className="font-semibold text-[#8b3e0f]">
                  support@traditiolink.com
                </span>
              </p>
            </div>
          </div>

          {/* Footer Text */}
          <div className="bg-[#fff3e5] border-t border-[#f1d3a1] p-4 text-center text-[#8b3e0f] font-medium">
            🌿 Embrace Tradition. Experience Culture. 🌿
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default PaymentSuccess;
