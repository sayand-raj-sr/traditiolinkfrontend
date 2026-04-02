import React, { useEffect, useState } from 'react';
import Adminheader from '../components/Adminheader';
import Adminsidebar from '../components/Adminsidebar';
import { getalleventhandlerAPI, getallusersAPI } from '../../../services/allAPIs';

function Alldatas() {
    const [allUsers, setAllUsers] = useState(true);
    const [eventHandlers, setEventHandlers] = useState(false);
    const [users, setUsers] = useState([]);
    const [eventhandler, setEventHandler] = useState([]);
    const [token, setToken] = useState('');

    
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 8;

    useEffect(() => {
        const admintoken = sessionStorage.getItem('token');
        if (admintoken){
          setToken(admintoken);
        } 
    }, []);

    const getallusers = async () => {
        try {
            const reqHeader = { Authorization: `Bearer ${token}` };
            const response = await getallusersAPI(reqHeader);
            setUsers(response.data.response );
        } catch (err) {
             console.log(err) 
            }
    };

    const getalleventhandler = async () => {
        try {
            const reqHeader = { Authorization: `Bearer ${token}` };
            const response = await getalleventhandlerAPI(reqHeader);
            setEventHandler(response.data.response );
        } catch (err) {
             console.log(err); 
            }
    };

    useEffect(() => {
        if (token) {
            getallusers();
            getalleventhandler();
        }
    }, [token]);

    
    const activeData = allUsers ? users : eventhandler;
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = activeData.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(activeData.length / itemsPerPage);

    const handleTabChange = (type) => {
        setCurrentPage(1); 
        if (type === 'users') { setAllUsers(true); setEventHandlers(false); }
        else { setAllUsers(false); setEventHandlers(true); }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Adminheader />
            <div className="md:grid grid-cols-5 min-h-screen">
                <div className="col-span-1">
                    <Adminsidebar />
                </div>

                <div className="col-span-4 p-4 md:p-10">
                    <div className="max-w-7xl mx-auto">
                        <header className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
                            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
                                Management <span className="text-blue-600">Portal</span>
                            </h1>
                            
                            <div className="flex bg-white p-1 rounded-xl shadow-sm border border-gray-200">
                                <button 
                                    onClick={() => handleTabChange('users')}
                                    className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all ${allUsers ? "bg-blue-600 text-white shadow-md" : "text-gray-500 hover:text-blue-600"}`}>
                                    Registered Users
                                </button>
                                <button 
                                    onClick={() => handleTabChange('handlers')}
                                    className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all ${eventHandlers ? "bg-blue-600 text-white shadow-md" : "text-gray-500 hover:text-blue-600"}`}>
                                    Event Handlers
                                </button>
                            </div>
                        </header>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {currentItems.length > 0 ? (
                                currentItems.map((item) => (
                                    <div key={item._id} className="group relative bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-xl transition-all duration-300">
                                        <div className="flex flex-col items-center">
                                            <div className="relative">
                                                <img 
                                                    src={item.profile || "https://www.w3schools.com/howto/img_avatar.png"} 
                                                    className="w-20 h-20 rounded-full object-cover border-4 border-blue-50 group-hover:border-blue-100 transition-colors"
                                                    alt="avatar"
                                                />
                                                <div className="absolute bottom-0 right-0 w-5 h-5 bg-green-500 border-2 border-white rounded-full"></div>
                                            </div>
                                            
                                            <div className="mt-4 text-center">
                                                <h3 className="font-bold text-gray-800 text-lg truncate w-40">{item.username}</h3>
                                                <p className="text-xs text-gray-400 mb-2 truncate w-40">{item.email}</p>
                                                
                                                <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${allUsers ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'}`}>
                                                    {item.role || (allUsers ? "User" : "Handler")}
                                                </span>
                                            </div>
                                        </div>
                                        
                                        <div className="mt-6 pt-4 border-t border-gray-50 flex justify-between items-center text-[10px] text-gray-400">
                                            <span>ID: {item._id.slice(-8)}</span>
                                            <button className="text-blue-600 font-bold hover:underline">Details</button>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="col-span-full py-20 text-center">
                                    <p className="text-gray-400 text-xl font-light">No data found in this collection.</p>
                                </div>
                            )}
                        </div>

                        {totalPages > 1 && (
                            <div className="mt-12 flex justify-center items-center gap-4">
                                <button 
                                    disabled={currentPage === 1}
                                    onClick={() => setCurrentPage(prev => prev - 1)}
                                    className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-600 disabled:opacity-50 hover:bg-gray-50 transition-colors">
                                    Previous
                                </button>
                                <span className="text-sm font-medium text-gray-700">
                                    Page {currentPage} of {totalPages}
                                </span>
                                <button 
                                    disabled={currentPage === totalPages}
                                    onClick={() => setCurrentPage(prev => prev + 1)}
                                    className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-600 disabled:opacity-50 hover:bg-gray-50 transition-colors">
                                    Next
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Alldatas;