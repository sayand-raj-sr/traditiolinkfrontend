import React, { useEffect, useState } from "react";
import PostHeader from "../components/PostHeader";
import Footer from "../../components/Footer";
import { Link } from "react-router-dom";
import { getallpostAPI } from "../../../services/allAPIs";
import { serverURL } from "../../../services/serverURL";
import { FiArrowUpRight } from "react-icons/fi";

function Memories() {
  const [token, setToken] = useState("");
  const [allposts, setAllposts] = useState([]);

  useEffect(() => {
    const usertoken = sessionStorage.getItem("token");
    if (usertoken) setToken(usertoken);
  }, []);

  const displayAllPosts = async () => {
    try {
      const reqHeader = { Authorization: `Bearer ${token}` };
      const result = await getallpostAPI(reqHeader);
      setAllposts(result.data.response);
    } catch (err) {
      console.error("Error fetching posts:", err);
    }
  };

  useEffect(() => {
    if (token) displayAllPosts();
  }, [token]);

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-white selection:text-black overflow-x-hidden">
      <PostHeader />
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-900/10 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-900/10 blur-[120px] rounded-full pointer-events-none"></div>

      <main className="relative z-10 pt-16 pb-24">
        <div className="px-6 mb-16 max-w-screen-2xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-none italic uppercase">
              Memories <span className="text-outline text-transparent" style={{ WebkitTextStroke: "1px white" }}>Archive</span>
            </h1>
            <p className="mt-4 text-gray-500 max-w-md text-lg leading-tight uppercase tracking-widest font-light">
              Captured moments frozen in the digital ether.
            </p>
          </div>
         
        </div>

        <div className="px-4 md:px-10 max-w-[1800px] mx-auto">
          {allposts.length > 0 ? (
            <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-8">
              {allposts.map((item, index) => (
                <Link 
                  key={item._id} 
                  to={`/user/singlepost/${item._id}`}
                  className="block group relative"
                >
                  <div className="relative overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] 
                                  group-hover:translate-y-[-10px] group-hover:scale-[1.02]">
                    
                    <img 
                      src={`${serverURL}/uploads/${item.postimg}`}
                      alt={item.title}
                      className="w-full h-auto grayscale-[50%] group-hover:grayscale-0 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                      <div className="flex justify-between items-end">
                        <div>
                          <h3 className="text-2xl font-bold tracking-tight leading-none">{item.title}</h3>
                        </div>
                        <div className="bg-white text-black p-3 rounded-full transform translate-y-10 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                          <FiArrowUpRight className="text-xl" />
                        </div>
                      </div>
                    </div>
                    <div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-x-[-10px] group-hover:translate-x-0">
                      <span className="text-[10px] font-bold tracking-widest uppercase  text-white px-2 py-1">
                        @{item.userMail?.split('@')[0]}
                      </span>
                    </div>
                  </div>
                  <div className="mt-4 flex justify-between items-center group-hover:opacity-0 transition-opacity">
                    <h4 className="text-xs uppercase tracking-tighter font-semibold text-zinc-400">{item.title}</h4>
                    <span className="h-[1px] flex-grow mx-4 bg-zinc-800"></span>
                  
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="h-[40vh] flex items-center justify-center italic text-zinc-700 text-2xl tracking-widest">
              Connecting to server...
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Memories;