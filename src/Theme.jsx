import React, { useEffect } from 'react'
import { useState } from 'react'
import { IoSunnyOutline } from "react-icons/io5";
import { LuMoon } from "react-icons/lu";


const Theme = ({theme,setTheme}) => {

    const themeHandler = ()=>{
        setTheme((theme)=>theme === "light" ? "dark" : "light")
    }

  return (
    <div>
        <div>
            <button onClick={themeHandler} className='w-full flex justify-end' >
                 {
                    theme === "dark" ? <IoSunnyOutline  style={{color:"yellow"}} size={25}/> : <LuMoon size={25}/>
                 }
            </button>
        </div>
    </div>
  )
}

export default Theme