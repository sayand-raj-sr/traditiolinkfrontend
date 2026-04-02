import React from 'react';
import EvenHeader from '../components/EvenHeader';
import Footer from '../../components/Footer';

const Eventdetails = () => {
  return (
    <>
    <EvenHeader/>
    <div className="min-h-screen bg-gray-100 p-6 mt-10">
      <div className="bg-white rounded-xl shadow p-6 mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Event Name</h1>
        <p className="text-gray-500 mt-2">Location: | Date:</p>
      </div>
      <div className="bg-white rounded-xl shadow overflow-hidden mb-6">
        <img  src="https://1.bp.blogspot.com/-Flz-qlsUmLk/XTWnyCZ12EI/AAAAAAAAAHA/FMPXWWuNIKsZvv_jZPM0JHHp5E5JMDRrgCLcBGAs/s640/Kathakali-Dance.jpg"  alt="Event Banner" className="w-full h-64 object-cover"/>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Event Details</h2>
          <p className="text-gray-600 mb-2"><span className="font-semibold">Date:</span> 10 Dec 2025</p>
          <p className="text-gray-600 mb-2"><span className="font-semibold">Time:</span> 6:00 PM - 10:00 PM</p>
          <p className="text-gray-600 mb-2"><span className="font-semibold">Venue:</span> bank auditorium,thalassery</p>
          <p className="text-gray-600"><span className="font-semibold">Tickets:</span> ₹500 onwards</p>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Artists / Performers</h2>
          <ul className="space-y-2">
            <li className="text-gray-600">Artist 1</li>
            <li className="text-gray-600">Artist 2</li>
            <li className="text-gray-600">Artist 3</li>
          </ul>
        </div>
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Booking Info</h2>
          <p className="text-gray-600 mb-2">Payment Status: Paid</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow p-6 mt-6">
        <h2 className="text-xl font-semibold mb-4">About the Event</h2>
        <p className="text-gray-600">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam. 
          Sed nisi. Nulla quis sem at nibh elementum imperdiet. Duis sagittis ipsum. Praesent mauris.
        </p>
      </div>
    </div>
    <Footer/>
    </>
  );
};

export default Eventdetails;
