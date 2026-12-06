import React from 'react'
import { NavLink } from "react-router-dom";

function Footer() {
  return (
    <div className='w-full h-40 bg-gray-600 flex p-10 pl-8 pt-20  '>
      <div className='text-3xl gap-5 '>
        <NavLink to='/privacy_info'>
          Privacy info

        </NavLink>
        <NavLink to='/return_info'>
         Return info

        </NavLink>
        <NavLink to='/more_tools'>
          More tools

        </NavLink>
        <p>
        © {new Date().getFullYear()} NotesHub. All rights reserved

        </p>

      </div>
      



      
    </div>
  )
}

export default Footer