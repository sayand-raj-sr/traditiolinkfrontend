import React, { useEffect, useState } from "react";
import { FaCamera, FaUser, FaLock, FaFileAlt } from "react-icons/fa";
import Adminheader from "../components/Adminheader";
import Adminsidebar from "../components/Adminsidebar";
import { getadminAPI, updateadminAPI } from "../../../services/allAPIs";

function Settings() {

    const[token,setToken]=useState('')
    const [admindetails,setadmindetails]=useState({username:"",password:"",bio:"",profile:""})
    const[preview,setpreview]=useState('')
    useEffect(()=>{
      const admintoken=sessionStorage.getItem('token')
      if(admintoken){
        setToken(admintoken)
      }
     },[])
     
     const getadmin=async()=>{
      try{
        const reqHeader = {
           Authorization: `Bearer ${token}`
        };

        const response=await getadminAPI(reqHeader)
        console.log(response);
        setadmindetails(response.data.response)
      }
      catch(err){
        console.log(err);
        
      }
     }
     const handleupload=async(e)=>{
      console.log(e.target.files[0]);

      const url=URL.createObjectURL(e.target.files[0])
      console.log(url);
      setpreview(url)
      
      setadmindetails({...admindetails,profile:e.target.files[0]})
     }

     const editprofile=async()=>{
       console.log(admindetails);
       try{
           const reqHeader = {
           Authorization: `Bearer ${token}`
        }

        const reqBody=new FormData()
        for(let key in admindetails){
          reqBody.append(key,admindetails[key])
        }
        const response=await updateadminAPI(reqBody,reqHeader)
        console.log(response);
        alert(response.data.message)
       }
       catch(err){
        console.log(err);
        
       }

     }
     useEffect(()=>{
      if(token){
        getadmin()
      }
     },[token])
  return (
    <div className="h-screen flex flex-col overflow-hidden bg-gray-100 text-gray-800">
      <Adminheader />

      <div className="flex flex-1 overflow-hidden">
  
        <div className="hidden md:block w-64 border-r bg-white">
          <Adminsidebar />
        </div>

        <div className="flex-1 p-6 md:p-10 bg-[url('https://i.pinimg.com/736x/59/eb/5e/59eb5e190f2f3a7a5227061342e27b14.jpg')] bg-cover bg-center flex items-center justify-center">
          
          <div className="w-full max-w-6xl bg-white/95 backdrop-blur-md shadow-2xl rounded-3xl overflow-hidden flex flex-col md:flex-row border border-white/20">
            
      
            <div className="md:w-1/3 bg-gray-900/5 p-8 flex flex-col items-center justify-center text-center border-b md:border-b-0 md:border-r border-gray-200">
              <div className="relative mb-6">
                <div className="w-40 h-40 rounded-full overflow-hidden border-8 border-white shadow-xl bg-gray-200">
                  <img 
                    src={preview?preview:`${serverURL}/uploads/${admindetails.profile}`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <label className="absolute bottom-2 right-2 bg-red-500 p-3 rounded-full text-white cursor-pointer hover:scale-110 transition-all shadow-lg border-2 border-white">
                  <FaCamera size={20} />
                  <input type="file" className="hidden" onChange={(e)=>handleupload(e)} />
                </label>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Admin Account</h2>
              <p className="mt-4 text-sm text-gray-600 leading-relaxed px-4">
                Update your administrative profile. Your username and bio are visible to the internal team.
              </p>
            </div>

            <form className="md:w-2/3 p-8 md:p-12 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
              
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
                      <FaUser size={12} className="text-red-500" /> Username
                    </label>
                    <input  value={admindetails.username} onChange={(e)=>setadmindetails({...admindetails,username:e.target.value})}
                      className="w-full p-4 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-red-400 outline-none transition bg-white shadow-sm" 
                      type="text" 
                      placeholder="Admin Username" 
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
                      <FaFileAlt size={12} className="text-orange-500" /> Bio
                    </label>
                    <textarea value={admindetails.bio} onChange={(e)=>setadmindetails({...admindetails,bio:e.target.value})}
                      className="w-full p-4 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-red-400 outline-none transition bg-white shadow-sm h-32 resize-none" 
                      placeholder="Write a professional summary..."
                    ></textarea>
                  </div>
                </div>

                
                <div className="space-y-6 bg-gray-50/50 p-6 rounded-2xl border border-gray-100">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
                    <FaLock size={12} className="text-blue-500" /> Security Credentials
                  </label>
                  <input  value={admindetails.password}
                    className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-400 outline-none transition bg-white" 
                    type="password" 
                    placeholder="Current Password" 
                  />
                  <input  onChange={(e)=>setadmindetails({...admindetails,password:e.target.value})}
                    className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-400 outline-none transition bg-white" 
                    type="password" 
                    placeholder="New Password" 
                  />
                </div>
              </div>

         
              <div className="flex justify-end pt-4">
                <button 
                  type="button" onClick={editprofile} 
                  className="w-full md:w-1/2 py-4 bg-gradient-to-r from-red-600 via-orange-500 to-orange-400 text-white font-bold rounded-2xl shadow-xl hover:shadow-orange-200 hover:-translate-y-1 active:scale-95 transition-all duration-300"
                >
                  Save Profile Changes
                </button>
              </div>
            </form>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;