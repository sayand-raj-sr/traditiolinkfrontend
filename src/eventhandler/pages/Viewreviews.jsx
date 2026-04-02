import React, { useEffect, useState } from 'react';
import { FaTrash } from "react-icons/fa";
import {  deletereviewfrhandlerAPI, getallreviewshandlerAPI } from '../../../services/allAPIs';
import EvenHeader from '../components/EvenHeader';
import Footer from '../../components/Footer';


function Viewreviews() {
  const [token, setToken] = useState('');
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    const handlertoken = sessionStorage.getItem('token');
    if (handlertoken) {
      setToken(handlertoken);
    }
  }, []);

  const getallreviews = async () => {
    try {
      const reqHeader = { Authorization: `Bearer ${token}` };
      const response = await getallreviewshandlerAPI(reqHeader);
      console.log(response);
      
      setReviews(response.data.response);
    } catch (err) {
      console.log(err);
    }
  };
   const deletereview=async(_id)=>{
    const reqHeader =
     { Authorization: `Bearer ${token}` };
     try{
       const response=await deletereviewfrhandlerAPI(_id,reqHeader)
       console.log(response);
       alert(response.data.message)
       
     }
     catch(err){
        console.log(err);
     }
   }
  useEffect(() => {
    if (token) {
      getallreviews();
      
    }
  }, [token]);

  return (
    <>
      <EvenHeader/>
        <div className="flex-1 min-h-screen bg-[#f8fafc] p-6 lg:p-10 font-sans text-slate-900 ">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
              <div>
                <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 pt-20">User Reviews</h1>
                <p className="text-slate-500 mt-1">Manage, analyze customer feedback.</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50/50 border-b border-slate-200">
                      <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">User Identity</th>
                      <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Review Content</th>
                      <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Rating</th>
                      <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Date</th>
                      <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {reviews.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-50/80 transition-colors group">
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-xs">
                              {item.userMail.charAt(0).toUpperCase()}
                            </div>
                            <span className="font-semibold text-slate-700">{item.userMail}</span>
                          </div>
                        </td>
                        <td className="px-6 py-5">
                          <p className="text-slate-600 text-sm leading-relaxed max-w-md italic">
                            "{item.review}"
                          </p>
                        </td>
                        <td className="px-6 py-5">
                          <div className="flex gap-0.5">
                            {[...Array(5)].map((_, i) => (
                              <span key={i} className={`text-lg ${i < item.rating ? 'text-yellow-400' : 'text-slate-200'}`}>★</span>
                            ))}
                          </div>
                        </td>
                        <td className="px-6 py-5 text-sm text-slate-400 font-medium">
                          {new Date(item.createdAt).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-5 text-right">
                          <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button onClick={()=>deletereview(item._id)} className="p-2 hover:bg-red-100 rounded-lg border border-transparent hover:border-red-300 text-red-500 hover:text-red-700 transition-all">
                              <FaTrash className="w-5 h-5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
       <Footer/>
    </>
  );
}

export default Viewreviews;