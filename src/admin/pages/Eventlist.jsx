import React, { useState, useEffect } from "react";
import { Pagination } from "flowbite-react";
import Adminheader from "../components/Adminheader";
import Adminsidebar from "../components/Adminsidebar";
import { deleteAeventAPI, getalleventsadminAPI } from "../../../services/allAPIs";
import { MdOutlineDelete } from "react-icons/md";

function Eventlist() {
  const [token, setToken] = useState("");
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const admintoken = sessionStorage.getItem("token");
    if (admintoken) {
      setToken(admintoken);
    }
  }, []);

  const allevents = async () => {
    try {
      const reqHeader = {
         Authorization: `Bearer ${token}`
         };
      const response = await getalleventsadminAPI(reqHeader);
      setEvents(response.data.response);
    } catch (err) {
      console.error("Failed to fetch events:", err);
    } 
  };

    const deletevent=async(_id)=>{
      try{
         const reqHeader = {
          Authorization: `Bearer ${token}`,
        }
        const response=await deleteAeventAPI(_id,reqHeader)
        console.log(response);
        
      }
       catch (err) {
         console.log("error" + err);
        }
    }

  useEffect(() => {
    if (token) allevents();
  }, [token]);

  return (
    <div className="min-h-screen bg-white text-black font-sans">
      <Adminheader />
      <div className="flex">
        <Adminsidebar />

        <main className="flex-1 p-6 md:p-10">
          <section className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-4">
              <div>
                <h1 className="text-4xl font-black ">
                  Events
                </h1>
               
              </div>
            </div>

            {/* Event Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {events.length > 0 ? 
                events.map((item) => (
                  <div
                    key={item._id }
                    className="group relative flex flex-col bg-white/[0.03] border border-white/10 rounded-3xl overflow-hidden backdrop-blur-md hover:border-purple-500/50 transition-all duration-300 shadow-2xl">
                    <div className="relative h-48 w-full overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent z-10 opacity-60" />
                      <img
                        src={item.imageurl}
                        alt={item.title}
                        className="h-full w-full object-cover transform group-hover:scale-110 transition duration-700"/>
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <h3 className="text-xl font-bold text-black mb-2  ">
                        {item.title}
                      </h3>

                      <div className="space-y-2 mb-4">
                        <div className="flex items-center text-xs text-black">
                          <span className="mr-2">📅</span> {new Date(item.date).toLocaleDateString()}
                        </div>
                        <div className="flex items-center text-xs text-black">
                          <span className="mr-2">📍</span> {item.location}
                        </div>
                      </div>

                      <p className="text-sm text-black line-clamp-2 leading-relaxed mb-6">
                        {item.description}
                      </p>
                      <div className="mt-auto pt-4 border-t border-white/5 flex justify-center items-center">
                        <button onClick={()=>deletevent(item._id)} className="p-2 rounded-xl bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition-all duration-300">
                         <MdOutlineDelete />

                        </button>
                      </div>
                    </div>
                  </div>
                )
              ) : "api error"}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default Eventlist;