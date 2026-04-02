import React from "react";
import {
  Drawer,
  DrawerHeader,
  DrawerItems,
  TextInput,
  Textarea,
} from "flowbite-react";
import { useState } from "react";
import { useEffect } from "react";
import { getuserAPI, updateuserAPI } from "../../../services/allAPIs";
import { serverURL } from "../../../services/serverURL";

function EditProfile({ isOpen, onClose }) {

  const[token,setToken]=useState('')
 
  useEffect(()=>{
    const usertoken=sessionStorage.getItem('token')
    const storedUser = sessionStorage.getItem("userdetails");

    if(usertoken){
      setToken(usertoken)
    }
   },[])
  
  const [userdetails,setuserdetails]=useState({username:"",password:"",bio:"",profile:""})
  const [email,setemail]=useState('')
  const[preview,setpreview]=useState('')
   const handleupload=async(e)=>{
    console.log(e.target.files[0]);

    const url=URL.createObjectURL(e.target.files[0])
    console.log(url);
    setpreview(url)
    setuserdetails({...userdetails,profile:e.target.files[0]})
   }

   const handlesubmit=async()=>{
    console.log(userdetails);
    const{username,password,profile,bio}=userdetails
    try{
       const reqHeader = {
        Authorization: `Bearer ${token}`
      }

      const reqBody=new FormData()

      for(let key in userdetails){
        reqBody.append(key,userdetails[key])
      }

      const response=await updateuserAPI(reqBody,reqHeader)
      console.log(response);
      alert(response.data.message)
      
    }
    catch(err){
      console.log(err);
      
    }
   }
  const getuser=async()=>{
    try{
        const reqHeader = {
        Authorization: `Bearer ${token}`
      }
      const response=await getuserAPI(reqHeader)
      console.log(response);
      setuserdetails(response.data.response)
      setemail(response.data.response.email)
    }
    catch(err){
      console.log(err);
      
    }
  }
  useEffect(()=>{
    if(token){
      getuser()
    }
  },[token])
  return (
    <Drawer open={isOpen} onClose={onClose} position="left" className="!bg-black">
      <DrawerHeader title="Edit User Profile" />

    <div className="flex justify-center mt-4 mb-6">
        <label htmlFor="uploading" className="relative group cursor-pointer w-36 h-36 mx-auto block">
    <input onChange={(e)=>handleupload(e)} type="file" id="uploading" name="uploading" hidden />

  <img
    src={preview?preview:`${serverURL}/uploads/${userdetails.profile}`}
    alt="Profile"
    className="w-full h-full rounded-full object-cover border-4 border-white shadow-lg transition-transform duration-300 group-hover:scale-105"/>

  <div className="absolute inset-0 rounded-full bg-black/30 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
    <span className="text-white font-semibold">Change</span>
  </div>
  <div className="absolute bottom-2 right-2 bg-yellow-400 text-black p-2 rounded-full shadow-md hover:bg-yellow-500 transition-transform duration-300 group-hover:rotate-12">
    ✏️
  </div>
</label>

      </div>

      <DrawerItems>
        <form className="px-4 space-y-4">

          <TextInput value={userdetails.username}  onChange={(e)=>setuserdetails({...userdetails,username:e.target.value})} type="text" placeholder="Username" required />

          <TextInput value={email}  type="email" placeholder="Email address" />

          <TextInput value={userdetails.password} onChange={(e)=>setuserdetails({...userdetails,password:e.target.value})}  type="password" placeholder="Password" />

          <Textarea value={userdetails.bio} onChange={(e)=>setuserdetails({...userdetails,bio:e.target.value})} rows={4} placeholder="About you"/>

          <div className="flex justify-end gap-4 pt-4">
            <button type="button" onClick={onClose}className="px-6 py-2 rounded bg-red-500 text-white hover:bg-red-600" > Cancel </button>

            <button onClick={handlesubmit} type="button" className="px-6 py-2 rounded bg-green-600 text-white hover:bg-green-700">Update</button>
          </div>
        </form>
      </DrawerItems>
    </Drawer>
  );
}

export default EditProfile;
