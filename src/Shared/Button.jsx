import React from 'react'


const Button = ({ text, bgColor, textColor,className, handler = () => {} }) => {
  return (
    <button
      onClick={handler}
      className={`${bgColor} ${textColor} ${className} z-10 cursor-pointer hover:scale-105 duration-300 py-2 px-6 rounded-lg relative`}
    >
      {text}
    </button>
  )
}

export default Button
