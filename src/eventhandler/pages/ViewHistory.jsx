import React, { useEffect, useState } from 'react'
import EvenHeader from '../components/EvenHeader'
import { deleteAHistoryAPI, getallhistoryhandlerAPI } from '../../../services/allAPIs'
import { serverURL } from '../../../services/serverURL'
import { FaPlus } from "react-icons/fa";
import { Link } from 'react-router-dom';
import Footer from '../../components/Footer';

function ViewHistory() {
  const [token, settoken] = useState('')
  const [history, setHistory] = useState([])

  useEffect(() => {
    const handlertoken = sessionStorage.getItem('token')
    if (handlertoken) {
      settoken(handlertoken)
    }
  }, [])

  const allhistory = async () => {
    try {
      const reqHeader = {
        Authorization: `Bearer ${token}`,
      }
      const response = await getallhistoryhandlerAPI(reqHeader)
      console.log(response)
      setHistory(response.data.response)
    } catch (err) {
      console.log(err)
    }
  }

  const delethistory=async(_id)=>{
    try{
       const reqHeader = {
        Authorization: `Bearer ${token}`,
      }
      const response=await deleteAHistoryAPI(_id,reqHeader)
      console.log(response);
      
    }
     catch (err) {
       console.log("error" + err);
      }
  }

  useEffect(() => {
    if (token) {
      allhistory()
    }
  }, [token])


  return (
    <>
      <EvenHeader />
      <div className="min-h-screen pt-15 bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 relative pt-10">
        {/* Page Header */}
        <div className="max-w-7xl mx-auto mb-10 text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            History
          </h2>
          <p className="mt-3 max-w-2xl mx-auto text-xl text-gray-500 sm:mt-4">
            A timeline of your recent projects and modifications.
          </p>
        </div>

        {/* Floating Round + Button */}
          <Link to={'/event/addhistory'}>
          <button className="fixed top-16 right-6 w-16 h-16 text-3xl flex items-center justify-center rounded-full bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 text-white shadow-xl hover:scale-110 hover:shadow-2xl hover:from-blue-600 hover:via-blue-700 hover:to-blue-800 transition-all duration-300 ease-in-out">
          <FaPlus /></button>
          </Link>
        {/* Grid Container */}
        <div className="max-w-7xl mx-auto grid gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {history
            ? history.map((item) => (
                <div
                  key={item._id || item.id}
                  className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-gray-100 flex flex-col"
                >
                  {/* Image Container */}
                  <div className="relative h-48 overflow-hidden group">
                    <img
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                      src={`${serverURL}/uploads/${item.photo}`}
                      alt={item.title}
                    />
                  </div>

                  {/* Content Container */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 text-sm line-clamp-3 mb-4">
                        {item.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-gray-100 mt-auto">
                     <Link to={`/event/edithistory/${item._id}`}>
                      <button  className="px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors duration-200">
                        ✏️ Edit
                      </button>
                     </Link>
                      <button onClick={()=>delethistory(item._id)} className="px-4 py-2 text-sm font-medium text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition-colors duration-200">
                        🗑️ Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))
            : 'apierror'}
        </div>
      </div>
      <Footer/>
    </>
  )
}

export default ViewHistory