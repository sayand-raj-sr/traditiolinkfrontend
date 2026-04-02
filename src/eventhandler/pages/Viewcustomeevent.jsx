import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import EvenHeader from "../components/EvenHeader";
import Footer from "../../components/Footer";
import { FaRupeeSign } from "react-icons/fa";

import {
  FaCalendarAlt,
  FaClock,
  FaMapMarkerAlt,
  FaUsers,
  FaEnvelope,
} from "react-icons/fa";
import { viewAcustomeAPI } from "../../../services/allAPIs";

function Viewcustomeevent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [token, setToken] = useState("");
  const [event, setEvent] = useState({});

  useEffect(() => {
    const eventtoken = sessionStorage.getItem("token");
    if (eventtoken) {
      setToken(eventtoken);
    }
  }, []);

  const getsinglevent = async (id) => {
    try {
      const reqHeader = {
        Authorization: `Bearer ${token}`,
      };

      const response = await viewAcustomeAPI(id, reqHeader);
      console.log(response);
      setEvent(response.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (token) {
      getsinglevent(id);
    }
  }, [token, id]);

  return (
    <div className="bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 min-h-screen pt-10">
      <EvenHeader />

      <main className="max-w-4xl mx-auto px-6 py-10">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-indigo-600 font-semibold mb-6 hover:underline"
        >
          ← Back
        </button>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Banner with image + overlay + title */}
          <div className="relative h-64 w-full">
            <img
              src={
                event.imageUrl ||
                "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&q=80"
              }
              alt={event.title || "Event Banner"}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent flex items-center justify-center">
              <h1 className="text-3xl md:text-4xl font-extrabold text-white drop-shadow-lg text-center px-4">
                {event.title || "Event Title"}
              </h1>
            </div>
          </div>

          {/* Event details */}
          <div className="p-8 space-y-6 text-gray-700">
            <div className="flex items-center gap-3">
              <FaCalendarAlt className="text-indigo-500" />
              <span>{event.date}</span>
              <FaClock className="text-pink-500 ml-6" />
              <span>{event.time}</span>
            </div>

            <div className="flex items-center gap-3">
              <FaMapMarkerAlt className="text-green-500" />
              <span>{event.location}</span>
            </div>

            <div className="flex items-center gap-3">
              <FaUsers className="text-purple-500" />
              <span>
                {event.peopleCount} people • {event.type}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <FaEnvelope className="text-blue-500" />
              <span>{event.userMail}</span>
            </div>
            <div className="flex items-center gap-3">
             <FaRupeeSign className="text-blue-500" />
              <span>{event.price}</span>
            </div>

            <div>
              <span
                className={`px-4 py-2 rounded-full text-sm font-bold ${
                  event.status === "APPROVED"
                    ? "bg-green-100 text-green-600"
                    : event.status === "REJECTED"
                    ? "bg-red-100 text-red-600"
                    : "bg-yellow-100 text-yellow-600"
                }`}
              >
                {event.status}
              </span>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Viewcustomeevent;