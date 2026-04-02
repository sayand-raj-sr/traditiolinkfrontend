import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaHome, FaPlusCircle, FaUserCircle } from "react-icons/fa";
import AddPostModal from './AddPostModal'

function PostHeader() {
  const [openModal, setOpenModal] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 bg-gradient-to-r from-[#2b0a0a] via-[#4b0f0f] to-[#2b0a0a] shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link
            to="/"
            className="text-3xl font-extrabold tracking-wide text-amber-400"
          >
            Traditio
          </Link>
          <nav className="flex items-center gap-8 text-2xl text-gray-300">
            <Link to="/user" className="hover:text-white transition">
              <FaHome />
            </Link>

            <button
              onClick={() => setOpenModal(true)}
              className="hover:text-amber-400 transition"
            >
              <FaPlusCircle />
            </button>

            <Link to="/user/profile" className="hover:text-white transition">
              <FaUserCircle />
            </Link>
          </nav>

        </div>
      </header>
      {openModal && <AddPostModal closeModal={() => setOpenModal(false)} />}
    </>
  );
}

export default PostHeader;
