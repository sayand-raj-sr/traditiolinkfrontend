import React from 'react'
import { FaWhatsapp } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { IoCall } from "react-icons/io5";
import { IoMdMailUnread } from "react-icons/io";

import Footer from '../../components/Footer';
import UserHeader from '../components/UserHeader';

function Contact() {
    return (
        <>
        <UserHeader/>
            <section style={{
                backgroundImage: 'url("https://wallpaperaccess.com/full/1301224.jpg")',
                backgroundSize: 'cover',
                backgroundPosition: 'top',
                backgroundAttachment: 'fixed',
                width: '100%',
                height: "500px"
            }}>
                <div className='flex items-center justify-center'>
                    <h1 className='text-white font-bold text-6xl py-60 opacity-90'>Contact</h1>
                </div>
            </section>
            <div className='flex grid-cols-3 gap-8'>
                <div className='p-15'>
                    <h2 className='text-xl font-bold'>We’re here to help — anytime.”</h2>
                    <p className='p-2 '>Want to share a tradition, story, or feedback....? <br /> Contact us and stay connected with TradiTioLink.</p>
                    <div className='flex grid-cols-3 p-2 gap-5 '>
                        <FaInstagram className='text-2xl text-purple-800' />
                        <FaWhatsapp className='text-2xl text-green-500' />
                        <FaFacebook className='text-2xl text-blue-500' />

                    </div>
                </div>
                <div className='rounded-2xl shadow-2xl w-100 h-50 border border-gray-200 p-5 mt-5'>
                    <h1 className='text-lg font-bold pl-15 pt-6'>Contact</h1>
                    <div className='flex grid-cols-2 p-4'>
                        <div className='rounded-3xl bg-green-600 '>
                            <IoCall className='text-5xl p-3 animate-pulse' />
                        </div>
                        <div>
                            <h1 className='text-2xl font-bold animate-pulse pl-3'>+91 6785389346</h1>
                        </div>

                    </div>
                </div>
                <div className='rounded-2xl shadow-2xl w-100 h-50 border border-gray-200 p-5 mt-5'>
                    <h1 className='text-lg font-bold pl-15 pt-6'>Email</h1>
                    <div className='flex grid-cols-2 p-4'>
                        <div className='rounded-3xl bg-green-600 '>
                            <IoMdMailUnread className='text-5xl p-3 animate-pulse' />
                        </div>
                        <div>
                            <h1 className='text-2xl font-bold animate-pulse pl-3'>traditiolink@gmail.com</h1>
                        </div>

                    </div>
                </div>
            </div>

            <div className='flex grid-cols-2 gap-12 p-10  '>
                <div className='mt-6 ml-10 rounded-3xl p-5 bg-[url("https://i.redd.it/mk9j2fc02dm81.jpg")] bg-cover bg-center' >
                    <h1 className='text-2xl fond bold p-3 text-white pt-8 font-bold'>Get in touch with us</h1>
                    <div className='flex grid-cols-2 gap-7 pt-6'>
                        <input type="text" placeholder='First Name' className='bg-transparent border border-white  text-white text-lg font-bold h-12 rounded-sm pl-3 placeholder-white focus:outline-none' />
                        <input type="text" placeholder='Last Name' className='bg-transparent border border-white  text-white text-lg font-bold h-12 rounded-sm pl-3 placeholder-white focus:outline-none' />
                    </div>
                    <div className='flex grid-cols-2 gap-7 pt-5'>
                        <input type="email" placeholder='Email' className='bg-transparent border border-white  text-white text-lg font-bold h-12 rounded-sm pl-3 required placeholder-white focus:outline-none' />
                        <input type="text" placeholder='Phone Number' className='bg-transparent border border-white  text-white text-lg font-bold h-12 rounded-sm pl-3 placeholder-white focus:outline-none' />
                    </div>
                    <div className='pt-4'>
                        <textarea name="" id="" placeholder='Message' cols={52} rows={10} className='bg-transparent border border-white font-bold text-white text-lg mt-5 rounded-lg placeholder-white focus:outline-none'></textarea>
                    </div>
                    <button className='bg-green-600 w-130 h-10 rounded mt-6'>Send Message</button>
                </div>

                <div className='p-5 '>
                    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31236.39582305075!2d75.34957854491479!3d11.8667766047777!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba422b9b2aca753%3A0x380605a11ce24f6c!2sKannur%2C%20Kerala!5e0!3m2!1sen!2sin!4v1765026802076!5m2!1sen!2sin" width={"600px"} height={"710px"} style={{ border: "0", allowfullscreen: "", loading: "lazy", referrerpolicy: "no-referrer-when-downgrade" }} className='rounded-xl mt-2'></iframe>
                </div>

            </div>
            <Footer/>
        </>
    )
}

export default Contact
