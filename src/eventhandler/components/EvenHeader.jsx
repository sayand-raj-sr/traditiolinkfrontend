import React from 'react'
import {
  Avatar,
  Dropdown,
  DropdownDivider,
  DropdownHeader,
  DropdownItem,
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarLink,
  NavbarToggle,
} from "flowbite-react";
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useEffect } from 'react';
import { serverURL } from '../../../services/serverURL';
import { geteventhandlerAPI } from '../../../services/allAPIs';
import Darkmode from '../../pages/Darkmode';
function EvenHeader() {
   const[token,settoken]=useState('')
   const[handler,sethandler]=useState({})
   useEffect(()=>{
    const eventtoken=sessionStorage.getItem('token')
    if(eventtoken){
      settoken(eventtoken)
    }
   },[])
  const getuser=async()=>{
      try{
          const reqHeader = {
          Authorization: `Bearer ${token}`
        }
        const response=await geteventhandlerAPI(reqHeader)
        console.log(response);
        sethandler(response.data.response)
       
      }
      catch(err){
        console.log(err);
        
      }
    }
    useEffect(()=>{
      if(token){
        getuser()
      }
    },[token])
  return (
    <div>
       <Navbar fluid rounded className="!bg-black/50 text-white shadow-2xl fixed top-0 left-0 w-full z-50 ">
            <NavbarBrand href="/">
              <img  src="https://img.freepik.com/premium-vector/kerala-theyyam-vector-illustration_707235-7.jpg" className="mr-3 h-6 sm:h-9" alt="TradiTioLink Logo"/>
              <span className="self-center whitespace-nowrap text-xl font-semibold text-white">
                TradiTioLink
              </span>
            </NavbarBrand>
            <Darkmode/>
            <div className="flex md:order-2 items-center gap-3">
              <span className="hidden md:inline text-white font-medium">
                Welcome, {handler.username}
              </span>
              <Dropdown
                arrowIcon={false}
                inline
                label={
                  <Link to={'/event/profile'}><Avatar
              alt="User settings" img={`${serverURL}/uploads/${handler.profile}`||"https://flowbite.com/docs/images/people/profile-picture-5.jpg"}rounded/></Link>
                }
              >
                <DropdownHeader>
                  <span className="block text-sm">{handler.username}</span>
                  <span className="block truncate text-sm font-medium">
                    {handler.email}
                  </span>
                </DropdownHeader>
                <DropdownItem>Profile</DropdownItem>
                <DropdownItem>Settings</DropdownItem>
                <DropdownDivider />
                <DropdownItem>Sign out</DropdownItem>
              </Dropdown>
              <NavbarToggle />
            </div>
      
            <NavbarCollapse>
              <NavbarLink href="/event/" active>
                Home
              </NavbarLink>
              <NavbarLink href="/event/booking">Booking</NavbarLink>
              <NavbarLink href="/event/viewpayment">Payment</NavbarLink>
              <NavbarLink href="/event/dashboard">Dashboard</NavbarLink>
              <NavbarLink href="/event/viewhistory">History</NavbarLink>
              <NavbarLink href="/event/viewreviews">Reviews</NavbarLink>
            </NavbarCollapse>
          </Navbar>
    </div>
  )
}

export default EvenHeader
