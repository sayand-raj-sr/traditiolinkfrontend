import React, { useEffect } from 'react';
import Adminheader from '../components/Adminheader';
import Adminsidebar from '../components/Adminsidebar';
import { MdEventAvailable } from "react-icons/md";
import { FaUsers } from "react-icons/fa6";
import { HiUsers } from "react-icons/hi2";
import { useState } from 'react';
import { getalleventhandlerAPI, getalleventsadminAPI, getallusersAPI } from '../../../services/allAPIs';

function Dashboard() {
    const [token, setToken] = useState("");
    const [events, setEvents] = useState([]);
    const[users,setusers]=useState([])
    const[EventHandler,setEventHandler]=useState([])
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
        console.log(response);
        
        setEvents(response.data.response);
      } catch (err) {
        console.error("Failed to fetch events:", err);
      } 
    };
    //users count
       const getallusers = async () => {
            try {
                const reqHeader = { Authorization: `Bearer ${token}` };
                const response = await getallusersAPI(reqHeader);
                setusers(response.data.response );
            } catch (err) {
                 console.log(err) 
                }
        };
        //event handlers count
          const getalleventhandler = async () => {
                try {
                    const reqHeader = { Authorization: `Bearer ${token}` };
                    const response = await getalleventhandlerAPI(reqHeader);
                    setEventHandler(response.data.response );
                } catch (err) {
                     console.log(err); 
                    }
            };

    useEffect(()=>{
      if(token){
        allevents()
        getallusers()
        getalleventhandler()
      }
    },[token])
  return (
    <>
      <Adminheader />
      <div className="md:grid grid-cols-5 gap-4 min-h-screen ">
          <Adminsidebar />

        <div className="col-span-4 p-6 ronded shadow-3xl">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-r from-blue-500 to-blue-700 text-white rounded-xl shadow-lg p-6 hover:scale-105 transform transition">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-medium">Total EventHandlers</h3>
                  <h2 className="text-4xl font-bold mt-2">{EventHandler.length}+</h2>
                </div>
                <div className="text-5xl opacity-30"><HiUsers /></div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-500 to-green-700 text-white rounded-xl shadow-lg p-6 hover:scale-105 transform transition">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-medium">Total Users</h3>
                  <h2 className="text-4xl font-bold mt-2">{users.length}+</h2>
                </div>
                <div className="text-5xl opacity-30"><FaUsers /></div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white rounded-xl shadow-lg p-6 hover:scale-105 transform transition">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-medium">Total Events</h3>
                  <h2 className="text-4xl font-bold mt-2">{events.length}+</h2>
                </div>
                <div className="text-5xl opacity-30"><MdEventAvailable /></div>
              </div>
            </div>
          </div>

          
          <div className="grid md:grid-cols-2 gap-6 mt-10">
            <div className="bg-white rounded-xl shadow-lg p-6 h-80 flex items-center justify-center">
              <span className="text-gray-400 text-xl"> Bar Chart Placeholder</span>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 h-80 flex items-center justify-center">
              <span className="text-gray-400 text-xl"> Pie Chart Placeholder</span>
            </div>
          </div>

          <div className="mt-10 bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-semibold mb-4">Recent Activity</h3>
            <ul className="divide-y divide-gray-200">
              <li className="py-3 flex justify-between items-center">
                <span>User John added a event</span>
                <span className="text-gray-400 text-sm">2h ago</span>
              </li>
              <li className="py-3 flex justify-between items-center">
                <span>user review the theyyam</span>
                <span className="text-gray-400 text-sm">5h ago</span>
              </li>
              <li className="py-3 flex justify-between items-center">
                <span>User  registered</span>
                <span className="text-gray-400 text-sm">1d ago</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}

export default Dashboard;
