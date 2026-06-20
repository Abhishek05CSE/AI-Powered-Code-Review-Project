import React from 'react'
import { IoMdSettings } from "react-icons/io";
const Navbar = () => {
  return (
    <div className='navbar '>
        <div className="logo">
            <h3 className='text-[18px] font-[700] text-[var(--blue)]'>Review My Code</h3>
        </div>
        <div className="links">
            <a href="#">History</a>
            <a href="#">Documentation</a>
            <a href="#">Account</a>
        </div>
        <div className="right">
            <button className="trans">Copy Report</button>
            <button className="blue-btn">Download Code</button>
            <i className='icon'><IoMdSettings /></i>
        </div>
    </div>
  )
}

export default Navbar
