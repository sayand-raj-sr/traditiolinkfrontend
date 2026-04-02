import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { FaTimes } from "react-icons/fa";
import { addpostAPI } from "../../../services/allAPIs";

function AddPostModal({ closeModal }) {
  const[token,setToken]=useState('')
    useEffect(()=>{
    const usertoken=sessionStorage.getItem('token')
    if(usertoken){
      setToken(usertoken)
    }
   },[token])

  const[post,setpost]=useState({title:"",description:"",postimg:""})
  const[preview,setPreview]=useState('')
  const handleupload=async(e)=>{
    console.log(e.target.files[0]);

    // convert to url

    const url=URL.createObjectURL(e.target.files[0])
    console.log(url);
    setPreview(url)
    setpost({...post,postimg:e.target.files[0]})
  }
  const handlesubmit=async()=>{
   console.log(post);
   const{title,description,postimg}=post
   try{
     //reqHeader
    const reqHeader={
    Authorization:`Bearer ${token}`
    }
    //reqbody
    const reqBody=new FormData()
    for(let key in post){
      reqBody.append(key,post[key])
    }

    const result=await addpostAPI(reqBody,reqHeader)
    console.log(result);
    alert(result.data.message)
    closeModal()
    }
   catch(err){
    console.log("ERROR"+err);
    
   }
  }
  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">

      <div className="bg-white rounded-2xl w-[90%] max-w-md p-6 relative">

        <button
          onClick={closeModal}
          className="absolute top-4 right-4 text-gray-600 hover:text-black">
          <FaTimes />
        </button>

       
        <h2 className="text-2xl font-bold text-center mb-6">
          Add New Post
        </h2>

        <div className="w-full h-40 border-2 border-dashed border-gray-400 rounded-lg flex items-center justify-center mb-4 text-gray-500">
          <input onChange={(e)=>handleupload(e)} type="file" />
        </div>

        <div className="w-full border border-gray-400 rounded-lg p-3 mb-3 text-gray-500">
           <input onChange={(e)=>setpost({...post,title:e.target.value})} type="text" placeholder="Post Title" />
        </div>

        <div className="w-full border border-gray-400 rounded-lg p-3 mb-4 h-20 text-gray-500">
         <input onChange={(e)=>setpost({...post,description:e.target.value})} type="text" placeholder=" Description " className="border border-none" />
        </div>

       
        <button onClick={handlesubmit} className="w-full bg-amber-500 text-white py-2 rounded-lg font-semibold cursor-not-allowed">
          Upload Post
        </button>

      </div>
    </div>
  );
}

export default AddPostModal;
