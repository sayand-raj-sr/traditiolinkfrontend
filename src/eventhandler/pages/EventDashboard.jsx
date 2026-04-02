import React from "react";
import { MdEventAvailable } from "react-icons/md";
import { FaClipboardList } from "react-icons/fa";
import { HiCurrencyRupee } from "react-icons/hi2";
import EvenHeader from "../components/EvenHeader";
import Footer from "../../components/Footer";

function EventDashboard() {
  return (
    <>
    <EvenHeader/>
    <div className="p-6 bg-gray-100 min-h-screen mt-20">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 text-center">Dashboard</h1>
        <p className="text-gray-500 mt-1 text-center">Event analytics overview</p>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-[url('https://i.pinimg.com/736x/13/50/bd/1350bd52d25c1790feac5cc3f7c40fac.jpg')] text-white rounded-2xl shadow-xl p-6 hover:scale-105 transition">
          <div className="flex justify-between items-center">
            <div>
              <h3>Total Events</h3>
              <h2 className="text-4xl font-bold mt-2">120</h2>
            </div>
            <MdEventAvailable className="text-6xl opacity-20" />
          </div>
        </div>

        <div className="bg-[url('https://tse1.explicit.bing.net/th/id/OIP.wECDmwx1D9QA6XR8x9PNBAHaF7?rs=1&pid=ImgDetMain&o=7&rm=3')] text-white rounded-2xl shadow-xl p-6 hover:scale-105 transition">
          <div className="flex justify-between items-center">
            <div>
              <h3>Total Bookings</h3>
              <h2 className="text-4xl font-bold mt-2">340</h2>
            </div>
            <FaClipboardList className="text-6xl opacity-20" />
          </div>
        </div>

        <div className="bg-[url('https://i.pinimg.com/1200x/52/2f/3b/522f3ba37caa918b52e22dd6a5c8a38a.jpg')] text-white rounded-2xl shadow-xl p-6 hover:scale-105 transition">
          <div className="flex justify-between items-center">
            <div>
              <h3>Earnings</h3>
              <h2 className="text-4xl font-bold mt-2 flex items-center">
                <HiCurrencyRupee className="mr-1" /> 2,45,000
              </h2>
            </div>
            <HiCurrencyRupee className="text-6xl opacity-20" />
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mt-10">
        <div className="bg-white rounded-2xl shadow-lg p-6 h-80">
          <h3 className="text-lg font-semibold text-gray-700 mb-4">
            Monthly Bookings
          </h3>
          <div className="h-full flex items-center justify-center  rounded-xl text-gray-400">
            Bar Chart Here
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow-lg p-6 h-80">
          <h3 className="text-lg font-semibold text-gray-700 mb-4">
            Earnings Distribution
          </h3>
          <div className="h-full flex items-center justify-center  rounded-xl text-gray-400">
            Pie Chart Here
          </div>
        </div>
      </div>
    </div>
    <Footer/>
    </>
  );
}

export default EventDashboard;
