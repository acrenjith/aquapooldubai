"use client";
import React,{useEffect, useState} from 'react'
import Image from 'next/image'
import { PiPhoneCallLight } from "react-icons/pi";
// import { FaUserCircle } from "react-icons/fa";
//PiSwimmingPoolDuotone
import Link from 'next/link';
import { HiBars3BottomRight } from 'react-icons/hi2';
import { navLinks } from '@/app/constant/constant';

type Props ={
  openNav:()=> void
}
const Nav = ({openNav}: Props) => {
  const [navBg,setNavBg] = useState(false);
  useEffect(()=>{
const handler = () =>{
  if(window.scrollY >= 90) {
    setNavBg(true)
  }else if(window.scrollY < 90){
    setNavBg(false)
  }
};

// Throttle scroll events for better performance
let ticking = false;
const throttledHandler = () => {
  if (!ticking) {
    requestAnimationFrame(() => {
      handler();
      ticking = false;
    });
    ticking = true;
  }
};

window.addEventListener("scroll", throttledHandler, { passive: true });
return ()=>{
  window.removeEventListener("scroll", throttledHandler)
}
  },[])
  return (
    <div className={`fixed top-0 z-[100] w-full transition-all duration-200`}>
    {/* Top Header */}
    {/* <div className="bg-sky-900 text-white text-md py-2 px-6 sm:px-12 flex justify-end items-center">
      <p>Call Us Now: +971 123 4567</p>
     
    </div> */}
<div className="bg-[#11284B] text-white text-sm py-3 px-6 sm:px-12 flex justify-end items-center">
  <p className="flex items-center gap-2 text-md">
    Call Us Now:
    <PiPhoneCallLight className="w-5 h-5 text-white" />
    +971 501487330
  </p>
</div>
      {/* <div className={`fixed ${navBg ? "bg-white" : " " } top-0 z-[100] w-full h-[10vh] bg-white shadow-md transition-all duration-200`}> */}
      <div className={`h-[10vh] ${navBg ? "bg-white shadow-md" : "bg-white"} flex items-center justify-between px-6 sm:px-12`}>
      {/* <div className="flex items-center  h-full px-6 sm:px-12"> */}

{/* Logo & Brand */}

<div className="flex items-center space-x-3">
  {/* Logo */}
  <div className="flex items-center px-2 py-0 bg-inherit overflow-hidden">
  <Link href="/">
  <Image
    src="/images/aqualogo2.jpg"
    alt="Aqua Magic Pool logo"
    width={500}
    height={283}
    priority
    className="block max-h-[9.9vh] md:max-h-[9.9vh] lg:max-h-[9.9vh] w-auto object-contain"
  />
</Link>
  </div>

  {/* Brand Name */}
  {/* <h1 className="text-cyan-200 text-2xl md:text-3xl font-bold font-montserrat"> */}
  {/* <h1 className="text-navyBlue text-lg sm:text-xl md:text-2xl lg:text-3xl font-montserrat tracking-wide whitespace-nowrap">
  
    Aqua Magic Pool
  </h1> */}

</div>




{/* <div className="hidden lg:flex items-center space-x-14 text-skyBlue ml-8"> */}
<div className="hidden lg:flex items-center space-x-14 text-[#11284B] ml-auto">
  {navLinks.map((navlink) => 
   navlink.label === "Contact Us" ? (
    <Link
      key={navlink.id}
      href={navlink.url}
      className="bg-[#38bdf8] text-white font-semibold px-4 py-2 rounded-full hover:bg-[#0ea5e9] transition duration-200"
    >
      {navlink.label}
    </Link>
  ) :(
    <Link
      key={navlink.id}
      href={navlink.url}
      className="font-medium sm:text-lg hover:text-cyan-400"
    >
      {navlink.label}
    </Link>
  ))}
</div>




{/* Login */}
<div className='flex items-center space-x-4'>
  {/* <div className='flex items-center cursor-pointer  text-white space-x-2 hover:text-red-400 transition-all duration-200'>


  </div> */}

  {/* <HiBars3BottomRight onClick={openNav} className='sm:w-8 sm:h-8 w-6 h-6 cursor-pointer text-black lg:hidden' /> */}
  <HiBars3BottomRight
  onClick={openNav}
  // className="sm:w-8 sm:h-8 w-6 h-6 p-2 bg-[#38bdf8] text-black rounded-md cursor-pointer lg:hidden hover:bg-[#0ea5e9] transition"
  className="w-10 h-10 p-2.5 bg-[#38bdf8] text-white rounded-md cursor-pointer lg:hidden hover:bg-[#0ea5e9] transition duration-200"

/>
</div>



    </div>
   
  </div>

  // </div>
  )
}

export default Nav;

