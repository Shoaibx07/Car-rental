import React from 'react'
import { CgProfile } from "react-icons/cg";

import Button from '../Shared/Button';
const Categorey3 = () => {
    return (
        <div className='mx-auto px-4 sm:px-15  py-15 dark:bg-black dark:text-white flex items-center duration-300 ' >
            <div className=" overflow-hidden container  ">
                {/* Text section */}
                <div className='flex flex-col items-center space-y-3 justify-center py-4 '>
                    
                    <h1 className='text-4xl  leading-7 font-bold'>What Our Clients Say About Us</h1>
               <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ipsum maxime sit odio!</p>
                </div>
                {/* categorey section */}
                <div className="py-4  ">
                    <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3   gap-2 py-6 '>
                        <div className='bg-[#f1f5f9] text-black group dark:text-white   hover:bg-yellow-300 hover:text-black dark:bg-[#111111]  py-4  rounded-lg   duration-300 hover:shadow-xl hover:-translate-y-4 ' >
                            <div className='flex flex-col items-center justify-center group py-7 px-10  mb-4'>
                              <CgProfile className='text-7xl text-brand-yellow group-hover:text-black leading-6 mb-4' />
                                <h2 className='text-xl font-semibold mb-3'>Wide Range of Vehicles</h2>
                                <p className='text-yellow-400 text-2xl mb-4'>⭐⭐⭐⭐⭐</p>
                                <p className=' mb-5 text-md'>Choose from a variety of vehicles to suit your needs and preferences.</p>
                                <Button className="bg-yellow-300 text-black group-hover:bg-black group-hover:text-yellow-300   duration-300"
                                    text="Learn more"
                                    bgColor="bg-yellow-300"
                                    textColor="text-black"
                                />
                            </div>
                        </div>
                             <div className='bg-[#f1f5f9] text-black group dark:text-white  hover:bg-yellow-300 hover:text-black dark:bg-[#111111]  py-4  rounded-lg hover:-translate-y-4 hover:shadow-xl duration-300 ' >
                            <div className='flex flex-col items-center justify-center group py-7 px-10  mb-4'>
                              <CgProfile className='text-7xl text-brand-yellow group-hover:text-black leading-6 mb-4' />
                                <h2 className='text-xl font-semibold mb-3'>Wide Range of Vehicles</h2>
                                <p className='text-yellow-400 text-2xl mb-4'>⭐⭐⭐⭐⭐</p>
                                <p className=' mb-5 text-md'>Choose from a variety of vehicles to suit your needs and preferences.</p>
                                <Button className="bg-yellow-300 text-black group-hover:bg-black group-hover:text-yellow-300   duration-300"
                                    text="Learn more"
                                    bgColor="bg-yellow-300"
                                    textColor="text-black"
                                />
                            </div>
                        </div>
                             <div className='bg-[#f1f5f9] text-black group  dark:text-white hover:bg-yellow-300 hover:text-black dark:bg-[#111111]  py-4  rounded-lg  hover:-translate-y-4 hover:shadow-xl duration-300 ' >
                            <div className='flex flex-col items-center justify-center group py-7 px-10  mb-4'>
                              <CgProfile className='text-7xl text-brand-yellow group-hover:text-black leading-6 mb-4' />
                                <h2 className='text-xl font-semibold mb-3'>Wide Range of Vehicles</h2>
                                <p className='text-yellow-400 text-2xl mb-4'>⭐⭐⭐⭐⭐</p>
                                <p className=' mb-5 text-md'>Choose from a variety of vehicles to suit your needs and preferences.</p>
                                <Button className="bg-yellow-300 text-black group-hover:bg-black group-hover:text-yellow-300   duration-300"
                                    text="Learn more"
                                    bgColor="bg-yellow-300"
                                    textColor="text-black"
                                />
                            </div>
                        </div>
                   
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Categorey3
