import React, { useEffect, useState } from 'react';
import UserHeader from '../components/UserHeader';
import Footer from '../../components/Footer';
import { Link } from 'react-router-dom';
import { FaCalendarPlus, FaFilter, FaTimes } from "react-icons/fa";
import { getalleventsAPI } from '../../../services/allAPIs';

function Events() {
  const [openFilter, setOpenFilter] = useState(false);
  const[token,setToken]=useState('')
  const[allevents,setallevents]=useState([])
  const [filterDate, setFilterDate] = useState('');
  const [filterLocation, setFilterLocation] = useState('');


  const displayallevents=async()=>{
   
    try{
      const reqHeader={
       Authorization:`Bearer ${token}`
      }
       const response=await getalleventsAPI(reqHeader)
       console.log(response);
       setallevents(response.data.response)
       
    }
    catch(err){
      console.log("Error",err);
      
    }
  }
  
  //add filter
  const filterEvents=allevents.filter(event=>{
    const matchdate=filterDate?new Date(event.date).toLocaleString()===new Date(filterDate).toLocaleString():true;
    const matchlocation=filterLocation?event.location.toLowerCase().includes(filterLocation.toLowerCase()):true;
    return matchdate&&matchlocation;
  })

  useEffect(()=>{
    setToken(sessionStorage.getItem("token"))
    displayallevents()
  },[token])
  return (
    <>
      <UserHeader />
      <section
        className="relative h-[70vh] flex items-center justify-center text-white"
        style={{
          backgroundImage:
            "url('https://i.pinimg.com/1200x/1f/2e/d0/1f2ed00f35d5d9b97192169d7131f3ec.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 bg-black/70"></div>
        <div className="relative z-10 text-center px-6">
          <h1 className="text-6xl md:text-7xl font-extrabold">
            Experience Kerala
          </h1>
          <p className="mt-4 text-xl text-gray-200">
            Rituals • Dance • Martial Arts
          </p>
          <div className="mt-10 flex justify-center">
            <Link to="/user/customize">
              <button className="flex items-center gap-3 px-10 py-4 bg-gradient-to-r from-orange-500 to-red-600 rounded-full font-bold text-lg hover:scale-110 transition">
                <FaCalendarPlus /> Customize Event
              </button>
            </Link>
          </div>
        </div>
      </section>

   
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setOpenFilter(true)}
          className="w-14 h-14 bg-red-600 rounded-full shadow-xl flex items-center justify-center text-white hover:bg-red-700 transition"
        >
          <FaFilter size={22} />
        </button>
      </div>
      {openFilter && (
        <div
          className="fixed inset-0 bg-black/50 z-40"
          onClick={() => setOpenFilter(false)}
        >
        </div>
      )}
      <aside
        className={`fixed top-0 right-0 h-full w-80 bg-white z-50 transform transition-transform duration-300 ${
          openFilter ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-6 border-b flex justify-between items-center">
          <h3 className="text-xl font-bold">Filters</h3>
          <button onClick={() => setOpenFilter(false)}>
            <FaTimes size={20} />
          </button>
        </div>

        <div className="p-6">
          <div>
            <label className="block text-sm font-medium text-slate-700">Filter by Location</label>
            <input type="text" placeholder='Enter Location' className="mt-1 w-full border rounded-lg p-2"
             value={filterLocation} onChange={(e)=>setFilterLocation(e.target.value)}/>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Filter by Date</label>
            <input type="date" placeholder='Enter Date' className="mt-1 w-full border rounded-lg p-2"
             value={filterDate} onChange={(e)=>setFilterDate(e.target.value)}/>
          </div>
        </div>
      </aside>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-extrabold mb-12 text-center">
            Upcoming Cultural Events
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
           
           {
            filterEvents.length>0?
            filterEvents.map(item=>(
              <Link to={`/user/viewevent/${item._id}`} key={item._id}>
               <div className="relative group rounded-3xl overflow-hidden shadow-2xl">
              <img
                src={item.imageurl}
                className="h-[420px] w-full object-cover group-hover:scale-110 transition duration-700"
                alt="Theyyam"/>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
              <div className="absolute bottom-0 p-6 text-white">
                <h3 className="text-3xl font-extrabold">{item.title}</h3>
                <div className="flex gap-4 text-sm text-gray-200 mt-2">
                  <span>📅{new Date(item.date).toLocaleDateString()}</span>
                  <span>📍 {item.location}</span>
                </div>
                <p className="text-gray-300 text-sm mt-3 line-clamp-2">
                  {item.description.slice(0,50)}
                </p>
                
                  <button className="mt-5 px-8 py-3 bg-red-600 rounded-full font-semibold hover:bg-red-700">
                    View More →
                  </button>
                
              </div>
            </div>
            </Link>
            ))
            :"API ERROR"
           }
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Events;
