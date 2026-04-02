import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import EvenHeader from "../components/EvenHeader";
import Footer from "../../components/Footer";
// Importing modern icons from react-icons
import { HiPlus, HiOutlineLocationMarker, HiOutlineCalendar, HiEye, HiPencilAlt, HiTrash } from "react-icons/hi";
import { BiRupee } from "react-icons/bi";
import { deleteeventfrhandlerAPI, getalleventshandlerAPI } from "../../../services/allAPIs";

function Vieweventlist() {

  const[token,settoken]=useState('')
  const[allevents,setAllevents]=useState([])
  useEffect(()=>{
    const eventtoken=sessionStorage.getItem('token')
    if(eventtoken){
      settoken(eventtoken)
    }
  },[])

  const getallevents=async()=>{
    try{
      const reqHeader={
        Authorization:`Bearer ${token}`
      }

      const response=await getalleventshandlerAPI(reqHeader)
      console.log(response);
      setAllevents(response.data.response)
    }
    catch(err){
      console.log(err);
      
    }
  }

  const deleteevent=async(_id)=>{
    try{
       const reqHeader={
        Authorization:`Bearer ${token}`
      }
      const response=await deleteeventfrhandlerAPI(_id,reqHeader)
      console.log(response);
      alert(response.data.message)
    }
    catch(err){
      console.log(err);
      
    }
  }
  useEffect(()=>{
    if(token){
      getallevents()
    }
  },[token])
  return (
    <>
      <div className="min-h-screen bg-[url('https://i.pinimg.com/1200x/de/e7/07/dee707aa1045a6333194dfa584f3384f.jpg')] bg-cover bg-fixed bg-center">
        <div className="min-h-screen bg-black/50 backdrop-blur-[3px] p-6">
          <EvenHeader />

          <div className="max-w-6xl mx-auto mt-12">
            {/* Button aligned top-right */}
            <div className="flex justify-end mb-6">
              <Link to="/event/addevent">
                <button className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-full font-bold hover:bg-indigo-500 transition-all transform hover:scale-105 shadow-xl">
                  <HiPlus size={24} />
                </button>
              </Link>
            </div>

            <div className="bg-white/10 backdrop-blur-xl mt-5 rounded-3xl border border-white/20 shadow-2xl overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-white/10">
                  <tr>
                    <th className="p-5 text-indigo-200 font-semibold uppercase text-xs tracking-widest">Event Name</th>
                    <th className="p-5 text-indigo-200 font-semibold uppercase text-xs tracking-widest">Details</th>
                    <th className="p-5 text-indigo-200 font-semibold uppercase text-xs tracking-widest">Pricing</th>
                    <th className="p-5 text-indigo-200 font-semibold uppercase text-xs tracking-widest">Status</th>
                    <th className="p-5 text-indigo-200 font-semibold uppercase text-xs tracking-widest text-center">Actions</th>
                  </tr>
                </thead>

                {
                  allevents?
                  allevents.map(item=>(
                    <tbody className="divide-y divide-white/10">
                  <tr className="hover:bg-white/5 transition-all group">
                    <td className="p-5">
                      <div className="text-white font-bold text-xl group-hover:text-indigo-300 transition-colors">
                        {item.title}
                      </div>
                      <span className="text-gray-400 text-xs">{item.category}</span>
                    </td>

                    <td className="p-5 text-gray-200">
                      <div className="flex items-center gap-2 mb-1">
                        <HiOutlineCalendar className="text-indigo-400" />
                        <span>{new Date(item.date).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-400">
                        <HiOutlineLocationMarker />
                        <span>{item.location}</span>
                      </div>
                    </td>

                    <td className="p-5 text-white font-semibold">
                      <div className="flex items-center">
                        <BiRupee className="text-lg" />
                        <span className="text-lg">{item.price}</span>
                      </div>
                    </td>

                    <td className="p-5">
                      <span className="px-3 py-1 text-xs font-bold rounded-full bg-green-500/20 text-green-400 border border-green-500/50">
                        ● ACTIVE
                      </span>
                    </td>

                    <td className="p-5">
                      <div className="flex justify-center gap-3">
                        <Link to={`/evnet/showsinglepost/${item._id}`}>
                          <button className="p-2 bg-blue-500/20 text-blue-400 rounded-lg hover:bg-blue-500 hover:text-white transition-all shadow-lg">
                            <HiEye size={20} />
                          </button>
                        </Link>
                         <Link to={`/event/editevent/${item._id}`}>
                         <button className="p-2 bg-amber-500/20 text-amber-400 rounded-lg hover:bg-amber-500 hover:text-white transition-all shadow-lg">
                          <HiPencilAlt size={20} />
                        </button>
                         </Link>
                        <button onClick={()=>deleteevent(item._id)} className="p-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500 hover:text-white transition-all shadow-lg">
                          <HiTrash size={20} />
                        </button>
                      </div>
                    </td>
                  </tr>
                </tbody>
                  ))
                  :"api error"
                }
              </table>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Vieweventlist;