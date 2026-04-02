import React, { useState, useEffect, useRef } from 'react';
// Importing specific icons from react-icons
import { BiSearch, BiDotsVerticalRounded, BiSmile, BiMicrophone } from 'react-icons/bi';
import { MdMessage, MdAttachFile, MdSend, MdDoneAll, MdChevronLeft } from 'react-icons/md';
import { IoIosArrowBack } from "react-icons/io";
import { Link } from 'react-router-dom';
const ChatPage = () => {
  const [activeChat, setActiveChat] = useState(1);
  const [inputText, setInputText] = useState('');
  const scrollRef = useRef(null);

  const contacts = [
    { id: 1, name: 'Alex Johnson', lastMsg: 'The demo looks great!', time: '10:45 AM', online: true },
    { id: 2, name: 'Design Team', lastMsg: 'Check the new assets', time: '9:12 AM', online: false },
    { id: 3, name: 'Sarah Miller', lastMsg: 'Are we still meeting at 5?', time: 'Yesterday', online: true },
  ];

  const [messages, setMessages] = useState([
    { id: 1, text: "Hey! How's the React project going?", sent: false, time: '10:40 AM' },
    { id: 2, text: "It's coming along well. Just working on the Tailwind UI now.", sent: true, time: '10:42 AM' },
  ]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newMessage = {
      id: Date.now(),
      text: inputText,
      sent: true,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages([...messages, newMessage]);
    setInputText('');
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="flex h-screen w-full bg-[#f0f2f5] antialiased overflow-hidden">
      <div className="flex w-full h-full bg-white shadow-2xl overflow-hidden">
        
        <div className={`w-full md:w-1/3 lg:w-[30%] flex flex-col border-r border-gray-300 ${activeChat ? 'hidden md:flex' : 'flex'}`}>
          <header className="h-[60px] bg-[#f0f2f5] flex items-center px-4 justify-between border-b border-gray-200">
           
            <div className='flex items-center space-x-2'>
                <Link to={'/user'}><IoIosArrowBack  className='text-2xl animate-ping'/></Link>
                <div className="w-10 h-10 bg-slate-300 rounded-full overflow-hidden cursor-pointer">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" />
            </div>
            </div>
            <div className="flex gap-5 text-[#54656f] text-2xl">
              <MdMessage className="cursor-pointer" title="New Chat" />
              <BiDotsVerticalRounded className="cursor-pointer" title="Menu" />
            </div>
          </header>

          <div className="p-2 bg-white">
            <div className="relative flex items-center bg-[#f0f2f5] rounded-xl px-3 py-1.5">
              <BiSearch className="text-gray-500 mr-4 text-xl" />
              <input 
                type="text" 
                placeholder="Search or start new chat" 
                className="bg-transparent text-sm w-full focus:outline-none"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            {contacts.map((contact) => (
              <div 
                key={contact.id}
                onClick={() => setActiveChat(contact.id)}
                className={`flex items-center p-3 cursor-pointer hover:bg-[#f5f6f6] border-b border-gray-50 ${activeChat === contact.id ? 'bg-[#f0f2f5]' : ''}`}
              >
                <div className="w-12 h-12 rounded-full overflow-hidden mr-3">
                  <img src={`https://api.dicebear.com/7.x/initials/svg?seed=${contact.name}`} alt="avatar" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-normal text-[17px] text-[#111b21]">{contact.name}</h3>
                    <span className="text-[11px] text-gray-500">{contact.time}</span>
                  </div>
                  <p className="text-[14px] text-gray-500 truncate">{contact.lastMsg}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* --- MAIN CHAT --- */}
        <div className={`flex-1 flex flex-col bg-[#efe7dd] relative ${!activeChat ? 'hidden md:flex' : 'flex'}`}>
          <div 
            className="absolute inset-0 opacity-[0.08] pointer-events-none"
            style={{ backgroundImage: "url('https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png')" }}
          ></div>

          <header className="h-[60px] bg-[#f0f2f5] z-10 flex items-center px-4 justify-between border-b border-gray-200">
            <div className="flex items-center">
              <MdChevronLeft className="md:hidden mr-2 text-2xl cursor-pointer" onClick={() => setActiveChat(null)} />
              <div className="w-10 h-10 rounded-full overflow-hidden mr-3">
                <img src={`https://api.dicebear.com/7.x/initials/svg?seed=${contacts.find(c => c.id === activeChat)?.name}`} alt="avatar" />
              </div>
              <div>
                <h2 className="text-[16px] font-medium leading-tight">{contacts.find(c => c.id === activeChat)?.name}</h2>
                <span className="text-[12px] text-gray-500">online</span>
              </div>
            </div>
            <div className="flex gap-6 text-[#54656f] text-2xl">
              <BiSearch className="cursor-pointer" />
              <BiDotsVerticalRounded className="cursor-pointer" />
            </div>
          </header>

          <main ref={scrollRef} className="flex-1 overflow-y-auto p-4 md:px-12 z-10 space-y-2">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.sent ? 'justify-end' : 'justify-start'}`}>
                <div className={`relative max-w-[85%] md:max-w-[60%] px-3 py-1.5 rounded-lg shadow-sm ${msg.sent ? 'bg-[#dcf8c6] rounded-tr-none' : 'bg-white rounded-tl-none'}`}>
                  <p className="text-[#111b21] text-[14.2px] pb-1 pr-8">{msg.text}</p>
                  <div className="flex items-center justify-end gap-1">
                    <span className="text-[10px] text-gray-500 uppercase">{msg.time}</span>
                    {msg.sent && <MdDoneAll className="text-blue-400 text-lg" />}
                  </div>
                </div>
              </div>
            ))}
          </main>

          <footer className="bg-[#f0f2f5] z-10 p-2 flex items-center gap-3">
            <div className="flex px-2 text-[#54656f] text-2xl gap-4">
              <BiSmile className="cursor-pointer" />
              <MdAttachFile className="cursor-pointer rotate-45" />
            </div>
            <form onSubmit={handleSendMessage} className="flex-1">
              <input 
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Type a message" 
                className="w-full py-2.5 px-4 rounded-lg bg-white focus:outline-none text-[15px]"
              />
            </form>
            <div className="px-2 text-[#54656f] text-2xl">
              {inputText.trim() ? (
                <button type="submit">
                  <MdSend className="text-[#00a884]" />
                </button>
              ) : (
                <BiMicrophone className="cursor-pointer" />
              )}
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default ChatPage;