import React, { useState } from "react";
import { HiBell, HiLogout, HiUser } from "react-icons/hi";
import { Dropdown, Avatar } from "flowbite-react";
import { Link, useNavigate } from "react-router-dom";
import AdminNotificationModal from "../components/Adminpanel";

function Adminheader() {
  const [openModal, setOpenModal] = useState(false);
  const navigate = useNavigate();

  const logout = () => {
    sessionStorage.clear();
    navigate("/");
  };

  return (
    <>
      <header className="bg-slate-900 text-white px-6 py-4 flex justify-between items-center shadow-md">
        {/* LEFT */}
        <h1 className="text-xl font-bold tracking-wide">
          Admin Dashboard
        </h1>

        {/* RIGHT */}
        <div className="flex items-center gap-5">
          {/* 🔔 Notification Bell */}
          <button
            onClick={() => setOpenModal(true)}
            className="relative hover:text-blue-400 transition"
            title="Add Notification"
          >
            <HiBell className="h-7 w-7" />
          </button>

               <Link to={'/admin/settings'}>
              <Avatar
                img="https://flowbite.com/docs/images/people/profile-picture-5.jpg"
                rounded
                bordered
                color="info"
              />
              </Link>
          
        </div>
      </header>

      <AdminNotificationModal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
      />
    </>
  );
}

export default Adminheader;
