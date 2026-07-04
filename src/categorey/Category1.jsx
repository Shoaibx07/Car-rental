import React from 'react'
import { FaCameraRetro } from "react-icons/fa";
import { LuFilePenLine } from "react-icons/lu";
import { HiOutlinePencilAlt } from "react-icons/hi";
import { TbLockOpen2 } from "react-icons/tb";
import Button from '../Shared/Button';
const Category1 = () => {
    return (
        <div className='mx-auto px-4 sm:px-15  py-15 dark:bg-black dark:text-white flex items-center duration-300 ' >
            <div className=" overflow-hidden container  ">
                {/* Text section */}
                <div className='flex items-center justify-center py-4 '>
                    <h1 className='text-4xl  leading-7 font-bold'>Why Choose Us</h1>
                </div>
                {/* categorey section */}
                <div className="py-4  ">
                    <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3   gap-2 py-7 '>
                        <div className='bg-[#111111] group text-white hover:bg-yellow-300 hover:text-black dark:bg-[#111111] px-5 py-4  rounded-lg hover:-translate-y-4 hover:shadow-xl  duration-300 ' >
                            <div className='flex flex-col items-center justify-center group py-13 mb-4'>
                                <FaCameraRetro className='text-5xl  mb-5 mt-4 text-yellow-300  group-hover:text-black duration-300' />
                                <h2 className='text-xl font-semibold mb-5'>Wide Range of Vehicles</h2>
                                <p className=' mb-7 '>Choose from a variety of vehicles to suit your needs and preferences.</p>
                                <Button className="bg-yellow-300 text-black group-hover:bg-black group-hover:text-yellow-300 mb-0 duration-300"
                                    text="Learn more"
                                    bgColor="bg-yellow-300"
                                    textColor="text-black"
                                />
                            </div>
                        </div>
                        <div className='bg-[#111111] group text-white hover:bg-yellow-300 hover:text-black dark:bg-[#111111] px-5 py-4  rounded-lg  hover:-translate-y-4 hover:shadow-xl duration-300 ' >
                            <div className='flex flex-col items-center justify-center group py-13  mb-4'>
                                <HiOutlinePencilAlt className='text-5xl  mb-5 mt-4 text-yellow-300  group-hover:text-black duration-300' />
                                <h2 className='text-xl font-semibold mb-5'>Fast and Safe</h2>
                                <p className=' mb-7 '>Choose from a variety of vehicles to suit your needs and preferences.</p>
                                <Button className="bg-yellow-300 text-black group-hover:bg-black group-hover:text-yellow-300   duration-300"
                                    text="Learn more"
                                    bgColor="bg-yellow-300"
                                    textColor="text-black"
                                />
                            </div>
                        </div>
                        <div className='bg-[#111111] group text-white hover:bg-yellow-300 hover:text-black dark:bg-[#111111] px-5 py-4  rounded-lg hover:-translate-y-4 hover:shadow-xl  duration-300 ' >
                            <div className='flex flex-col items-center justify-center group py-13  mb-4'>
                                <TbLockOpen2 className='text-5xl  mb-5 mt-4 text-yellow-300  group-hover:text-black duration-300' />
                                <h2 className='text-xl font-semibold mb-5'>Experience Drivers</h2>
                                <p className=' mb-7 '>Choose from a variety of vehicles to suit your needs and preferences.</p>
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

export default Category1
