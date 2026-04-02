import React, { useRef } from 'react';
import { FaArrowRight, FaCalendarCheck, FaUsers, FaMoneyBillWave } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';
import Footer from '../../components/Footer';
import EvenHeader from '../components/EvenHeader';
;

function EventHome() {
  const features = [
    {
      id: 1,
      title: "Manage Events",
      icon: <FaCalendarCheck />,
      desc: "Create, update, and manage traditional events easily.",
    },
    {
      id: 2,
      title: "Artist Coordination",
      icon: <FaUsers />,
      desc: "Connect with artists and manage bookings smoothly.",
    },
    {
      id: 3,
      title: "Secure Payments",
      icon: <FaMoneyBillWave />,
      desc: "Track payments and earnings in one place.",
    },
  ];

  return (
    <>
      <EvenHeader />
      <section
        style={{
          backgroundImage: 'url("https://static.theprint.in/wp-content/uploads/2023/01/Feature-Image-82.jpg")'
        }}
        className="h-screen flex items-center justify-center bg-cover bg-center relative">
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 text-center px-6">
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6"> Event Handler Dashboard</h1>
          <p className="text-lg md:text-2xl text-gray-200 max-w-3xl mx-auto mb-8">Manage cultural events, artists, bookings, and payments — all in one platform.</p>
          <Link to={'/event/dashboard'}><button className="bg-green-600 hover:bg-green-700 px-8 py-4 rounded-lg text-white font-bold flex items-center gap-2 mx-auto transition-all">
            Go to Dashboard <FaArrowRight /> </button></Link>
        </div>
      </section>

      <section className="py-16 px-6 md:px-20 bg-gradient-to-r from-green-50 to-green-100">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-green-800 mb-4">Your Role as an Event Handler</h2>
          <p className="text-lg text-green-900 max-w-3xl mx-auto">
            As an event handler, you are the bridge between tradition and celebration.
            TradiTioLink empowers you to organize Kerala’s cultural events professionally
            and efficiently.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-10 items-center">
          <img src="https://i.pinimg.com/736x/65/5c/dd/655cddd04b465d184653ebfe2b728e11.jpg" alt="Event Management" className="rounded-xl w-full md:w-96 h-72 object-cover shadow-lg" />

          <div>
            <p className="text-green-900 text-lg text-justify">
              From Theyyam and Kathakali to temple festivals and traditional ceremonies,
              TradiTioLink helps you manage everything digitally. Create events, assign
              artists, accept bookings, and track revenue without paperwork.
            </p>
            <Link to={'/event/viewevent'}><button className="mt-6 bg-green-800 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-bold flex items-center gap-2">Create New Event <FaArrowRight /> </button></Link>
          </div>
        </div>
      </section>

      <section className="py-16 px-6 md:px-20 bg-white" >
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4"> What You Can Do</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">Powerful tools designed for professional event handlers.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((item) => (
            <div key={item.id} className="bg-green-50 p-8 rounded-xl shadow-lg text-center hover:scale-105 transition-all">
              <div className="text-4xl text-green-700 mb-4 flex justify-center">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-gray-700">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
      <Footer />

    </>
  );
}

export default EventHome;
