import React, { useEffect, useState } from 'react';
import { Pagination } from "flowbite-react";
import Adminheader from '../components/Adminheader';
import Adminsidebar from '../components/Adminsidebar';
import { getallhistoryadminAPI } from '../../../services/allAPIs';
import { serverURL } from '../../../services/serverURL';
import {  FaImage } from 'react-icons/fa';
function AdminGallery() {

  const glrydatas = [
    { id: 1, title: "Kathakali", img: "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200/e16fc0142317885.6264b4b35beb3.jpg" },
    { id: 2, title: "Thrissur Pooram", img: "https://tse3.mm.bing.net/th/id/OIP.ZJbdLd88c47kiHc36BQF8wHaHa" },
    { id: 3, title: "Ottamthullal", img: "https://th.bing.com/th/id/OIP.SkNsl9HYYRLJUmEXDVSo_QHaEL" },
    { id: 4, title: "Muttappan Theyyam", img: "https://i.pinimg.com/originals/98/a3/29/98a329267ac9ad82cacf634b8f995d6d.jpg" },
    { id: 5, title: "Thiruvathira", img: "https://tse1.mm.bing.net/th/id/OIP.XSEB4vKHjLFkyKOYR-43TQHaE1" },
    { id: 6, title: "Pothi Theyyam", img: "https://www.keralatheyyam.com/wp-content/uploads/2025/10/manathana.jpg" },
    { id: 7, title: "Muchilot Bhagavathi", img: "https://th.bing.com/th/id/OIP.sVI3qmXuLx_BjX79oOeBbQHaF7" },
    { id: 8, title: "Gulikan Theyyam", img: "https://i.pinimg.com/736x/ed/48/55/ed4855e7360dd0b26b594af7906baff6.jpg" },
  ];

  const[token,setToken]=useState('')
  const[images,setImages]=useState([])
  useEffect(()=>{
    const admintoken=sessionStorage.getItem('token')
    if(admintoken){
      setToken(admintoken)
    }
  },[])
   
  const gethistory=async()=>{
    try{
         const reqHeader = {
         Authorization: `Bearer ${token}`
         }

         const response=await getallhistoryadminAPI(reqHeader)
         console.log(response);
         setImages(response.data.response)
    }
    catch(err){
      console.log(err);
      
    }
  }

  useEffect(()=>{
    if(token){
      gethistory()
    }
  },[token])
  
  const itemsPerPage = 8;
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(glrydatas.length / itemsPerPage);
  const currentItems = glrydatas.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <>
      <Adminheader />
      <div className="flex min-h-screen bg-gray-100 overflow-hidden">
        
        <Adminsidebar />
        <main className="flex-1 px-6 py-10 overflow-y-auto">
          <h1 className="text-3xl font-bold mb-8">Gallery Management</h1>

           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
              <div className="p-4 bg-amber-50 text-amber-600 rounded-lg"><FaImage size={24}/></div>
              <div><p className="text-sm text-slate-500 font-medium">Total Images</p><h3 className="text-2xl font-bold">{images.length}</h3></div>
            </div>
          </div>
               <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
             {
          images?
          images.map(item=>(
              <div
                key={item.id}
                className="relative rounded-xl overflow-hidden shadow-lg group bg-white"
              >
                <img
                  src={`${serverURL}/uploads/${item.photo}`}
                  alt={item.title}
                  className="w-full h-52 object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-end">
                  <h2 className="text-white text-lg font-semibold p-3 truncate w-full text-center">
                    {item.title}
                  </h2>
                </div>
              </div>
       ))
          :"api error"
         }
          </section>

          
          {/* Pagination */}
          <div className="flex justify-center mt-12">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
              showIcons
            />
          </div>
        </main>
      </div>
    </>
  );
}

export default AdminGallery;
