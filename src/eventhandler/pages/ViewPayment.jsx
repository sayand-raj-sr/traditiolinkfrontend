import React, { useState } from "react";
import EvenHeader from "../components/EvenHeader";
import Footer from "../../components/Footer";

function ViewPayment() {
  const payments = [
    { id: 1, event: "Theyyam Festival", total: 5000, paid: 3000, status: "Pending" },
    { id: 2, event: "Kathakali Night", total: 4000, paid: 4000, status: "Paid" },
    { id: 3, event: "Bharathanatyam Show", total: 3500, paid: 3500, status: "Paid" },
  ];

  return (
    <>
       <EvenHeader/>
       <div className="w-full h-64 md:h-80 overflow-hidden rounded-xl mb-6 shadow-lg">
        <img
            src="https://wallpapercave.com/wp/wp6544942.jpg"
            alt="Event Banner"
            className="w-full h-full object-cover"/>
      </div>
      <div className="p-8 bg-gray-50 min-h-screen">
        <h2 className="text-3xl font-bold text-green-800 mb-6 text-center">Payments</h2>
        <div className="bg-white shadow rounded-xl p-6">
          <div className="grid grid-cols-4 gap-4 font-semibold border-b pb-2 mb-2 text-gray-700">
            <span>Event</span>
            <span>Total Amount</span>
            <span>Paid Amount</span>
            <span>Status</span>
          </div>

          {payments.map(p => (
            <div key={p.id} className="grid grid-cols-4 gap-4 items-center py-2 ">
              <span>{p.event}</span>
              <span>₹{p.total}</span>
              <span>₹{p.paid}</span>
              <span className={`font-semibold ${p.status === "Paid" ? "text-green-600" : "text-yellow-600"}`}>{p.status} </span>
            </div>
          ))}
        </div>
      </div>
      <Footer/>
    </>
  );
}

export default ViewPayment;
