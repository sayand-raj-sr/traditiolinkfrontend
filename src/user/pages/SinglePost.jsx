// import React, { useEffect, useState } from "react";
// import { FaHeart, FaPaperPlane } from "react-icons/fa";
// import PostHeader from "../components/PostHeader";
// import { useParams } from "react-router-dom";
// import { likePostAPI, viewApostAPI } from "../../../services/allAPIs";
// import { serverURL } from "../../../services/serverURL";

// function SinglePost() {
//   const { id } = useParams();
//   const [token, setToken] = useState("");
//   const [viewpost, setViewpost] = useState(null);
//   const [newComment, setNewComment] = useState("");

//   const userMail = sessionStorage.getItem("userMail");

//   useEffect(() => {
//     const usertoken = sessionStorage.getItem("token");
//     if (usertoken) setToken(usertoken);
//   }, []);

//   const getPost = async (id) => {
//     try {
//       const reqHeader = { Authorization: `Bearer ${token}` };
//       const response = await viewApostAPI(id, reqHeader);
//       console.log(response);
      
//       setViewpost(response.data);
//     } catch (err) {
//       console.error("Error fetching post:", err);
//     }
//   };

//   const handleLike = async () => {
//     try {
//       const reqHeader = { Authorization: `Bearer ${token}` };
//       await likePostAPI(id, reqHeader);
//       getPost(id); 
//     } catch (err) {
//       console.error("Error liking post:", err);
//     }
//   };

//   useEffect(() => {
//     if (token) getPost(id);
//   }, [token, id]);

//   if (!viewpost) return <div>Loading...</div>;

//   const isLiked = viewpost.likes?.includes(userMail);

//   return (
//     <>
//       <PostHeader />

//       <div className="min-h-screen bg-gray-100 flex justify-center px-4 py-6">
//         <div className="bg-white max-w-xl w-full rounded-2xl shadow-lg overflow-hidden">

//           {/* POST HEADER */}
//           <div className="flex items-center gap-3 p-4 border-b">
//             <img
//               src="https://www.bing.com/th/id/OIP.F7xcKYN42j9B7bmj_t5IigHaJQ"
//               alt="user"
//               className="w-10 h-10 rounded-full object-cover"
//             />
//             <div>
//               <h4 className="font-semibold text-gray-800">{viewpost.userMail}</h4>
//               <p className="text-xs text-gray-500">
//                 {new Date(viewpost.createdAt).toLocaleDateString()}
//               </p>
//             </div>
//           </div>

//           <div className="flex justify-center bg-gray-50">
//             <img
//               src={`${serverURL}/uploads/${viewpost.postimg}`}
//               alt="post"
//               className="w-60 h-60 object-cover rounded-lg my-4 shadow-md"
//             />
//           </div>

//           {/* LIKE SECTION */}
//           <div className="flex items-center gap-3 px-4 py-2 text-xl">
//             <FaHeart
//               onClick={handleLike}
//               className={`cursor-pointer transition text-xl ${
//                 isLiked ? "text-red-500" : "text-gray-400 hover:text-red-500"
//               }`}
//             />
//             <span className="text-sm">{viewpost.likes?.length || 0} likes</span>
//           </div>

//           {/* CAPTION */}
//           <div className="px-4 pb-3 text-sm text-gray-700">
//             <span className="font-semibold mr-2">{viewpost.title}</span>
//             {viewpost.description}
//           </div>

//           {/* COMMENT SECTION */}
//           <div className="border-t px-4 py-3 max-h-52 overflow-y-auto space-y-3">
//             {viewpost.comments?.length > 0 ? (
//               viewpost.comments.map((c, index) => (
//                 <div key={index} className="flex gap-3 items-start">
//                   <img
//                     src="https://www.bing.com/th/id/OIP.F7xcKYN42j9B7bmj_t5IigHaJQ"
//                     className="w-8 h-8 rounded-full object-cover"
//                     alt="user"
//                   />
//                   <p className="text-sm text-gray-700">
//                     <span className="font-semibold mr-1">{c.user}</span>
//                     {c.text}
//                   </p>
//                 </div>
//               ))
//             ) : (
//               <p className="text-gray-500 text-sm">No comments yet</p>
//             )}
//           </div>

//           {/* ADD COMMENT INPUT */}
//           <div className="flex items-center gap-3 border-t px-4 py-3">
//             <input
//               type="text"
//               placeholder="Add a comment..."
//               value={newComment}
//               onChange={(e) => setNewComment(e.target.value)}
//               className="flex-1 text-sm border rounded-full px-4 py-2 outline-none focus:ring-2 focus:ring-amber-400"
//             />
//             <FaPaperPlane className="text-blue-500 cursor-pointer hover:scale-110 transition" />
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// export default SinglePost;
import React, { useEffect, useState } from "react";
import { FaHeart, FaPaperPlane, FaRegHeart, FaRegComment } from "react-icons/fa";
import { HiOutlineCalendar } from "react-icons/hi";
import PostHeader from "../components/PostHeader";
import { useParams } from "react-router-dom";
import { likePostAPI, viewApostAPI } from "../../../services/allAPIs";
import { serverURL } from "../../../services/serverURL";

