import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { EditAcustomeventAPI, viewAcustomeAPI } from "../../../services/allAPIs";

function EditCustomizeEvent() {
  const navigate = useNavigate();
  const [token, setToken] = useState("");
  const [event, setEvent] = useState({
    date: "",
    description: "",
    imageUrl: "",
    location: "",
    peopleCount: 0,
    price: 0,
    status: "PENDING",
    time: "",
    title: "",
    type: "",
  });
  const { id } = useParams();
  useEffect(() => {
    const eventToken = sessionStorage.getItem("token");
    if (eventToken) {
      setToken(eventToken);
    }
  }, []);

  const getSingleEvent = async (id) => {
    try {
      const reqHeader = {
        Authorization: `Bearer ${token}`,
      };

      const response = await viewAcustomeAPI(id, reqHeader);
      console.log(response);
      setEvent(response.data);
    } catch (err) {
      console.log(err);
    }
    };
   const handleeditevent=async()=>{
    console.log(event);
    try{
        const reqHeader = {
        Authorization: `Bearer ${token}`,
      };

      const response=await EditAcustomeventAPI(id,event,reqHeader)
      console.log(response);
      alert(response.data.message)
    }
    catch(err){
        console.log(err);
        
    }
   }
  useEffect(() => {
    if (token) {
      getSingleEvent(id);
    }
  }, [token, id]);



  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50 py-12 px-4 flex justify-center items-center font-sans">
      <div className="max-w-5xl w-full bg-white/80 backdrop-blur-md rounded-[2rem] shadow-2xl border border-white overflow-hidden flex flex-col md:flex-row">
        {/* Left preview section */}
        <div className="md:w-1/3 bg-green-900 relative min-h-[400px]">
          <img
            src={event.imageUrl || "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&q=80"}
            alt="Event Preview"
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 flex flex-col justify-end p-8 text-white bg-gradient-to-t from-green-950">
            <div className="mb-4">
              <span className="bg-yellow-500 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                {event.status}
              </span>
            </div>
            <h2 className="text-2xl font-bold leading-tight uppercase tracking-tight">
              {event.title || "Event Title Preview"}
            </h2>
            <p className="text-sm opacity-70 mt-2 line-clamp-3 italic">
              {event.description || "This is where your event description will appear to give you a feel of the final layout."}
            </p>
          </div>
        </div>

        {/* Right edit section */}
        <div className="md:w-2/3 p-8 lg:p-12 bg-white/50">
          <header className="mb-10">
            <h1 className="text-3xl font-black text-gray-800 tracking-tight">
              Modify Event
            </h1>
            <p className="text-gray-500 mt-1 italic">
              Refine your custom event parameters
            </p>
          </header>

          <div className="space-y-8">
            {/* Form fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8">
              <div className="group">
                <label className="text-[10px] font-bold text-gray-400 uppercase mb-1 block">
                  Event Name
                </label>
                <input
                  name="title"
                  value={event.title}
                  onChange={(e)=>setEvent({...event,title:e.target.value})}
                  type="text"
                  placeholder="Enter title..."
                  className="w-full border-b-2 border-gray-100 py-2 outline-none focus:border-green-600 transition-colors text-gray-800 font-medium bg-transparent"
                />
              </div>

              <div className="group">
                <label className="text-[10px] font-bold text-gray-400 uppercase mb-1 block">
                  Category
                </label>
                <input
                  name="type"
                  value={event.type}
                   onChange={(e)=>setEvent({...event,type:e.target.value})}
                  type="text"
                  placeholder="Wedding, Birthday, etc."
                  className="w-full border-b-2 border-gray-100 py-2 outline-none focus:border-green-600 transition-colors text-gray-800 bg-transparent"
                />
              </div>

              <div className="flex gap-4">
                <div className="w-1/2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase mb-1 block">
                    Date
                  </label>
                  <input
                    name="date"
                    value={event.date}
                     onChange={(e)=>setEvent({...event,date:e.target.value})}

                    type="date"
                    className="w-full border-b-2 border-gray-100 py-2 outline-none focus:border-green-600 text-sm bg-transparent"
                  />
                </div>
                <div className="w-1/2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase mb-1 block">
                    Time
                  </label>
                  <input
                    name="time"
                    value={event.time}
                    onChange={(e)=>setEvent({...event,time:e.target.value})}
                    type="time"
                    className="w-full border-b-2 border-gray-100 py-2 outline-none focus:border-green-600 text-sm bg-transparent"
                  />
                </div>
              </div>

              <div className="group">
                <label className="text-[10px] font-bold text-gray-400 uppercase mb-1 block">
                  Price Point ($)
                </label>
                <input
                  name="price"
                  value={event.price}
                  onChange={(e)=>setEvent({...event,price:e.target.value})}
                  type="number"
                  placeholder="0.00"
                  className="w-full border-b-2 border-gray-100 py-2 outline-none focus:border-green-600 transition-colors text-gray-800 bg-transparent"
                />
              </div>

              <div className="md:col-span-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase mb-1 block">
                  Banner Image URL
                </label>
                <input
                  name="imageUrl"
                  value={event.imageUrl}
                   onChange={(e)=>setEvent({...event,imageUrl:e.target.value})}

                  type="text"
                  placeholder="https://source.unsplash.com/..."
                  className="w-full border-b-2 border-gray-100 py-2 outline-none focus:border-green-600 transition-colors text-xs italic bg-transparent text-blue-500"
                />
              </div>

              <div className="md:col-span-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase mb-1 block">
                  Detailed Description
                </label>
                <textarea
                  name="description"
                  value={event.description}
                   onChange={(e)=>setEvent({...event,description:e.target.value})}

                  rows="2"
                  placeholder="Write something about the event..."
                  className="w-full border-b-2 border-gray-100 py-2 outline-none focus:border-green-600 transition-colors bg-transparent resize-none"
                ></textarea>
              </div>
            </div>
            <div className="group">
                <label className="text-[10px] font-bold text-gray-400 uppercase mb-1 block">
                    Status
                </label>
                <select
                    name="status"
                    value={event.status}
                    onChange={(e) =>
                    setEvent({ ...event, status: e.target.value })
                    }
                    className="w-full border-b-2 border-gray-100 py-2 outline-none focus:border-green-600 bg-transparent text-gray-800"
                >
                    <option value="PENDING">Pending</option>
                    <option value="APPROVED">Approved</option>
                    <option value="REJECTED">Rejected</option>
                </select>
                </div>


            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button onClick={handleeditevent} className="flex-[2] bg-gray-900 text-white py-4 rounded-2xl font-bold hover:bg-black transition-all shadow-xl active:scale-95">
                Save Changes
              </button>
              <button
                onClick={() => navigate(-1)}
                className="flex-1 bg-white border border-gray-200 text-gray-500 py-4 rounded-2xl font-bold hover:bg-gray-50 transition-all"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EditCustomizeEvent;