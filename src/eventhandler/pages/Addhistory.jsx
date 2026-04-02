import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { posthistoryAPI } from "../../../services/allAPIs";
import EvenHeader from "../components/EvenHeader";
import { Link } from "react-router-dom";

function Addhistory() {
  const[token,setToken]=useState('')
  const[historydetails,setHistorydetails]=useState({title:"",description:"",photo:""})
  useEffect(()=>{
    const eventtoken=sessionStorage.getItem('token')
    if(eventtoken){
      setToken(eventtoken)
    }
  },[])
   
  const handleupload=async(e)=>{
    console.log(e.target.files[0]);
    
    const url=URL.createObjectURL(e.target.files[0])
    console.log(url);

   setHistorydetails({...historydetails,photo:e.target.files[0]})

    
  }
   const handlesubmit=async()=>{
    console.log(historydetails);
    const{title,photo,description}=historydetails
  
       const reqHeader={
        Authorization:`Bearer ${token}`
      }
      const reqBody=new FormData()
      for(let key in historydetails){
        reqBody.append(key,historydetails[key])
      }
    try{
       const response=await posthistoryAPI(reqBody,reqHeader)
       console.log(response);
       if(response.status==200){
            alert(response.data.message)
       }
       else{
         alert(response.response.data.message)
       }
    }
    catch(err){
      console.log(err);
      
    }
   }
  return (
    <>
    <EvenHeader/>
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="w-full max-w-lg bg-white rounded-xl shadow-lg p-6">
        
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Add History
        </h2>

        <form className="space-y-5">
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1"> Upload Image </label>
            <input onChange={(e)=>handleupload(e)} type="file"
              className="w-full border border-gray-300 rounded-md p-2 file:mr-4 file:py-2 file:px-4
                         file:rounded-md file:border-0 file:bg-blue-600 file:text-white
                         hover:file:bg-blue-700"/>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Title
            </label>
            <input onChange={(e)=>setHistorydetails({...historydetails,title:e.target.value})}
              type="text"
              placeholder="Enter history title"
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea onChange={(e)=>setHistorydetails({...historydetails,description:e.target.value})}
              placeholder="Write detailed history..."
              rows="5"
              className="w-full border border-gray-300 rounded-md p-2 resize-none focus:ring-2 focus:ring-blue-500 focus:outline-none"
            ></textarea>
          </div>
           <Link to={'/event/viewhistory'}>
          <button onClick={handlesubmit} type="button"
            className="w-full bg-blue-600 text-white py-2 rounded-md font-semibold hover:bg-blue-700 transition duration-300">
            Save History
          </button>
          </Link>
        </form>
      </div>
    </div>
    </>
  );
}

export default Addhistory;
