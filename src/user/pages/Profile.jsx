import React, { useEffect, useState } from 'react'
import { MdOutlineVerified } from "react-icons/md";
import UserHeader from '../components/UserHeader';
import { FaUserEdit } from "react-icons/fa";
import EditProfile from '../components/EditProfile'
import { getpostuserAPI, getuserAPI, viewcustomeeventuserAPI } from '../../../services/allAPIs';
import { serverURL } from '../../../services/serverURL';
import { Link } from 'react-router-dom';

function Profile() {
  const [openEdit, setOpenEdit] = useState(false);
  const [eventStatus, setEventStatus] = useState(false);
  const [postStatus, setPostStatus] = useState(false);   
  const [posts, setPosts] = useState([]);
  const [userdetails, setuserdetails] = useState({});
  const [token, setToken] = useState('');
  const [data, setdata] = useState({});
  const [events, setEvents] = useState([]);

  useEffect(() => {
    setToken(sessionStorage.getItem('token'));
    setuserdetails(JSON.parse(sessionStorage.getItem('userdetails')));
  }, []);

  const getuser = async () => {
    try {
      const reqHeader = {
        Authorization: `Bearer ${token}`
      };
      const response = await getuserAPI(reqHeader);
      console.log(response);
      setdata(response.data.response);
    }
    catch (err) {
      console.log(err);
    }
  };

  const getpost = async () => {
    try {
      const reqHeader = {
        Authorization: `Bearer ${token}`
      };
      const response = await getpostuserAPI(reqHeader);
      console.log(response);
      setPosts(response.data.response);
    }
    catch (err) {
      console.log(err);
    }
  };

  const viewevent = async () => {
    try {
      const reqHeader = {
        Authorization: `Bearer ${token}`
      };
      const response = await viewcustomeeventuserAPI(reqHeader);
      console.log(response);
      setEvents(response.data.response);
    }
    catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (token) {
      getuser();
      getpost();
      viewevent();
    }
  }, [token]);

  return (
    <>
      <UserHeader />
      <div style={{ height: '200px' }} className='relative bg-[url("https://i.pinimg.com/1200x/de/e7/07/dee707aa1045a6333194dfa584f3384f.jpg")]'>
        <FaUserEdit className="absolute text-white text-3xl bottom-4 right-4 cursor-pointer" onClick={() => setOpenEdit(true)} />
        <EditProfile isOpen={openEdit} onClose={() => setOpenEdit(false)} />
      </div>

      <div style={{ width: "220px", height: "220px", borderRadius: "50%", marginLeft: "70px", marginTop: "-130px" }} className='absolute bg-white p-3'>
        {
          token ?
            <img style={{ width: "200px", height: "200px", borderRadius: "50%" }} src={`${serverURL}/uploads/${data.profile}`} alt="profile" />
            :
            <img style={{ width: "200px", height: "200px", borderRadius: "50%" }} src="" alt="profile" />
        }
      </div>

      <div className='md:flex justify-between px-20 mt-20'>
        <div className='flex items-center'>
          <h1 className='font-bold md:text-3xl text-2xl ml-5'>{data.username}</h1>
          <MdOutlineVerified className='text-blue-400 ms-3 text-3xl' />
        </div>
      </div>

      <p className='md:px-20 px-5 my-5 text-justify'>
        {data.bio}
      </p>

      <div className="md:px-40">
        <div className="flex justify-center items-center my-8 font-medium text-lg m-3">
          <p onClick={() => { setEventStatus(true); setPostStatus(false); }}
            className={eventStatus ? "text-blue-500 p-4 border-gray-300 border-t border-l border-r rounded cursor-pointer" : "p-4 border-b border-gray-300 cursor-pointer"}>Event Status</p>

          <p onClick={() => { setPostStatus(true); setEventStatus(false); }}
            className={postStatus ? "text-blue-500 p-4 border-gray-300 border-t border-l border-r rounded cursor-pointer" : "p-4 border-b border-gray-300 cursor-pointer"}>Post Viewing</p>
        </div>
      </div>
{eventStatus && (
  <div className="md:px-20 px-4 space-y-4 mb-20">
    {events ? (
      events.map(item => (
        <div
          key={item._id}
          className="group flex items-center bg-white p-5 rounded-2xl border border-gray-100 hover:border-blue-200 shadow-sm hover:shadow-md transition-all duration-300"
        >
          <div className="hidden sm:flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 text-2xl shadow-inner">
             <img src={item.imageUrl} alt="" className="w-full max-h-[200px] object-cover rounded-lg mb-3 shadow-sm"/>
          </div>

          <div className="flex-grow sm:ml-6">
            <h3 className="text-lg font-bold text-gray-800">
              {item.title}
            </h3>
            <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1">
              <p className="text-sm text-gray-400 font-medium">
                {new Date(item.date).toLocaleDateString()}
              </p>
              <p className="text-sm text-gray-400 font-medium">•</p>
              <p className="text-sm text-gray-400 font-medium">{item.location}</p>
            </div>
          </div>
          <div className="text-right flex flex-col items-end gap-2">
            <span
              className={`px-3 py-1 text-xs font-semibold rounded-full 
                ${
                  item.status === "APPROVED"
                    ? "bg-green-100 text-green-600"
                    : item.status === "PENDING"
                    ? "bg-yellow-100 text-yellow-600"
                    : "bg-red-100 text-red-600"
                }`}>
              {item.status}
            </span>
            <Link to={`/user/singlecustome/${item._id}`}>
            <button className="text-[13px] font-bold text-blue-500 bg-blue-50 px-4 py-1.5 rounded-lg hover:bg-blue-600 hover:text-white transition-all">
              Details
            </button>
            </Link>
          </div>
        </div>
      ))
    ) : (
      "apierror"
    )}
  </div>
)}
      {postStatus &&
        <div className="p-10 my-20 shadow rounded">
          {
            posts ? posts.map((item) => (
              <div key={item._id} className="space-y-8 pt-10">
                <div className="bg-white rounded shadow-md">
                  <div className="flex items-center p-4">
                    <img
                      className="w-10 h-10 rounded-full"
                      src={`${serverURL}/uploads/${data.profile}`}
                      alt="profile"
                    />
                    <h2 className="ml-3 font-semibold text-black">{data.username}</h2>
                  </div>
                  <img
                    className="w-full max-h-[500px] object-cover"
                    src={`${serverURL}/uploads/${item.postimg}`}
                    alt="post"
                  />

                  <div className="flex items-center p-4 space-x-4">
                    <button className="text-2xl">❤️</button>
                    <button className="text-2xl">💬</button>
                    <button className="text-2xl">🔗</button>
                  </div>

                  <div className="px-4 pb-4">
                    <p><span className="font-semibold">{data.username}</span> Enjoying the sunset 🌅</p>
                    <p className="text-gray-500 text-sm mt-2">View all 12 comments</p>
                  </div>
                </div>
              </div>
            )) : "apierror"
          }
        </div>
      }
    </>
  );
}

export default Profile;