import React from 'react'
import Button from '../Shared/Button'
import Image from "../assets/hero/hero2car.webp"
import image2 from "../assets/categorey/categorey2.webp"

const Banner2 = () => {
    return (
        <div className="px-5 sm:px-15 py-6 dark:bg-black dark:text-white ">
            <div className='mx-auto  px-4  rounded-xl bg-gray-600 duration-300 ' >
                <div className="grid grid-cols-1 sm:grid-cols-2  group  gap-4 py-4 ">
                    <div className=" overflow-hidden container    ">
                        <div className='flex  flex-col items-center space-y-3 justify-center py-4 '>
                            <h1 className='text-3xl lg:text-5xl md:text-4xl text-white mb-8  leading-7 font-bold'>Let's collaborate on your</h1>
                            <h1 className='text-3xl lg:text-5xl md:text-4xl text-white mb-8 leading-7 font-bold'>upcoming car rental </h1>
                            <p className='text-gray-300'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ipsum maxime sit odio!</p>
                        </div>
                    </div>
                    <div className="flex flex-col py-4 space-y-3 items-center justify-center">
                         <img src={image2} className="w-80 group-hover:scale-150 transition duration-500"></img>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default Banner2
