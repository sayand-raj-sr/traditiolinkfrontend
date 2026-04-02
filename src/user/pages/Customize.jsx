import React, { useEffect, useState } from 'react';
import UserHeader from '../components/UserHeader';
import Footer from '../../components/Footer';
import { FaCalendarAlt, FaMapMarkerAlt, FaUsers, FaRegEdit, FaClock } from "react-icons/fa";
import { FaArrowLeft } from "react-icons/fa6";
import { useNavigate } from 'react-router-dom';
import { addCustomEventAPI } from '../../../services/allAPIs';

function Customize() {
  const navigate = useNavigate();
  const [token, setToken] = useState('');

  const [formData, setFormData] = useState({
    title: "",
    date: "",
    time: "",
    type: "",
    location: "",
    peopleCount: ""
  });

  useEffect(() => {
    const usertoken = sessionStorage.getItem('token');
    if (usertoken) {
      setToken(usertoken);
    }
  }, []);

  const handleReset = () => {
    setFormData({
      title: "",
      date: "",
      time: "",
      type: "",
      location: "",
      peopleCount: ""
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
    try {
      const reqHeader = { Authorization: `Bearer ${token}` };
      const response = await addCustomEventAPI(formData, reqHeader);
      console.log(response);
      if(response.status==201){
        alert(response.data.message)
      }
      else{
          alert(response.response.data.message)
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
      <UserHeader />

      <div className="max-w-5xl mx-auto m-20 shadow-2xl rounded-2xl overflow-hidden bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
        <div className="grid grid-cols-1 md:grid-cols-2">

          <div className="relative group">
            <img
              src="https://i.pinimg.com/736x/3e/29/a2/3e29a22289a25665000805637de5e821.jpg"
              alt="Event"
              className="w-full h-full object-cover transform group-hover:scale-105 transition duration-500"
            />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <h2 className="text-white text-4xl font-extrabold text-center px-4 drop-shadow-lg animate-pulse">
                Design Your Perfect Event ✨
              </h2>
            </div>
          </div>

          <div className="p-10 bg-white/80 backdrop-blur-lg">
            
            <FaArrowLeft
              className="text-3xl mb-6 cursor-pointer hover:text-yellow-400 transition-transform hover:scale-110"
              onClick={() => navigate('/user/events')}
            />

            <h1 className="text-3xl font-extrabold mb-8 flex items-center gap-3 text-indigo-700">
              <FaRegEdit /> Customize Your Event
            </h1>

            <form className="space-y-6" onSubmit={handleSubmit}>

              <div>
                <label className="block mb-2 font-semibold flex items-center gap-2 text-gray-700">
                  <FaRegEdit /> Event Title
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Enter Event Title"
                  className="w-full p-3 border rounded-lg bg-white/60 backdrop-blur-md text-black focus:ring-4 focus:ring-pink-400 transition"
                  required
                />
              </div>

            
              <div>
                <label className="block mb-2 font-semibold flex items-center gap-2 text-gray-700">
                  <FaCalendarAlt /> Event Date
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full p-3 border rounded-lg bg-white/60 backdrop-blur-md text-black focus:ring-4 focus:ring-indigo-400 transition"
                  required
                />
              </div>

              <div>
                <label className="block mb-2 font-semibold flex items-center gap-2 text-gray-700">
                  <FaClock /> Event Time
                </label>
                <input
                  type="time"
                  name="time"
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  className="w-full p-3 border rounded-lg bg-white/60 backdrop-blur-md text-black focus:ring-4 focus:ring-yellow-400 transition"
                  required
                />
              </div>

              <div>
                <label className="block mb-2 font-semibold flex items-center gap-2 text-gray-700">
                  <FaRegEdit /> Type of Event
                </label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="w-full p-3 border rounded-lg bg-white/60 backdrop-blur-md text-black focus:ring-4 focus:ring-purple-400 transition"
                  required
                >
                  <option value="">Select Event Type</option>
                  <option value="Kathakali">Kathakali</option>
                  <option value="Ottamthullal">Ottamthullal</option>
                  <option value="Mohiniyattam">Mohiniyattam</option>
                  <option value="Koodiyattam">Koodiyattam</option>
                  <option value="Theyyam">Theyyam</option>
                  <option value="Chakyar Koothu">Chakyar Koothu</option>
                  <option value="Thiruvathira">Thiruvathira</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block mb-2 font-semibold flex items-center gap-2 text-gray-700">
                  <FaMapMarkerAlt /> Location
                </label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  placeholder="Enter Location"
                  className="w-full p-3 border rounded-lg bg-white/60 backdrop-blur-md text-black focus:ring-4 focus:ring-green-400 transition"
                  required
                />
              </div>

              <div>
                <label className="block mb-2 font-semibold flex items-center gap-2 text-gray-700">
                  <FaUsers /> Number of People
                </label>
                <input
                  type="number"
                  name="peopleCount"
                  value={formData.peopleCount}
                  onChange={(e) => setFormData({ ...formData, peopleCount: e.target.value })}
                  min="1"
                  placeholder="Enter number of attendees"
                  className="w-full p-3 border rounded-lg bg-white/60 backdrop-blur-md text-black focus:ring-4 focus:ring-purple-400 transition"
                  required
                />
              </div>

              <div className="flex justify-end gap-4 pt-4">
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-6 py-3 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-lg hover:scale-105 transition-transform"
                >
                  Reset
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-lg hover:scale-105 transition-transform"
                >
                  Submit
                </button>
              </div>

            </form>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Customize;