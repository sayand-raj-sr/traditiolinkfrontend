import React, { useEffect, useState } from "react";
import UserHeader from "../components/UserHeader";
import Footer from "../../components/Footer";
import { useParams } from "react-router-dom";
import { paymentAPI, viewAEventAPI } from "../../../services/allAPIs";
import { serverURL } from "../../../services/serverURL";
import { Button } from "flowbite-react";
import { loadStripe } from "@stripe/stripe-js";

function ViewEvent() {
  const [token, setToken] = useState("");
  const [aevent, setAevent] = useState(null);
  const [ticketCount, setTicketCount] = useState(1);

  const { id } = useParams();

  useEffect(() => {
    const usertoken = sessionStorage.getItem("token");
    if (usertoken) setToken(usertoken);
  }, []);

  useEffect(() => {
    if (token && id) viewaevent(id);
  }, [token, id]);

  const viewaevent = async (id) => {
    try {
      const reqHeader = { Authorization: `Bearer ${token}` };
      const response = await viewAEventAPI(id, reqHeader);
      setAevent(response.data);
    } catch (err) {
      console.log(err);
    }
  };

  const makepayment = async () => {
  if (!aevent) return;

  const reqBody = {
    _id: aevent._id,
    name: aevent.title,
    type: aevent.type,
    time: aevent.time,
    category: aevent.category,
    location: aevent.location,
    imageUrl: aevent.imageurl,
    quantity: ticketCount,
    price: aevent.price,
    totalAmount: aevent.price * ticketCount,
  };

  try {
    const reqHeader = { Authorization: `Bearer ${token}` };
    const response = await paymentAPI(reqBody, reqHeader);
    console.log(response);
    window.location.href = response.data.sessionUrl;
  } catch (err) {
    console.log(err);
  }
};


  return (
    <>
      <UserHeader />

      {aevent ? (
        <div>
          <section className="relative h-[70vh]">
            <img src={aevent.imageurl} alt="Event" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/50 flex items-end">
              <div className="max-w-7xl mx-auto px-6 pb-12 text-white">
                <h1 className="text-5xl font-extrabold mb-4">{aevent.title}</h1>
                <div className="flex flex-wrap gap-4 text-lg justify-center">
                  <span className="bg-white/20 px-4 py-2 rounded-full">
                    📅 {new Date(aevent.date).toLocaleDateString()}
                  </span>
                  <span className="bg-white/20 px-4 py-2 rounded-full">
                    📍 {aevent.location}
                  </span>
                </div>
              </div>
            </div>
          </section>

          <section className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold mb-4">About the Event</h2>
              <p className="leading-relaxed text-lg mb-6">
                {aevent.description.slice(0, 300)}
              </p>
              <p className="leading-relaxed text-lg">
                {aevent.description.slice(301)}
              </p>
            </div>

            <div className="rounded-2xl shadow-xl p-8 h-fit">
              <h3 className="text-2xl font-bold mb-6">Event Details</h3>

              <ul className="space-y-4 text-gray-700">
                <li className="flex justify-between">
                  <span className="font-medium">Date</span>
                  <span>{new Date(aevent.date).toLocaleDateString()}</span>
                </li>
                <li className="flex justify-between">
                  <span className="font-medium">Time</span>
                  <span>{aevent.time}</span>
                </li>
                <li className="flex justify-between">
                  <span className="font-medium">Venue</span>
                  <span>{aevent.location}</span>
                </li>
                <li className="flex justify-between">
                  <span className="font-medium">Entry Fee</span>
                  <span className="text-green-600 font-semibold">
                    {aevent.price > 0 ? (
                      aevent.price
                    ) : (
                      <span className="text-white font-bold rounded bg-green-700 px-4 py-1">
                        Free
                      </span>
                    )}
                  </span>
                </li>
              </ul>

              {aevent.price === 0 ? (
                <p className="text-lg md:text-xl font-medium tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-green-900 to-red-400 text-center italic pt-7">
                  "Join and experience vibrant cultural moments"
                </p>
              ) : (
                <>
                  <div className="flex items-center gap-3 mt-5">
                    <Button
                      onClick={() => setTicketCount(ticketCount - 1)}
                      disabled={ticketCount <= 1}
                    >
                      -
                    </Button>
                    <span>{ticketCount}</span>
                    <Button onClick={() => setTicketCount(ticketCount + 1)}>
                      +
                    </Button>
                  </div>

                  <button
                    onClick={makepayment}
                    className="w-full mt-8 py-3 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-lg font-semibold hover:scale-105 transition"
                  >
                    Book Now
                  </button>
                </>
              )}
            </div>
          </section>

          <section className="max-w-7xl mx-auto px-6 pb-20">
            <h2 className="text-3xl font-bold mb-6">Event Gallery</h2>
            <div className="flex gap-6 flex-wrap">
              {aevent.eventImages &&
                aevent.eventImages.map((img, index) => (
                  <img
                    key={index}
                    src={`${serverURL}/uploads/${img}`}
                    alt={`Event image ${index + 1}`}
                    className="rounded-xl object-cover h-64 w-64"
                    loading="lazy"
                  />
                ))}
            </div>
          </section>
        </div>
      ) : (
        <p>Loading...</p>
      )}

      <Footer />
    </>
  );
}

export default ViewEvent;
