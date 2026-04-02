import React, { useState, useEffect } from "react";
import EvenHeader from "../components/EvenHeader";
import Footer from "../../components/Footer";
import { EditAeventAPI, viewAEventfrhandlerAPI } from "../../../services/allAPIs";
import { useNavigate, useParams } from "react-router-dom";

function Editevent() {
  const { id } = useParams();

  const [addevent, setAddevent] = useState({
    title: "",
    category: "",
    date: "",
    time: "",
    location: "",
    price: "",
    type: "",
    artist: "",
    description: "",
    imageurl: "",
    eventImages: []
  });

  const [token, setToken] = useState("");
  const [preview, setPreview] = useState("");
  const [previewlist, setPreviewList] = useState([]);
  const navigate=useNavigate()
  useEffect(() => {
    const storedToken = sessionStorage.getItem("token");
    if (storedToken) setToken(storedToken);
  }, []);

  const viewaevent = async (id) => {
    try {
      const reqHeader = {
        Authorization: `Bearer ${token}`
      };
      const response = await viewAEventfrhandlerAPI(id, reqHeader);
      setAddevent(response.data); 
    } catch (err) {
      console.error("ERROR", err);
    }
  };

  useEffect(() => {
    if (token) {
      viewaevent(id);
    }
  }, [token, id]);

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const imageArray = [...addevent.eventImages, file];
    setAddevent({ ...addevent, eventImages: imageArray });

    const url = URL.createObjectURL(file);
    setPreview(url);
    setPreviewList([...previewlist, url]);
  };

  const handlesubmit = async () => {
    const { title, category, date, time, location, price, type, artist, description, eventImages, imageurl } = addevent;

    if (!title || !category || !date || !time || !location || !price || !type || !artist || !description || !imageurl) {
      alert("Please fill the form");
      return;
    }

    const reqHeader = {
      Authorization: `Bearer ${token}`
    };

    const reqBody = new FormData();
    for (let key in addevent) {
      if (key !== "eventImages") {
        reqBody.append(key, addevent[key]);
      } else {
        addevent.eventImages.forEach((item) => {
          reqBody.append("eventImages", item);
        });
      }
    }

    try {
      const result = await EditAeventAPI(id, reqBody, reqHeader);
      if (result.status === 200) {
        alert(result.data.message);
        navigate('/event/viewevent')
      } else if (result.status === 402) {
        alert(result.response.data.message);
      } else {
        alert("Server error");
      }
    } catch (err) {
      console.error("Error", err);
    }
  };

  return (
    <>
      <div className="p-6 bg-gray-50 min-h-screen mt-20">
        <EvenHeader />
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 text-center">Edit Event</h1>
          <p className="text-gray-500 mt-1 text-center"> Update and republish your event </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-4xl mx-auto">
          <form className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-gray-700 font-medium mb-2">Event Name</label>
              <input
                value={addevent.title}
                onChange={(e) => setAddevent({ ...addevent, title: e.target.value })}
                type="text"
                placeholder="Enter event name"
                className="w-full border rounded-lg px-4 py-2"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">Event Category</label>
              <input
                value={addevent.category}
                onChange={(e) => setAddevent({ ...addevent, category: e.target.value })}
                type="text"
                placeholder="Enter category"
                className="w-full border rounded-lg px-4 py-2"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">Event Date</label>
              <input
                value={addevent.date}
                onChange={(e) => setAddevent({ ...addevent, date: e.target.value })}
                type="date"
                className="w-full border rounded-lg px-4 py-2"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">Event Time</label>
              <input
                value={addevent.time}
                onChange={(e) => setAddevent({ ...addevent, time: e.target.value })}
                type="time"
                className="w-full border rounded-lg px-4 py-2"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">Thumbnail</label>
              <input
                value={addevent.imageurl}
                onChange={(e) => setAddevent({ ...addevent, imageurl: e.target.value })}
                type="text"
                placeholder="Thumbnail URL"
                className="w-full border rounded-lg px-4 py-2"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">Location</label>
              <input
                value={addevent.location}
                onChange={(e) => setAddevent({ ...addevent, location: e.target.value })}
                type="text"
                placeholder="Enter location"
                className="w-full border rounded-lg px-4 py-2"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">Price (₹)</label>
              <input
                value={addevent.price}
                onChange={(e) => setAddevent({ ...addevent, price: e.target.value })}
                type="number"
                placeholder="Enter price"
                className="w-full border rounded-lg px-4 py-2"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-gray-700 font-medium mb-2">Event Type</label>
              <input
                value={addevent.type}
                onChange={(e) => setAddevent({ ...addevent, type: e.target.value })}
                type="text"
                placeholder="paid/free"
                className="w-full border rounded-lg px-4 py-2"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-gray-700 font-medium mb-2">Artists</label>
              <textarea
                value={addevent.artist}
                onChange={(e) => setAddevent({ ...addevent, artist: e.target.value })}
                rows="4"
                placeholder="Enter Artists name"
                className="w-full border rounded-lg px-4 py-2"
              ></textarea>
            </div>

            <div className="md:col-span-2">
              <label className="block text-gray-700 font-medium mb-2">Description</label>
              <textarea
                value={addevent.description}
                onChange={(e) => setAddevent({ ...addevent, description: e.target.value })}
                rows="4"
                placeholder="Enter event description"
                className="w-full border rounded-lg px-4 py-2"
              ></textarea>
            </div>

            <div className="md:col-span-2">
              <label className="block text-gray-700 font-medium mb-2">
                <input
                  type="file"
                  className="w-full border rounded-lg px-4 py-2 bg-gray-50 hidden"
                  onChange={handleUpload}
                />{
              preview?
              <div className="flex gap-1">
              {
                previewlist.length<3?
                <div>
                  <img src="https://th.bing.com/th/id/OIP.5Vm_Ma1iFPmEha__MOT8DwHaHa?w=163&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" height={'50px'} width={'50px'}  alt="" />
              </div>
                :""
                
              }
              {
                previewlist&&previewlist.map(item=>(
                  <img src={item} alt="" width={"50px"} height={"50px"} />
                ))
              }
              </div>
              :
              <img src="https://cdn.pixabay.com/photo/2016/01/03/00/43/upload-1118929_1280.png" height={'50px'} width={'50px'}  alt="" />
             }
            </label>
            </div>
          
          <div className="md:col-span-2 flex justify-end gap-4 mt-4">
            <button type="reset"className="px-6 py-2 rounded-xl border border-gray-300 text-gray-600 hover:bg-gray-100">Cancel</button>
            <button onClick={handlesubmit} type="button" className="px-8 py-2 rounded-xl bg-red-600 text-white hover:bg-green-700 shadow-lg" > Add Event</button>
          </div>

        </form>
      </div>
    </div>
     <Footer/>
     </>
  );
}

export default Editevent;