function SinglePost() {
  const { id } = useParams();
  const [token, setToken] = useState("");
  const [viewpost, setViewpost] = useState(null);
  const [newComment, setNewComment] = useState("");

  const userMail = sessionStorage.getItem("userMail");

  useEffect(() => {
    const usertoken = sessionStorage.getItem("token");
    if (usertoken) setToken(usertoken);
  }, []);

  const getPost = async (id) => {
    try {
      const reqHeader = { Authorization: `Bearer ${token}` };
      const response = await viewApostAPI(id, reqHeader);
      setViewpost(response.data);
    } catch (err) {
      console.error("Error fetching post:", err);
    }
  };

  const handleLike = async () => {
    try {
      const reqHeader = { Authorization: `Bearer ${token}` };
      await likePostAPI(id, reqHeader);
      getPost(id);
    } catch (err) {
      console.error("Error liking post:", err);
    }
  };

  useEffect(() => {
    if (token) getPost(id);
  }, [token, id]);

  if (!viewpost) {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-bounce text-amber-600 font-bold">Loading Canvas...</div>
      </div>
    );
  }

  const isLiked = viewpost.likes?.includes(userMail);

  return (
    <div className="min-h-screen bg-[#f8f9fa] selection:bg-amber-200">
      <PostHeader />

      <main className="max-w-5xl mx-auto px-4 py-12">
        <div className="bg-white rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] overflow-hidden flex flex-col md:flex-row border border-gray-100">
          
          {/* LEFT SIDE: THE ARTWORK */}
          <div className="md:w-3/5 bg-gray-50 flex items-center justify-center p-6 md:p-12 relative">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-amber-400 to-orange-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
              <img
                src={`${serverURL}/uploads/${viewpost.postimg}`}
                alt="post"
                className="relative rounded-xl shadow-2xl w-full max-h-[600px] object-contain transition-transform duration-500 hover:scale-[1.02]"
              />
            </div>
          </div>

          {/* RIGHT SIDE: INTERACTION */}
          <div className="md:w-2/5 flex flex-col h-[600px] bg-white">
            
            {/* USER INFO */}
            <div className="p-6 border-b border-gray-50">
              <div className="flex items-center gap-4">
                <img
                  src="https://www.bing.com/th/id/OIP.F7xcKYN42j9B7bmj_t5IigHaJQ"
                  className="w-12 h-12 rounded-full ring-2 ring-amber-100 p-0.5"
                  alt="avatar"
                />
                <div>
                  <h4 className="font-bold text-gray-900 tracking-tight">{viewpost.userMail}</h4>
                  <div className="flex items-center text-gray-400 text-xs gap-1">
                    <HiOutlineCalendar />
                    {new Date(viewpost.createdAt).toLocaleDateString(undefined, { month: 'long', day: 'numeric' })}
                  </div>
                </div>
              </div>
            </div>

            {/* CONTENT AREA (Scrollable) */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
              {/* Description */}
              <div>
                <h2 className="text-xl font-black text-gray-800 mb-2 uppercase tracking-tight italic">
                  "{viewpost.title}"
                </h2>
                <p className="text-gray-600 leading-relaxed text-sm">
                  {viewpost.description}
                </p>
              </div>

              {/* Stats Bar */}
              <div className="flex items-center gap-6 py-4 border-y border-gray-50">
                <div 
                  onClick={handleLike}
                  className="flex items-center gap-2 cursor-pointer group"
                >
                  {isLiked ? (
                    <FaHeart className="text-red-500 text-xl transition-transform group-active:scale-150" />
                  ) : (
                    <FaRegHeart className="text-gray-400 text-xl group-hover:text-red-400" />
                  )}
                  <span className="font-bold text-sm text-gray-700">{viewpost.likes?.length || 0}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-400">
                  <FaRegComment className="text-xl" />
                  <span className="font-bold text-sm text-gray-700">{viewpost.comments?.length || 0}</span>
                </div>
              </div>

              {/* Comments list */}
              <div className="space-y-4">
                {viewpost.comments?.map((c, index) => (
                  <div key={index} className="flex gap-3 animate-fade-in">
                    <div className="w-8 h-8 rounded-full bg-amber-100 flex-shrink-0 flex items-center justify-center text-[10px] font-bold text-amber-700">
                      {c.user?.substring(0, 2).toUpperCase()}
                    </div>
                    <div className="bg-gray-50 rounded-2xl rounded-tl-none p-3 shadow-sm border border-gray-100 w-full">
                      <p className="text-xs font-bold text-gray-900 mb-1">{c.user}</p>
                      <p className="text-sm text-gray-600 leading-snug">{c.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* INPUT BOX */}
            <div className="p-6 bg-white">
              <div className="relative flex items-center">
                <input
                  type="text"
                  placeholder="Share your thoughts..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  className="w-full bg-gray-50 border-none rounded-2xl px-5 py-4 text-sm focus:ring-2 focus:ring-amber-400 transition-all outline-none pr-12"
                />
                <button className="absolute right-3 p-2 text-amber-600 hover:text-amber-700 hover:scale-110 transition-all">
                  <FaPaperPlane />
                </button>
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}

export default SinglePost;