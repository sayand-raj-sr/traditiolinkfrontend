import React, { useEffect, useState } from 'react';
import {
  FaArrowRight,
  FaWhatsapp,
  FaInstagram,
  FaFacebook,
  FaFire
} from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import UserHeader from '../components/UserHeader';
import Carousel from '../../components/Carousel';
import Footer from '../../components/Footer';
import { gethomeeventAPI } from '../../../services/allAPIs';

function Landingpage() {
  const [events, setEvents] = useState([]); 
  const navigate = useNavigate();

  const cards = [
    { id: 1, title: "Kathakali", img: "https://th.bing.com/th/id/OIP.jPzIBvnhuvb4kVhkgJP1VgHaJQ?w=208&h=260&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1" },
    { id: 2, title: "Bharathanathyam", img: "https://wallpaperaccess.com/full/1315407.jpg" },
    { id: 3, title: "Theyyam", img: "https://i.pinimg.com/1200x/f0/b0/b9/f0b0b97b25cdc9d77e8c048b6033f822.jpg" },
    { id: 4, title: "Thiruvathira", img: "https://i.pinimg.com/1200x/27/02/cf/2702cf87ceedec7aa265893cc3bb4c87.jpg" },
  ];

  const displyevents = async () => {
    try {
      const response = await gethomeeventAPI();
      console.log(response);
      setEvents(response.data);
    } catch (error) {
      console.error("Failed to fetch events:", error);
    }
  };

  useEffect(() => {
    displyevents();
  }, []);

  return (
    <div className="relative min-h-screen">
      <UserHeader />

      {/* Hero Section */}
      <section
        style={{
          backgroundImage:
            'url("https://images.pexels.com/photos/27489411/pexels-photo-27489411.jpeg?cs=srgb&dl=pexels-nandhukumar-27489411.jpg&fm=jpg")',
        }}
        className="h-screen bg-cover bg-center bg-fixed relative flex items-center justify-center"
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 text-center px-6">
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6"> Welcome to TradiTioLink</h1>
          <p className="text-lg md:text-2xl text-gray-200 max-w-3xl mx-auto mb-8"> Discover India’s rich cultural heritage — traditions, festivals, art forms, rituals, and stories.</p>
          <button onClick={() => navigate('/user/events')}
            className="bg-green-600 hover:bg-green-700 text-white font-bold px-8 py-3 rounded-lg shadow-lg flex items-center gap-2 mx-auto transition-transform hover:scale-105 active:scale-95">
            Explore Events<FaArrowRight />
          </button>
        </div>
      </section>

      {/* Cultural Soul Section */}
      <section className="py-24 px-6 md:px-20 relative overflow-hidden ">
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <div className="absolute top-10 left-10 w-64 h-64 bg-green-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-64 h-64 bg-yellow-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse"></div>
        </div>

        <div className="relative max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="relative w-full lg:w-1/2 flex items-center justify-center">
              <div className="relative z-10 w-4/5">
                <img
                  src="https://i.pinimg.com/736x/65/5c/dd/655cddd04b465d184653ebfe2b728e11.jpg"
                  alt="Kathakali"
                  className="rounded-3xl shadow-2xl w-full h-[450px] object-cover border-8 border-white"
                />
              </div>
              <div className="absolute -bottom-10 -right-4 z-20 w-1/2 hidden md:block">
                <img
                  src="https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExaTBqNnNsM2JrNTdmdWRiYXVpcXM5N3g4OTVnOTJlM29hNXM0NmJ6NiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/V4PU596v8KTp2PBnYz/giphy.webp"
                  alt="Festival"
                  className="rounded-2xl shadow-2xl w-full h-64 object-cover border-4 border-white transform rotate-3 hover:rotate-0 transition-transform duration-500"
                />
              </div>
              <div className="absolute -top-6 -left-6 z-20 bg-green-600 text-white p-6 rounded-2xl shadow-xl hidden sm:block">
                <p className="text-3xl font-bold italic leading-none">100+</p>
                <p className="text-xs uppercase tracking-widest mt-1">Traditions</p>
              </div>
            </div>

            <div className="w-full lg:w-1/2 space-y-8">
              <div className="relative">
                <span className="text-green-600 font-bold tracking-[0.2em] uppercase text-sm mb-2 block">Our Cultural Soul</span>
                <h2 className="text-4xl md:text-6xl font-black text-gray-900 leading-tight">
                  Traditions That <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-green-400">Breathe</span>
                </h2>
                <div className="w-20 h-1.5 bg-green-600 mt-4 rounded-full"></div>
              </div>
              <div className="space-y-6 text-gray-600">
                <p className="text-lg md:text-xl leading-relaxed font-medium">TraditioLink is a digital sanctuary for the spirit of Kerala.</p>
                <p className="text-lg leading-relaxed text-justify">Just as <span className="text-green-700 font-semibold italic underline decoration-green-200 underline-offset-4">Theyyam</span> transforms a human into a divine vessel, our platform distills centuries of rituals into a living story.</p>
              </div>
              <div className="pt-6 flex flex-wrap gap-4">
                <button onClick={() => navigate('/user/about')}
                  className="group relative inline-flex items-center gap-3 bg-gray-900 text-white px-8 py-4 rounded-full overflow-hidden transition-all hover:bg-green-600 shadow-lg">
                  <span className="relative z-10 font-bold uppercase tracking-wider text-sm">Explore Our Story</span>
                  <FaArrowRight className="relative z-10 group-hover:translate-x-2 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-16 px-5 md:px-20 ">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-green-600 mb-4">Our Cultural Gallery</h2>
          <p className="text-lg text-gray-600">Explore the vibrant festivals, dances, and rituals of Kerala.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {cards.map(card => (
            <div key={card.id} className="group relative rounded-xl overflow-hidden shadow-lg transform hover:scale-105 transition-all duration-300">
              <img src={card.img} alt={card.title} className="w-full h-64 object-cover" />
              <div className="absolute bottom-0 w-full bg-black/60 backdrop-blur-sm text-white text-center py-2 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-lg font-semibold">{card.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Trending Section */}
      <section className="py-20 px-5 md:px-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-orange-800 mb-4 flex justify-center items-center gap-2">
            <FaFire className="text-orange-600 animate-bounce" /> Trending Events
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {events.length > 0 ? (
            events.map((item, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-2xl transition-all">
                <img src={item.imageurl} alt={item.title} className="w-full h-56 object-cover" />
                <div className="p-5">
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-gray-500 mb-4 text-sm line-clamp-2">{item.description}</p>
                  <button onClick={() => navigate('/user/events')} className="text-orange-700 font-semibold flex items-center gap-2 hover:gap-3 transition-all">
                    Explore Event <FaArrowRight />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center text-gray-400 py-10">Loading exciting events...</div>
          )}
        </div>
      </section>
      
      <Carousel/>

      <section className="flex flex-col md:flex-row p-10 m-5 md:mx-20  rounded-3xl shadow-xl gap-8 border border-gray-100">
        <img src="https://i.pinimg.com/736x/a5/67/88/a56788b086071792e61b397561b6f02a.jpg" alt="Contact" className="w-full md:w-64 h-64 object-cover rounded-2xl shadow-md" />
        <div className="flex flex-col justify-center">
          <h1 className="text-4xl font-black mb-3 text-gray-900">Get in Touch</h1>
          <p className="text-lg text-gray-600 mb-6">We’re always happy to help with questions or partnerships.</p>
          <button onClick={() => navigate('/user/contact')} className="bg-green-600 hover:bg-green-700 transition-all px-8 py-4 rounded-xl text-white font-bold flex items-center gap-2 w-max shadow-lg active:scale-95">
            Contact Us <FaArrowRight />
          </button>
          <div className="flex gap-6 mt-8 text-2xl">
            <FaInstagram className="text-[#E1306C] cursor-pointer hover:scale-125 transition-transform" />
            <FaWhatsapp className="text-[#25D366] cursor-pointer hover:scale-125 transition-transform" />
            <FaFacebook className="text-[#1877F2] cursor-pointer hover:scale-125 transition-transform" />
          </div>
        </div>
      </section>

      <Footer />

      <div className="fixed bottom-8 right-8 z-[100] group">
        <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none">
          <div className="bg-gray-900 text-white text-xs font-bold py-2 px-4 rounded-lg shadow-xl whitespace-nowrap">
            Need help? Chat with us!
          </div>
        </div>

      <button
  onClick={() => window.open("https://wa.me/9947521948", "_blank")}
  className="relative bg-[#25D366] text-white w-16 h-16 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 transform group-hover:scale-110 active:scale-90"
>
  <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20"></span>
  <FaWhatsapp className="text-3xl relative z-10" />
  <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 border-2 border-white rounded-full"></span>
</button>
      </div>
    </div>
  );
}

export default Landingpage;