import React, { useEffect, useState } from 'react'
import bright from "../assets/darkmode/bright.webp"
import dark from "../assets/darkmode/dark.webp"
const Darkmode = () => {
const [theme,settheme]=useState(localStorage.getItem("theme")?localStorage.getItem("theme"):"bright");
const elemnt=document.documentElement;
useEffect(()=>{
    localStorage.setItem("theme",theme);
     if(theme=== "dark"){
        elemnt.classList.add("dark");
     }else{
        elemnt.classList.remove("dark");
        
     }
},[theme])



  return (
    <div className='relative'>
      <img 
      onClick={()=>{settheme(theme==="dark"?"bright":"dark")}}
      src={bright} alt="asd"
      className={'w-25 cursor-pointer absolute duration-300 top-1 transition-all '+(theme=== 'dark'?'opacity-0':'opacity-100')}
      />
      <img
      onClick={()=>{settheme(theme==="dark"?"bright":"dark")}}
      src={dark} alt="asd"
      className={'w-25 cursor-pointer  '+(theme=== 'dark'?'opacity-100':'opacity-0')}
       />

    </div>
  )
}

export default Darkmode
