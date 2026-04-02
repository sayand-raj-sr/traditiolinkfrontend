import React, { useEffect, useState } from "react";
import { HiTrash } from "react-icons/hi";
import EvenHeader from "../components/EvenHeader";
import { useNavigate, useParams } from "react-router-dom";
import { deleteeventfrhandlerAPI, viewAEventfrhandlerAPI } from "../../../services/allAPIs";
import { serverURL } from "../../../services/serverURL";
import Footer from "../../components/Footer";

function Showevent() {
     const[token,settoken]=useState('')
     const[event,setEvent]=useState([])
     const params=useParams()
     const navigate=useNavigate()
     const{id}=params
     useEffect(()=>{
        const eventtoken=sessionStorage.getItem('token')
        if(eventtoken){
            settoken(eventtoken)
        }
     },[])

       const viewaevent=async(id)=>{
          try{
             const reqHeader={
               Authorization:`Bearer ${token}`
             }
     
             const response=await viewAEventfrhandlerAPI(id,reqHeader)
             console.log(response);
             setEvent([response.data])
          }
          catch(err){
           console.log("ERROR"+err);
           
          }
       }
        const deleteevent=async(_id)=>{
            try{
              const reqHeader = {
               Authorization: `Bearer ${token}`,
             }
             const response=await deleteeventfrhandlerAPI(_id,reqHeader)
             console.log(response);
             alert(response.data.message)
             navigate('/event/viewevent')
            }
            catch(err){
                console.log(err);
                
            }
        }
       useEffect(()=>{
        if(token){
            viewaevent(id)
        }
       },[token])
  return (
   
    <>
      <EvenHeader />
      <div className="bg-gray-50 min-h-screen font-sans">
        <main className="max-w-5xl mx-auto px-6 py-12">
          <header className="mb-12 mt-20 text-center">
            <h1 className="text-5xl font-extrabold text-gray-900">
              Event Details 
            </h1>
          </header>

         {
            event?
            event.map(item=>(
                <>
                 <div className="mb-10 rounded-2xl overflow-hidden shadow-lg">
            <img
              src={item.imageurl}
              alt="Main Event"
              className="w-full h-[400px] object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>

          <section className="mb-12 text-center">
            <h2 className="text-3xl font-semibold text-gray-800 mb-4">
              {item.title}
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
              {item.description}
            </p>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="flex flex-col items-center p-6 bg-white rounded-xl shadow hover:shadow-md transition">
              <span className="text-3xl mb-2">📅</span>
              <p className="text-sm text-gray-500 uppercase">Date</p>
              <p className="font-semibold text-gray-800">{new Date(item.date).toLocaleDateString()}</p>
            </div>
            <div className="flex flex-col items-center p-6 bg-white rounded-xl shadow hover:shadow-md transition">
              <span className="text-3xl mb-2">⏰</span>
              <p className="text-sm text-gray-500 uppercase">Doors Open</p>
              <p className="font-semibold text-gray-800">{item.time}</p>
            </div>
            <div className="flex flex-col items-center p-6 bg-white rounded-xl shadow hover:shadow-md transition">
              <span className="text-3xl mb-2">📍</span>
              <p className="text-sm text-gray-500 uppercase">Venue</p>
              <p className="font-semibold text-gray-800">
               {item.location}
              </p>
            </div>
          </section>

          <div className="text-center">
            <button onClick={()=>deleteevent(item._id)} className="group relative inline-flex items-center gap-2 bg-red-600 text-white px-8 py-4 rounded-xl font-bold shadow-lg hover:bg-red-500 active:scale-95 transition">
              <HiTrash size={22} className="group-hover:animate-bounce" />
              Delete Event
            </button>
          </div>
                </>
            ))
            :"apierror"
         }
        </main>
      </div>
      <Footer/>
    </>
  );
}

export default Showevent;