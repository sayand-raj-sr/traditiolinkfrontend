import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Pagination } from "flowbite-react";
import { IoSearch, IoArrowForward } from "react-icons/io5";
import Footer from "../../components/Footer";
import UserHeader from "../components/UserHeader";
import { getallhistoryAPI } from "../../../services/allAPIs";
import { serverURL } from "../../../services/serverURL";

function Gallery() {
  const [token, setToken] = useState("");
  const [historyItems, setHistoryItems] = useState([]);
  const [searchKey, setSearchKey] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const navigate = useNavigate();

  useEffect(() => {
    const userToken = sessionStorage.getItem("token");
    if (userToken) setToken(userToken);
  }, []);

  useEffect(() => {
    const fetchHistory= async() => {
      try {
        const headers = { Authorization: `Bearer ${token}` };
        const res = await getallhistoryAPI(headers);
        setHistoryItems(res.data.response);
      } catch (err) {
        console.error(err);
      }
    };
    if (token) fetchHistory();
  }, [token]);

  const filtered = historyItems.filter(item =>
    item.title.toLowerCase().includes(searchKey.toLowerCase())
  );

  return (
    <div className="bg-stone-50 min-h-screen flex flex-col font-sans">
      <UserHeader />
      <section className="relative h-[500px] w-full">
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage:'url("https://img.freepik.com/premium-photo/cultural-celebration-banner-with-images-festivals-diverse-traditions_958297-8302.jpg?w=2000")',}} >
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-stone-50"></div>
        </div>

        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 drop-shadow-lg">
            Timeless Traditions
          </h1>
          <p className="text-lg md:text-2xl text-stone-200 max-w-3xl italic">
            “Uncover the rich history and stories behind India’s diverse cultural tapestry.”
          </p>
        </div>

        <div className="absolute -bottom-7 left-0 right-0 flex justify-center z-20 px-4">
          <div className="bg-white p-2 rounded-full shadow-xl flex items-center w-full max-w-2xl">
            <IoSearch className="text-2xl text-stone-400 ml-4" />
            <input type="text"
              placeholder="Search history, monuments, or traditions..."
              onChange={e => setSearchKey(e.target.value)}
              className="w-full px-4 py-3 text-stone-700 bg-transparent border-none focus:ring-0 text-lg outline-none"/>
            <button className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-2 rounded-full">
              Search
            </button>
          </div>
        </div>
      </section>

      <section className="pt-20 pb-16 px-4 md:px-12 lg:px-20 max-w-screen-2xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-serif font-bold text-stone-800 border-l-4 border-amber-600 pl-4">
            Curated Collections
          </h2>
          <span className="text-stone-500">{filtered.length} Artifacts found</span>
        </div>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filtered.map(item => (
              <div
                key={item._id}
                onClick={() => navigate(`/user/history/${item._id}`)}
                className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-2xl transition cursor-pointer transform hover:-translate-y-2"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={`${serverURL}/uploads/${item.photo}`}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-serif font-semibold text-stone-800 mb-2 line-clamp-1 group-hover:text-amber-700">
                    {item.title}
                  </h3>
                  <div className="w-12 h-1 bg-amber-500 mb-4 rounded-full"></div>
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-xs font-semibold text-stone-400 uppercase">
                      View Details
                    </span>
                    <span className="w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center text-stone-600 group-hover:bg-amber-600 group-hover:text-white">
                      <IoArrowForward />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 opacity-60">
            <IoSearch className="text-6xl text-stone-300 mb-4" />
            <h3 className="text-2xl font-serif text-stone-500">
              No history found matching your search.
            </h3>
          </div>
        )}
      </section>

      {/* Pagination */}
      <div className="flex justify-center pb-12">
        <Pagination
          currentPage={currentPage}
          totalPages={100}
          onPageChange={setCurrentPage}
          showIcons
          className="bg-white shadow-sm rounded-lg p-2"
        />
      </div>

      <Footer />
    </div>
  );
}

export default Gallery;