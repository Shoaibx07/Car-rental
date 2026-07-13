import React from 'react'
import image from '../assets/hero/hero.car.webp'
import imagedark from '../assets/hero/darkcar.webp'

import Button from '../Shared/Button'
const herodata = [
    {
        id: 1,
        subtitle: "Drive Your Dream Car Today",
        title: " Car Rental",
        description: "We offer a wide range of vehicles for rent, from compact cars to luxury SUVs. Our goal is to provide you with a seamless and enjoyable rental experience.",
        Image: image,
        DarkImage: imagedark,
    },
]
const Hero = () => {
    return (
        <div className='mx-auto px-4 sm:px-15  py-10 dark:bg-black dark:text-white flex items-center duration-300' >
            <div className=" overflow-hidden container  ">
                <div className='flex items-center'>
                    {
                        herodata.map((item) => (
                            <div key={item.id} className=' items-center grid px-5 grid-cols-1 sm:grid-cols-2 gap-4 relative z-10  sm:order-1'>
                                <div className='flex flex-col items-start justify-center gap-2'>
                                    <h2 className='md:text-2xl text-1xl md:leading-8 font-normal  text-brand-yellow font-serif mb-4'>{item.subtitle}</h2>
                                    <h1 className='font-serif md:text-7xl md:leading-[72px] text-4xl dark:text-white font-semibold text-black mb-4'>{item.title}</h1>
                                    <p className='text-base font-normal md:leading-6  mb-4'>{item.description}</p>
                                    <Button
                                        text="Book Now"
                                        bgColor="bg-brand-yellow"
                                        textColor="text-black"
                                    />
                                    </div>
                                    <div className='flex items-center   ' >
                                        <img src={item.Image} alt={item.title} className='drop-shadow-[-8px _4px _6px_rgba(0,0,0,.4)] dark:hidden scale-100 sm:scale-125  object-contain w-full ' />
                                        
                                        <img src={item.DarkImage} alt={item.title} className='drop-shadow-[-8px _4px _6px_rgba(0,0,0,.4)] sm:scale-x-120 sm:scale-y-120 object-contain w-full scale-100   dark:border-rounded-full hidden dark:block dark:pb-20 mt-10 ' />
                                        <div />
                                        
                                </div>
                            </div>

                        ))}

                </div>
            </div>
        </div>
    )
}   

export default Hero
