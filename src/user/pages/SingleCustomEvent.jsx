import React, { useEffect, useState } from "react";
import {
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaClock,
  FaMoneyBillWave,
  FaTags,
  FaCreditCard,
} from "react-icons/fa";
import { MdPending, MdOutlineVerified } from "react-icons/md";
import { useParams } from "react-router-dom";
import UserHeader from "../components/UserHeader";
import Footer from "../../components/Footer";
import {
  customepaymentAPI,
  viewAcustomeventuserAPI,
} from "../../../services/allAPIs";

function SingleCustomEvent() {
  const { id } = useParams();

  const [token, setToken] = useState("");
  const [eventdetails, setEventDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  /* ================= TOKEN ================= */
  useEffect(() => {
    const usertoken = sessionStorage.getItem("token");
    if (usertoken) setToken(usertoken);
  }, []);

  /* ================= FETCH EVENT ================= */
  useEffect(() => {
    if (!token || !id) return;

    const fetchEvent = async () => {
      try {
        const reqHeader = { Authorization: `Bearer ${token}` };
        const response = await viewAcustomeventuserAPI(id, reqHeader);
        setEventDetails(response.data);
      } catch (err) {
        console.error("Error fetching event:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [token, id]);

  /* ================= PAYMENT ================= */
  const makepayment = async () => {
    if (!eventdetails) return;

    const reqBody = {
      _id: eventdetails._id,
      name: eventdetails.title,
      type: eventdetails.type,
      time: eventdetails.time,
      peopleCount: eventdetails.peopleCount,
      location: eventdetails.location,
      imageUrl: eventdetails.imageUrl,
      price: eventdetails.price,
    };

    try {
      const reqHeader = { Authorization: `Bearer ${token}` };
      const response = await customepaymentAPI(reqBody, reqHeader);

      console.log("Stripe session response:", response.data);

      window.location.href = response.data.sessionUrl;
    } catch (err) {
      console.error("Payment error:", err);
    }
  };

  /* ================= UI ================= */
  if (loading) return <p className="text-center mt-20">Loading...</p>;
  if (!eventdetails) return <p className="text-center mt-20">Event not found</p>;

  return (
    <>
      <UserHeader />

      <div className="min-h-screen bg-gray-50">
        {/* IMAGE */}
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1501281668745-f7f57925c3b4"
            alt="event"
            className="w-full h-[420px] object-cover"
          />

          {/* STATUS */}
          <div
            className={`absolute top-20 right-6 flex items-center gap-2 px-5 py-2 rounded-full font-bold text-sm shadow-md
              ${
                eventdetails.status === "APPROVED"
                  ? "bg-green-100 text-green-700"
                  : "bg-yellow-100 text-yellow-700"
              }`}
          >
            {eventdetails.status === "APPROVED" ? (
              <>
                <MdOutlineVerified /> Approved
              </>
            ) : (
              <>
                <MdPending /> Pending
              </>
            )}
          </div>
        </div>

        {/* CONTENT */}
        <div className="max-w-5xl mx-auto -mt-24 relative z-10 px-4 pb-20">
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <h1 className="text-4xl font-extrabold text-gray-800">
              {eventdetails.title}
            </h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mt-6 text-gray-600">
              <div className="flex items-center gap-3">
                <FaCalendarAlt className="text-blue-500" />
                <span>
                  {new Date(eventdetails.date).toLocaleDateString()}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <FaClock className="text-blue-500" />
                <span>{eventdetails.time}</span>
              </div>

              <div className="flex items-center gap-3">
                <FaMoneyBillWave className="text-blue-500" />
                <span>₹{eventdetails.price}</span>
              </div>

              <div className="flex items-center gap-3">
                <FaTags className="text-blue-500" />
                <span>{eventdetails.type}</span>
              </div>
            </div>

            <div className="flex items-center gap-3 mt-5 text-gray-600">
              <FaMapMarkerAlt className="text-blue-500" />
              <span>{eventdetails.location}</span>
            </div>

            <hr className="my-6" />

            <p className="text-gray-600 leading-relaxed">
              {eventdetails.description}
            </p>

            {/* PAYMENT */}
            {eventdetails.status === "APPROVED" && (
              <div className="mt-10">
                <button
                  onClick={makepayment}
                  className="w-full sm:w-auto flex items-center justify-center gap-3 px-10 py-4 rounded-xl bg-green-600 text-white font-bold text-lg hover:bg-green-700 transition"
                >
                  <FaCreditCard />
                  Proceed to Payment
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default SingleCustomEvent;
