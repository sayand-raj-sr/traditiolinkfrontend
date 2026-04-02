import React, { useEffect, useState } from 'react'
import { GoDot } from "react-icons/go";
import Footer from '../../components/Footer';
import UserHeader from '../components/UserHeader';
import AddReviewModal from '../components/AddReviewModal';

function About() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  useEffect(() => {
    setIsModalOpen(true);
  }, []);

  const handleReviewSubmit = (data) => {
    console.log("Review submitted:", data);
  };

  return (
    <>
      <UserHeader />
      <div>
        <AddReviewModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleReviewSubmit}
        />
      </div>

      <section
        className="relative flex items-center justify-center h-[500px] bg-fixed bg-top bg-cover"
        style={{ backgroundImage: 'url("https://wallpapercave.com/wp/wp6903753.jpg")' }}>

        <div className="absolute inset-0 bg-black/40"></div>

        <div className="relative z-10 text-center px-4">
          <h1 className="text-white font-extrabold text-5xl md:text-7xl tracking-tight drop-shadow-2xl">
            Our Heritage
          </h1>
          <div className="w-24 h-1 bg-green-500 mx-auto mt-4 rounded-full"></div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-4 pt-10">
            <img
              src="https://i.pinimg.com/736x/65/5c/dd/655cddd04b465d184653ebfe2b728e11.jpg"
              alt="Kerala Tradition"
              className="rounded-2xl w-full h-64 object-cover shadow-2xl transform hover:-rotate-2 transition-all"
            />
          </div>
          <div className="space-y-4">
            <img
              src="https://media2.giphy.com/media/V4PU596v8KTp2PBnYz/giphy.webp"
              alt="Kerala Art"
              className="rounded-2xl w-full h-80 object-cover shadow-2xl transform hover:rotate-2 transition-all"
            />
          </div>
        </div>

        <div className="space-y-6">
          <span className="text-green-600 font-bold uppercase tracking-widest text-sm">Discover TraditioLink</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Experience the Legacy of Kerala’s <span className="text-green-700">Rituals</span>
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            TraditioLink is a cultural gateway crafted to celebrate and preserve the timeless traditions of Kerala.
            Just as Theyyam transforms into a divine experience, our platform transforms culture into a living,
            breathing story.
          </p>
          <p className="text-gray-600 text-lg leading-relaxed">
            Rooted in the spirit of Kerala’s ancient customs and Dravidian culture, we showcase the history
            behind <strong>Theyyam, Pooram, and Kathakali</strong>. Our mission is to keep these ancestral
            stories alive for the digital age.
          </p>
        </div>
      </section>

      <section className="bg-green-800 m-4 md:m-10 rounded-lg p-5 md:p-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-white">


          <div>
            <h1 className="pb-3 text-2xl font-semibold">Who We Are</h1>
            <p className="text-lg text-justify pt-4">
              TradiTioLink is a cultural discovery platform dedicated to showcasing
              India’s traditional art forms, festivals, rituals, and heritage stories.
              We bring together knowledge from different regions to create a space
              where culture is preserved, celebrated, and easily accessible.
            </p>

            <h1 className="pt-6 pb-3 text-2xl font-semibold">What We Do</h1>
            <p className="text-lg text-justify pt-4">
              We collect, curate, and present authentic information about India’s
              traditional events and cultural practices. From the history of iconic
              art forms like Theyyam and Kathakali to the stories behind temple
              festivals, folk arts, and regional customs—our goal is to help people
              understand the roots and significance of every tradition.
            </p>
            <h1 className="pt-6 pb-3 text-2xl font-semibold">How We Help</h1>
            <p className="text-lg text-justify mt-4" >
              <p className='flex'><GoDot className='pt-2 text-2xl' /> Travelers & cultural explorers find accurate event timings and locations.</p><br />
              <p className='flex'><GoDot className='pt-2 text-2xl' /> Students, researchers, & learners get verified historical and cultural information.</p><br />
              <p className='flex'><GoDot className='pt-2 text-2xl' /> Locals & devotees can check temple seasons and ritual schedules in advance.</p><br />
              <p className='flex'><GoDot className='pt-2 text-2xl' /> Artists & communities get visibility and a platform to showcase their heritage.</p><br />
              <p className='flex'><GoDot className='pt-2 text-2xl' /> Younger audiences reconnect with traditions in a modern, simple format.</p><br />
            </p>

          </div>

          <div className="overflow-hidden rounded-lg">
            <img src="https://i.etsystatic.com/20632810/r/il/cf4da5/3272949488/il_1080xN.3272949488_3rp2.jpg" alt=""
              className="w-200 h-200 object-cover" />
          </div>

        </div>
      </section>
      <section className='flex flex-col md:flex-row  rounded-xl shadow-8xl border m-5  overflow-hidden  ml-10'>

        <div className='md:w-1/2 w-full'>
          <img src="https://i.pinimg.com/1200x/20/0a/d3/200ad3f25cb3e33ca9bd2e513ffed81f.jpg" alt="" className='w-full h-64 md:h-full object-cover' />
        </div>
        <div className='md:w-1/2 w-full p-6 flex flex-col justify-center'>
          <h1 className='text-3xl font-bold pl-5 ml-6 text-green-800'>Why Choose Us</h1>
          <ul className="text-lg text-justify mt-4 ml-6" >
            <li className='flex'><GoDot className='pt-2 text-2xl' /> Authentic event information collected from trusted sources</li><br />
            <li className='flex'><GoDot className='pt-2 text-2xl' />Clear date–time–location mapping for every cultural event</li><br />
            <li className='flex'><GoDot className='pt-2 text-2xl' /> User-friendly design to explore traditions easily</li><br />
            <li className='flex'><GoDot className='pt-2 text-2xl' /> Community-focused platform to support artists and temple groups</li><br />
            <li className='flex'><GoDot className='pt-2 text-2xl' /> Growing cultural library with stories, photos, and updated event schedules</li><br />
          </ul>


        </div>

      </section>
      <Footer />
    </>
  )
}

export default About
