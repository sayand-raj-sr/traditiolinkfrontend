import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { GoogleUserloginAPI, loginUserAPI, registerUserAPI } from '../../services/allAPIs';
import { ToastContainer, toast ,Bounce} from 'react-toastify';
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from "jwt-decode";

function Auth({ register }) {

  const[userData,setUserData]=useState({"username":"","email":"","password":""})
  
  const[token,setToken]=useState('')

   const navigate=useNavigate()
   const handleRegister=async()=>{
     console.log(userData);
     if(!userData.username||!userData.email||!userData.password){
      alert("please fill all the feilds")
     }
     else{
      try{
         const response=await registerUserAPI(userData)
         console.log(response);
         if(response.status==200){
          alert("Registration Successfully")
          setUserData({ username: "", email: "", password: "" });
          navigate('/login')
         }
         else{
          alert("registration faild")
         }
      }
      catch(err){
        console.log(err);
        
      }
     }

         
  }

   const handleLogin=async()=>{
     console.log(userData);
     const{email,password}=userData

     if(!email||!password){
      alert("fill all of the felds")
     }
     else{
      try{
        const response=await loginUserAPI({email,password})
        console.log(response);
        if(response.status===200){
         
          // settoken & store jwt in sesstionstorage
          setToken(response.data.token)
          sessionStorage.setItem("token",response.data.token)

        toast.success(response.data.message, {
            position: "top-center",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "colored",
            transition: Bounce,
            });
          setUserData({ username: "", email: "", password: "" });
          if(response.data.existingUser.role=="admin"){
             setTimeout(()=>{
              navigate('/admin')
             },3000) 
          }
          else if(response.data.existingUser.role=="Event handler"){
             setTimeout(()=>{
              navigate('/event')
             },3000)
          }
          else{
            setTimeout(()=>{
                 navigate('/user')
            },3000)
          }
        }
        else{
          toast.error(response.response.data.message, {
            position: "top-center",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "colored",
            transition: Bounce,
            });
             setUserData({"email":"","password":""})
        }
      }
      catch(err){
        console.log("Error"+err);
        
      }
    }
  }

  // google login

  const HandleGooglelogin=async(credentialResponse)=>{
      // console.log(credentialResponse);
      // console.log("indede googlr login");
      const decode=jwtDecode(credentialResponse.credential)
      console.log(decode);
      try{
        const response = await GoogleUserloginAPI({ username:decode.name,email:decode.email,password:'googlepswd',photo:decode.picture })
        console.log(response);
        if (response.status === 200) {
           setToken(response.data.token)
           sessionStorage.setItem("token",response.data.token)
           sessionStorage.setItem("userdetails",JSON.stringify(response.data.existingUser))
            setTimeout(()=>{
              navigate('/user')
            },2000)
        }
        else {
          alert(response.response.data);

        }
      }
      catch(err){
        console.log(err);
        
      }
      
      
  } 
  return (
    <>
      <div className='w-full min-h-screen flex justify-center items-center flex-col bg-[url("https://cdn.pixabay.com/photo/2021/12/07/07/30/tourism-6852475_1280.jpg")] bg-cover bg-center relative'>
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>

        <div className="relative z-10 text-center mt-5">
          <h1 className='text-6xl text-white drop-shadow-xl font-extrabold tracking-wide'>
            TradiTioLink
          </h1>
        </div>

        <div className='relative z-10 bg-black/15 backdrop-blur-xl text-white p-10 mt-10 rounded-2xl shadow-2xl w-[90%] md:w-[400px] border border-white/20'>

          <h1 className='text-3xl text-center font-bold mb-5'>{register ? "Create Account" : "Welcome Back"} </h1>

          <form className='w-full'>
            {register && (
              <input onChange={(e)=>setUserData({...userData,username:e.target.value})} value={userData.username} type="text" placeholder='Enter User Name..' className='bg-white/80 p-3 w-full rounded-lg mb-4 text-black focus:outline-none focus:ring-2 focus:ring-green-400'/>
            )}

            <input onChange={(e)=>setUserData({...userData,email:e.target.value})} value={userData.email} type="email" placeholder='Enter Email..'className='bg-white/80 p-3 w-full rounded-lg mb-4 text-black focus:outline-none focus:ring-2 focus:ring-green-400'/>

            <input onChange={(e)=>setUserData({...userData,password:e.target.value})} value={userData.password} type="password" placeholder='Enter Password..' className='bg-white/80 p-3 w-full rounded-lg mb-3 text-black focus:outline-none focus:ring-2 focus:ring-green-400' />

            <div className='flex justify-between mb-5 text-xs'>
              <p className='text-red-400'>*Never share your password</p>
              <button className='underline text-green-300'>Forgot?</button>
            </div>
            {register ?
            <button onClick={handleRegister} type='button' className='bg-green-600 hover:bg-green-700 transition p-3 w-full rounded-lg text-white font-semibold shadow-lg' >
              Register
            </button>
            :
            <div>
            <button onClick={handleLogin} type='button' className='bg-green-600 hover:bg-green-700 transition p-3 w-full rounded-lg text-white font-semibold shadow-lg mb-5' >
              Login
            </button>
            <GoogleLogin
              onSuccess={credentialResponse => {
                console.log(credentialResponse);
                HandleGooglelogin(credentialResponse)
              }}
              onError={() => {
                console.log('Login Failed');
              }}/>
            </div>
             }
            <div className="text-center mt-6">
              {register ? (
                <p className='text-blue-300'>
                  Already a User?
                  <Link to={'/login'} className='underline ml-2 text-blue-400'>Login</Link></p>
              ) : (
                <p className='text-blue-300'>
                  New User?
                  <Link to={'/register'}  className='underline ml-2 text-blue-400'>Register</Link>
                </p>
              )}
            </div>
          </form>
        </div>
      <ToastContainer
        position="top-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        transition={Bounce}
        />
      </div>
    </>
  )
}

export default Auth
