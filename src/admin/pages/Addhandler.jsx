import React, { useState } from 'react';
import { AddeventhandlerAPI } from '../../../services/allAPIs';
import Adminheader from '../components/Adminheader';
import Adminsidebar from '../components/Adminsidebar';
import { HiUserAdd, HiMail, HiLockClosed, HiBadgeCheck } from 'react-icons/hi';

function Addhandler() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    role: 'Event handler',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { username, password, email, role } = formData;

    if (!username || !password || !email || !role) {
      alert("Please fill all the fields");
    } else {
      const response = await AddeventhandlerAPI(formData);
      if (response.status === 200) {
        alert(response.data.message);
        setFormData({ username: "", email: "", password: "", role: "Event handler" });
      } else {
        alert(response.response.data.message);
      }
    }
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-[#0f172a]">
      <Adminheader />

      <div className="flex flex-1 overflow-hidden">
        <Adminsidebar />

        <main className="flex-1 overflow-y-auto bg-slate-950 flex items-center justify-center p-4 lg:p-10 relative">
          
          <div className="absolute top-20 left-20 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl"></div>

          <div className="relative w-full max-w-lg">
            <form 
              onSubmit={handleSubmit} 
              className="bg-slate-900/50 backdrop-blur-2xl rounded-3xl p-8 shadow-2xl border border-slate-800 flex flex-col gap-5"
            >
              <div className="text-center space-y-2 mb-4">
                <h2 className="text-3xl font-bold text-white tracking-tight">
                  Add <span className="text-blue-500">Handler</span>
                </h2>
                <p className="text-slate-400 text-sm">Create a new event handler account for the system.</p>
              </div>

              <div className="space-y-1">
                <label className="text-slate-300 text-xs font-bold uppercase tracking-wider ml-1">Username</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <HiUserAdd className="text-slate-500" />
                  </div>
                  <input
                    type="text"
                    value={formData.username}
                    onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                    placeholder="john_doe"
                    className="w-full pl-10 pr-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-slate-300 text-xs font-bold uppercase tracking-wider ml-1">Email Address</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <HiMail className="text-slate-500" />
                  </div>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="john@example.com"
                    className="w-full pl-10 pr-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                    required
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-slate-300 text-xs font-bold uppercase tracking-wider ml-1">Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <HiLockClosed className="text-slate-500" />
                  </div>
                  <input
                    type="password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                    required
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-slate-300 text-xs font-bold uppercase tracking-wider ml-1">Assigned Role</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <HiBadgeCheck className="text-slate-500" />
                  </div>
                  <input
                    type="text"
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 bg-slate-800/30 border border-slate-700/50 rounded-xl text-slate-400 cursor-not-allowed outline-none"
                    readOnly
                  />
                </div>
              </div>

              <button
                type="submit"
                className="mt-4 w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-900/20 transition-all duration-300 transform hover:-translate-y-1 active:scale-95"
              >
                Create Account
              </button>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Addhandler;