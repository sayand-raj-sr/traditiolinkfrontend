import React, { use, useEffect, useState } from "react";
import EvenHeader from "../components/EvenHeader";
import Footer from "../../components/Footer";
import { getCustomEventAPI } from "../../../services/allAPIs";
import { FaEdit, FaEye } from "react-icons/fa";
import { Link } from "react-router-dom";

function Bookings() {
   const[token,setToken]=useState('')
   const[eventdetails,seteventDetails]=useState([])
     useEffect(()=>{
           const eventtoken=sessionStorage.getItem('token')
           if(eventtoken){
               setToken(eventtoken)
           }
        },[])

      const getdatas=async()=>{
        try{
         const reqHeader={
               Authorization:`Bearer ${token}`
             }
          const response=await getCustomEventAPI(reqHeader)
          console.log(response);
          seteventDetails(response.data.response)
        }
        catch(err){
          console.log(err);
          
        }
      }

      useEffect(()=>{
        if(token){
          getdatas()
        }
      },[token])
  return (
    <>
      <EvenHeader />
      <div className="w-full h-64 md:h-80 overflow-hidden rounded-xl  shadow-lg">
        <img
            src="https://wallpapercave.com/wp/wp6544942.jpg"
            alt="Event Banner"
            className="w-full h-full object-cover"/>
      </div>
        <div className="p-8 bg-gray-50 min-h-screen ">
        <h2 className="text-3xl font-bold text-green-800 mb-6 text-center ">Bookings</h2>
        <div className="bg-white shadow rounded-xl p-6">
          <div className="grid grid-cols-4 gap-4 font-semibold pb-2 mb-2 text-gray-700">
            <span>Event</span>
            <span>User</span>
            <span>Status</span>
            <span>Actions</span>
          </div>
          {
            eventdetails?
            eventdetails.map(item=>(
              <div className="grid grid-cols-4 gap-4 items-center py-2 text-black ">
              <span>{item.title}</span>
              <span>{item.userMail}</span>
              <span className="text-yellow-600">{item.status}</span>
              <div className="flex gap-2">
                <Link to={`/event/EditCustomizeEvent/${item._id}`}>
              <button className="bg-red-600 text-white px-3 py-1 rounded hover:bg-blue-700 flex items-center gap-1" ><FaEdit /> Edit</button>
                </Link>
                <Link to={`/event/viewcustomevent/${item._id}`}>
               <button className="bg-green-600 text-white px-3 py-1 rounded hover:bg-indigo-700 flex items-center gap-1"><FaEye /> View</button>
              </Link>
              </div>

            </div>
            ))
            :"apierror"
          }
        </div>
      </div>
      <Footer/>
    </>
  );
}

export default Bookings;
