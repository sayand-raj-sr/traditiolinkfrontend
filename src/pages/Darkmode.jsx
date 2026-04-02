import React, { useEffect, useState } from 'react'
import { IoMoonOutline } from "react-icons/io5";
import { GoSun } from "react-icons/go";

function Darkmode() {
    const[Darkmode,setDarkmode]=useState(()=>{
        const saved=sessionStorage.getItem('darkmode')
        return saved==="true"
    })

    const handledarkmode=()=>{
        setDarkmode(!Darkmode)
        sessionStorage.setItem('darkmode',!Darkmode)
    }

    useEffect(()=>{
        if(Darkmode){
            document.body.classList.add('dark')
        }
        else{
            document.body.classList.remove('dark')
        }
    },[Darkmode])
  return (
    <>
    <div className='switch' onClick={handledarkmode}>
       {Darkmode?<i><IoMoonOutline  /></i>:<i><GoSun /></i>}
    </div>
    </>
  )
}

export default Darkmode
