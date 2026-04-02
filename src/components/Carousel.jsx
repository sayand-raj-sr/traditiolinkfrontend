import React, { useEffect, useState } from "react";
import { gethomereviewAPI } from "../../services/allAPIs";

const Carousel = () => {
  const [index, setIndex] = useState(0);

  const prev = () => setIndex(index === 0 ? review.length - 1 : index - 1);
  const next = () => setIndex(index === review.length - 1 ? 0 : index + 1);
  const[review,setreview]=useState([])
    
   const getreview=async()=>{
    try{
       const response=await gethomereviewAPI()
       console.log(response);
       setreview(response.data.response)
    }
    catch(err){
      console.log(err);
      
    }
   }

   useEffect(()=>{
    getreview()
   },[])
  return (
    <>
    <h2 className="text-center text-4xl font-extrabold text-gray-800 mb-2">What Our Users Say </h2>
    {
      review&&review.length>0?
      <div className="relative max-w-xl mx-auto bg-white shadow-lg rounded-lg p-6 text-center h-50">
      <h2 className="text-xl font-semibold mb-2">{review[index].userMail}</h2>
      <p className="text-gray-600 mb-4 italic">{review[index].review}</p>
    
     <div className="flex justify-center mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <span
            key={i}
            className={`text-2xl ${
              i <review[index].rating ? "text-yellow-400" : "text-gray-300"
            }`}
          >
            ★
          </span>
        ))}
      </div> 

      
      <button
        onClick={prev} className="absolute top-1/2 left-2 -translate-y-1/2 bg-black/30 text-white p-2 rounded-full">❮
      </button>
      <button
        onClick={next} className="absolute top-1/2 right-2 -translate-y-1/2 bg-black/30 text-white p-2 rounded-full"> ❯
      </button>
    </div>
      :"apierror"
    }
    </>
  );
};

export default Carousel;