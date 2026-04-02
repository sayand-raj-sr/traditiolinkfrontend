import React, { useEffect, useState } from 'react'
import UserHeader from '../components/UserHeader'
import Footer from '../../components/Footer'
import { FaArrowLeft } from "react-icons/fa6";
import { useNavigate, useParams } from 'react-router-dom';
import { viewAHistoryAPI } from '../../../services/allAPIs';
import { serverURL } from '../../../services/serverURL';

function History() {
  const [token, setToken] = useState('')
  const [ahistory, setViewahistory] = useState([])
  const navigate = useNavigate()
  const { id } = useParams()

  useEffect(() => {
    const usertoken = sessionStorage.getItem('token')
    if (usertoken) {
      setToken(usertoken)
    }
  }, [])

  const viewhistory = async (id) => {
    try {
      const reqHeader = {
        Authorization: `Bearer ${token}`
      }
      const response = await viewAHistoryAPI(id, reqHeader)
      setViewahistory([response.data])
    } catch (err) {
      console.log(err)
    }
  }

  useEffect(() => {
    if (token) {
      viewhistory(id)
    }
  }, [token])

  return (
    <>
      <UserHeader />

      {ahistory ? ahistory.map(item => (
        <section
          key={item._id}
          className="mx-4 sm:mx-12 my-20 p-10 sm:p-14 rounded-3xl 
                     bg-gradient-to-br from-[#fffaf0] via-[#fdf1dc] to-[#f7e7c3]
                     shadow-2xl border border-[#e6d3a3] relative"
        >
          {/* Back Button */}
          <FaArrowLeft
            className="absolute top-6 left-6 text-3xl cursor-pointer 
                       text-[#5a3e1b] hover:scale-110 transition"
            onClick={() => navigate('/user/gallery')}
          />

          {/* Title */}
          <h1 className="text-center text-4xl sm:text-5xl font-extrabold 
                         text-[#3a2c1a] mb-8 tracking-wide">
            {item.title}
          </h1>

          {/* Image below title */}
          <div className="flex justify-center mb-10">
            <img
              src={`${serverURL}/uploads/${item.photo}`}
              alt={item.title}
              className="rounded-2xl shadow-2xl w-full max-w-md 
                         hover:scale-105 transition duration-300"
            />
          </div>

          {/* Description */}
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-lg sm:text-xl text-[#4b3b24] leading-relaxed">
              {item.description}
            </p>
          </div>

          {/* Decorative divider */}
          <div className="mt-10 flex justify-center">
            <span className="w-24 h-1 bg-[#c9a24d] rounded-full"></span>
          </div>
        </section>
      )) : "api error"}

      <Footer />
    </>
  )
}

export default History