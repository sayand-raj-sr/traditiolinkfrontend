import React, { useEffect, useRef, useState } from 'react';
import { FaArrowRight, FaWhatsapp, FaInstagram, FaFacebook , FaFire} from 'react-icons/fa';
import Carousel from '../components/Carousel';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useNavigate } from 'react-router-dom';
import './Home.css'
import { gethomeeventAPI } from '../../services/allAPIs';
function Home() {
  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const galleryRef = useRef(null);
  const contactRef = useRef(null);
  const  navigate=useNavigate()
  const scrollToSection = (ref) => {
    ref.current.scrollIntoView({ behavior: 'smooth' });
  };
  const[events,setEvents]=useState('')
  
  const cards = [
    { id: 1, title: "Kathakali", img: "https://th.bing.com/th/id/OIP.jPzIBvnhuvb4kVhkgJP1VgHaJQ?w=208&h=260&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1" },
    { id: 2, title: "Bharathanathyam", img: "https://wallpaperaccess.com/full/1315407.jpg" },
    { id: 3, title: "Theyyam", img: "https://i.pinimg.com/1200x/f0/b0/b9/f0b0b97b25cdc9d77e8c048b6033f822.jpg" },
    { id: 4, title: "Thiruvathira", img: "https://i.pinimg.com/1200x/27/02/cf/2702cf87ceedec7aa265893cc3bb4c87.jpg" },
  ];

  const displayevent=async()=>{
    try{
      const homeevent=await gethomeeventAPI()
      console.log(homeevent);
      setEvents(homeevent.data)
      
    }
    catch(err){
       console.log("ERROR",err);
       
    }
  }
  useEffect(()=>{
    displayevent()
  },[])
  return (
    <>
      <Header scrollToSection={{home: () => scrollToSection(homeRef), about: () => scrollToSection(aboutRef), gallery: () => scrollToSection(galleryRef), contact: () => scrollToSection(contactRef) }}/>
      <section ref={homeRef}
        style={{
          backgroundImage: 'url("https://i.pinimg.com/736x/b6/bb/da/b6bbdab2c6b41f74f28fca92ad3b55c6.jpg")',}}
        className='h-screen flex flex-col justify-center items-center text-center px-5 bg-cover bg-center bg-fixed relative'>
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 flex flex-col items-center">
          <h1 id='h1' className='text-5xl md:text-7xl font-extrabold text-white mb-6 animate-fade-in opacity-90'>Welcome to TradiTioLink</h1>
          <p className='text-lg md:text-2xl text-white max-w-3xl mb-8 opacity-90'>Discover India’s rich cultural heritage — traditions, festivals, art forms, rituals, and the stories behind them.</p>
          <button onClick={()=>navigate('/login')}  className='bg-green-500 hover:bg-green-700 transition-all duration-300 text-white font-bold px-6 py-3 rounded-lg flex items-center gap-2 shadow-lg transform hover:scale-105'>Know More <FaArrowRight className='animate-pulse' /></button>
        </div>
      </section>

      <section className="py-24 px-6 md:px-20 relative overflow-hidden ">
  <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
    <div className="absolute top-10 left-10 w-64 h-64 bg-green-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
    <div className="absolute bottom-10 right-10 w-64 h-64 bg-yellow-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
  </div>

  <div className="relative max-w-7xl mx-auto">
    <div className="flex flex-col lg:flex-row items-center gap-16">
      
      <div className="relative w-full lg:w-1/2 flex items-center justify-center">
        <div className="relative z-10 w-4/5">
          <img 
            src="https://i.pinimg.com/736x/65/5c/dd/655cddd04b465d184653ebfe2b728e11.jpg"
            alt="Kathakali" 
            className="rounded-3xl shadow-2xl w-full h-[450px] object-cover border-8 border-white"
          />
        </div>
        
        <div className="absolute -bottom-10 -right-4 z-20 w-1/2 hidden md:block">
          <img
            src="https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExaTBqNnNsM2JrNTdmdWRiYXVpcXM5N3g4OTVnOTJlM29hNXM0NmJ6NiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/V4PU596v8KTp2PBnYz/giphy.webp"
            alt="Festival" 
            className="rounded-2xl shadow-2xl w-full h-64 object-cover border-4 border-white transform rotate-3 hover:rotate-0 transition-transform duration-500"
          />
        </div>

        <div className="absolute -top-6 -left-6 z-20 bg-green-600 text-white p-6 rounded-2xl shadow-xl hidden sm:block">
          <p className="text-3xl font-bold italic leading-none">100+</p>
          <p className="text-xs uppercase tracking-widest mt-1">Traditions</p>
        </div>
      </div>

      <div className="w-full lg:w-1/2 space-y-8">
        <div className="relative">
          <span className="text-green-600 font-bold tracking-[0.2em] uppercase text-sm mb-2 block">
            Our Cultural Soul
          </span>
          <h2 className="text-4xl md:text-6xl font-black text-gray-900 leading-tight">
            Traditions That <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-green-400">Breathe</span>
          </h2>
          <div className="w-20 h-1.5 bg-green-600 mt-4 rounded-full"></div>
        </div>

        <div className="space-y-6">
          <p className="text-gray-600 text-lg md:text-xl leading-relaxed font-medium">
            TraditioLink is more than a platform; it's a digital sanctuary for the spirit of Kerala. 
          </p>
          <p className="text-gray-500 text-lg leading-relaxed text-justify">
            Just as <span className="text-green-700 font-semibold italic underline decoration-green-200 underline-offset-4">Theyyam</span> transforms a human into a divine vessel, our platform distills centuries of rituals into a living, breathing story accessible to the world. We curate the essence of heritage to ensure the flame of our ancestors never flickers out.
          </p>
        </div>

        <div className="pt-6 flex flex-wrap gap-4">
          <button 
            onClick={() => navigate('/login')}
            className="group relative inline-flex items-center gap-3 bg-gray-900 text-white px-8 py-4 rounded-full overflow-hidden transition-all hover:bg-green-600"
          >
            <span className="relative z-10 font-bold uppercase tracking-wider text-sm">Explore Our Story</span>
            <FaArrowRight className="relative z-10 group-hover:translate-x-2 transition-transform" />
          </button>
          
          <div className="flex -space-x-3 items-center ml-4">
            <div className="w-10 h-10 rounded-full border-2 border-white bg-green-200 flex items-center justify-center text-xs font-bold text-green-800">ML</div>
            <div className="w-10 h-10 rounded-full border-2 border-white bg-yellow-200 flex items-center justify-center text-xs font-bold text-yellow-800">TR</div>
            <div className="w-10 h-10 rounded-full border-2 border-white bg-red-200 flex items-center justify-center text-xs font-bold text-red-800">KL</div>
            <p className="pl-6 text-sm text-gray-400 font-medium">Joined by 2k+ Explorers</p>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>
      

      <section className="py-20 px-5 md:px-20 ">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-orange-800 mb-4 flex justify-center items-center gap-2">
            <FaFire /> Trending Events
          </h2>
          <p className="text-lg md:text-xl text-orange-900">
            Most talked-about cultural events right now
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
         
           {
            events?
            events.map(item=>(
               <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 transition-all duration-300">
              <img src={item.imageurl} alt={item.title} className="w-full h-56 object-cover" />
              <div className="p-5">
                <h3 className="text-black text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-600 mb-4">{item.description.slice(0, 100)}</p>
                <button
                  onClick={() => navigate('/login')}
                  className="text-orange-700 font-semibold flex items-center gap-2"
                >
                  Explore Event <FaArrowRight />
                </button>
              </div>
            </div>
            )):"API ERROR"
           }
       
        </div>
      </section>
    
      <section ref={galleryRef} className='py-16 px-5 md:px-20 '>
        <div className='text-center mb-12'>
          <h2 className='text-3xl md:text-4xl font-bold  mb-4'>Our Cultural Gallery</h2>
          <p className='text-lg md:text-xl  max-w-3xl mx-auto'> Explore the vibrant festivals, dances, and rituals of Kerala.</p>
        </div>

        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6'>
          {cards.map((card) => (
            <div key={card.id} className="relative rounded-xl overflow-hidden shadow-lg transform hover:scale-105 transition-all duration-300 cursor-pointer">
              <img src={card.img} alt={card.title} className='w-full h-64 object-cover'/>
              <div className='absolute bottom-0 w-full bg-black/50 text-white text-center py-2'>
                <h3 className='text-lg font-semibold'>{card.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Carousel />


      <section ref={contactRef} className='flex flex-col md:flex-row  p-10 m-5 rounded-xl shadow-lg gap-8'>
        <img src="https://i.pinimg.com/736x/a5/67/88/a56788b086071792e61b397561b6f02a.jpg" alt="Contact" className='w-full md:w-60 h-64 object-cover rounded-xl shadow-md'/>
        <div className='flex flex-col justify-center'>
          <h1 className='text-3xl font-bold mb-3'>Get in Touch</h1>
          <p className='text-lg mb-2 font-semibold'>For questions, feedback, or partnerships, feel free to get in touch.</p>
          <p className='text-md mb-4'>We’re always happy to help.</p>
          <a onClick={()=>navigate('/login')} className='bg-green-600 hover:bg-green-700 transition-all px-6 py-3 rounded-lg text-white font-bold flex items-center gap-2 w-max mb-4'>Contact Us <FaArrowRight className='animate-pulse' /></a>
          <div className="flex gap-4 text-2xl">
            <FaInstagram style={{ color: "#E1306C" }} />
            <FaWhatsapp style={{ color: "#25D366" }} />
            <FaFacebook style={{ color: "#1877F2" }} />
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Home;
