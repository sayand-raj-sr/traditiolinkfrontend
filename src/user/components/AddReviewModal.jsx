import React, { useEffect, useState } from "react";
import { FaStar } from "react-icons/fa"; 
import { IoClose } from "react-icons/io5";
import { postreviewAPI } from "../../../services/allAPIs";

function AddReviewModal({ isOpen, onClose, onSubmit }) {
  const [review, setReview] = useState("");
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0); 
  const[token,settoken]=useState('')
  useEffect(()=>{
    const usertoken=sessionStorage.getItem('token')
    if(usertoken){
     settoken(usertoken)
    }
  },[])
  if (!isOpen) return null;

  const handleSubmit =async() => {
    if (review.trim() && rating > 0) {
    }
    try{
       const reqHeader={
       Authorization:`Bearer ${token}`
      }
      const reqBody=({review,rating})

      const response=await postreviewAPI(reqBody,reqHeader)
      console.log(response);
      onSubmit({ review, rating });
      setReview("");
      setRating(0);
      onClose();
    }
    catch(err){
        console.log(err);
        
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 p-4 transition-opacity duration-300">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden transform transition-all scale-100 animate-in zoom-in-95 duration-200">

        <div className="relative h-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />
        
        <div className="p-8">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Review Experience</h2>
              <p className="text-sm text-gray-500">Share your thoughts with the community</p>
            </div>
            <button 
              onClick={onClose}
              className="p-2 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <IoClose size={24} />
            </button>
          </div>

          {/* Rating Section */}
          <div className="flex flex-col items-center mb-8">
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onMouseEnter={() => setHover(star)}
                  onMouseLeave={() => setHover(0)}
                  onClick={() => setRating(star)}
                  className="transition-transform active:scale-90 duration-100"
                >
                  <FaStar
                    className={`text-4xl transition-colors duration-200 ${
                      star <= (hover || rating) ? "text-yellow-400" : "text-gray-200"
                    }`}
                  />
                </button>
              ))}
            </div>
            {rating > 0 && (
              <span className="mt-2 text-sm font-medium text-indigo-600 animate-pulse">
                {rating === 5 ? "Excellent!" : rating === 4 ? "Great!" : rating === 3 ? "Good" : "Could be better"}
              </span>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700">Write your feedback</label>
            <textarea
              value={review}
              onChange={(e) => setReview(e.target.value)}
              placeholder="What did you like or dislike?"
              className="w-full border-2 border-gray-100 rounded-xl p-4 h-32 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all resize-none text-gray-700"
            />
          </div>

          <div className="flex gap-4 mt-8">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-3 rounded-xl font-bold text-gray-500 bg-gray-50 hover:bg-gray-100 hover:text-gray-700 transition-all"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={!review.trim() || rating === 0}
              className={`flex-1 px-4 py-3 rounded-xl font-bold text-white shadow-lg transition-all 
                ${!review.trim() || rating === 0 
                  ? "bg-gray-300 cursor-not-allowed shadow-none" 
                  : "bg-indigo-600 hover:bg-indigo-700 hover:shadow-indigo-200 hover:-translate-y-0.5"
                }`}
            >
              Post Review
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddReviewModal;