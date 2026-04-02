import React, { useState, useEffect } from "react";
import { MdOutlineVerified } from "react-icons/md";
import { FaUserEdit } from "react-icons/fa";
import EvenHeader from "../components/EvenHeader";
import EditProfile from "../components/EditProfile";
import { geteventhandlerAPI } from "../../../services/allAPIs";
import { serverURL } from "../../../services/serverURL";

function EventProfile() {
  const [openEdit, setOpenEdit] = useState(false);
  const [handler, sethandler] = useState({});
  const [token, settoken] = useState("");

  useEffect(() => {
    const eventtoken = sessionStorage.getItem("token");
    if (eventtoken) {
      settoken(eventtoken);
    }
  }, []);

  const getuser = async () => {
    try {
      const reqHeader = { Authorization: `Bearer ${token}` };
      const response = await geteventhandlerAPI(reqHeader);
      console.log(response);
      sethandler(response.data.response);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (token) {
      getuser();
    }
  }, [token]);

  return (
    <div>
      <EvenHeader />
      <div
        style={{ height: "200px" }}
        className='relative bg-[url("https://i.pinimg.com/1200x/de/e7/07/dee707aa1045a6333194dfa584f3384f.jpg")]'
      >
        <FaUserEdit
          className="absolute text-white text-3xl bottom-4 right-4 cursor-pointer"
          onClick={() => setOpenEdit(true)}
        />
        <EditProfile
          isOpen={openEdit}
          onClose={() => setOpenEdit(false)}
          userDetails={handler}
          onProfileUpdate={(updatedData) => sethandler(updatedData)}
        />
      </div>

      <div
        style={{
          width: "220px",
          height: "220px",
          borderRadius: "50%",
          marginLeft: "70px",
          marginTop: "-130px",
        }}
        className="absolute bg-white p-3"
      >
        <img
          style={{ width: "200px", height: "200px", borderRadius: "50%" }}
          src={
            handler?.profile
              ? `${serverURL}/uploads/${handler.profile}`
              : "https://pluspng.com/img-png/user-png-icon-big-image-png-2240.png"
          }
          alt="profile"
        />
      </div>

      <div className="md:flex justify-between px-20 mt-22">
        <div className="flex items-center">
          <h1 className="fond-bold md:text-3xl text-2xl ml-5">
            {handler?.username}
          </h1>
          <MdOutlineVerified className="text-blue-400 ms-3 text-3xl" />
        </div>
      </div>

      <p className="md:px-20 px-5 my-5 text-justify">
       Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quaerat asperiores et ipsa corrupti. Id inventore ratione repellendus
        ducimus dolores consectetur magnam non eum debitis exercitationem repellat, eaque, deleniti neque modi? Lorem ipsum dolor sit, amet consectetur adipisicing elit. Aut enim mollitia minima quasi, blanditiis, sit debitis minus maxime voluptas culpa dignissimos tempora voluptatem repellendus exercitationem 
        non facere labore quidem! Facere.
      </p>
    </div>
  );
}

export default EventProfile;