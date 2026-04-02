import React, { useEffect, useState } from 'react'
import EvenHeader from './EvenHeader'
import { useNavigate, useParams } from 'react-router-dom'
import { EditAhistoryAPI, viewAHistoryhandlerAPI } from '../../../services/allAPIs'

function Edithistory() {
    const param=useParams()
    const navigate=useNavigate()
    const{id}=param
    const[token,settoken]=useState('')
    const[history,setHistory]=useState({title:"",description:"",photo:""})
    useEffect(()=>{
        const handlertoken=sessionStorage.getItem('token')
        if(handlertoken){
            settoken(handlertoken)
        }
    },[])

    const gethistory=async(id)=>{
     try{
        const reqHeader={
        Authorization:`Bearer ${token}`
      }
      const response=await viewAHistoryhandlerAPI(id,reqHeader)
      console.log(response);
      setHistory(response.data)
     }
     catch(err){
        console.log(err);
        
     }
    }

    const uploadimage=async(e)=>{
        console.log(e.target.files[0]);
        const url=URL.createObjectURL(e.target.files[0])
        console.log(url);
        setHistory({...history,photo:e.target.files[0]})

    }

    const handleSubmit=async()=>{
        try{
            const reqHeader={
            Authorization:`Bearer ${token}`
           }

           const reqBody=new FormData()

           for(let key in history){
             reqBody.append(key,history[key])
           }

           const response=await EditAhistoryAPI(id,reqBody,reqHeader)
           console.log(response);
           alert(response.data.message)
           navigate('/event/viewhistory')
        }
        catch(err){
            console.log(err);
            
        }
    }
    useEffect(()=>{
        if(token){
            gethistory(id)
        }
    },[id,token])
  return (
    <div>
     <EvenHeader/>
     <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="w-full max-w-lg bg-white rounded-xl shadow-lg p-6">
        
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Add History
        </h2>

        <form className="space-y-5">
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1"> Upload Image </label>
            <input onChange={(e)=>uploadimage(e)} type="file"
              className="w-full border border-gray-300 rounded-md p-2 file:mr-4 file:py-2 file:px-4
                         file:rounded-md file:border-0 file:bg-blue-600 file:text-white hover:file:bg-blue-700"/>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Title
            </label>
            <input  value={history.title} onChange={(e)=>setHistory({...history,title:e.target.value})}
              type="text"
              placeholder="Enter history title"
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea  value={history.description} onChange={(e)=>setHistory({...history,description:e.target.value})}
              placeholder="Write detailed history..."
              rows="5"
              className="w-full border border-gray-300 rounded-md p-2 resize-none focus:ring-2 focus:ring-blue-500 focus:outline-none"
            ></textarea>
          </div>
           
          <button onClick={handleSubmit}  type="button"
            className="w-full bg-blue-600 text-white py-2 rounded-md font-semibold hover:bg-blue-700 transition duration-300">
            Save History
          </button>
        </form>
      </div>
    </div>  
    </div>
  )
}

export default Edithistory
