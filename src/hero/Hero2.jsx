import React from 'react'
import image from '../assets/hero/hero.car.webp'
import imagedark from '../assets/hero/darkcar.webp'
import imagedark2 from '../assets/hero/hero2car.webp'


import Button from '../Shared/Button'
const herodata = [
    {
        id: 1,
        subtitle: "Drive Your Dream Car Today",
        title: " About us",
        description: "We offer a wide range of vehicles for rent, from compact cars to luxury SUVs. Our goal is to provide you with a seamless and enjoyable rental experience.",
        DarkImage: imagedark2,
    },
]
const Hero2 = () => {
    return (
        <div className='mx-auto px-4 sm:px-15  py-10 dark:bg-[#111111] bg-[#f1f5f9] dark:text-white flex items-center duration-300' >
            <div className=" overflow-hidden container  ">
                <div className='flex items-center group'>
                    {
                        herodata.map((item) => (
                            <div key={item.id} className=' items-center grid px-5 grid-cols-1 sm:grid-cols-2 gap-4 relative z-10 order-2 sm:order-1'>
                                    <div>
                                        <img 
                                        className='sm:scale-70 group-hover:scale-80'
                                        src={item.DarkImage} alt={item.title} />
                                        </div>    
                                <div className='flex flex-col items-start justify-center gap-2'>
                                  
                                    <h1 className='font-serif text-4xl leading-[52px] dark:text-white font-semibold text-black mb-4'>{item.title}</h1>
                                    <p className='text-base font-normal  leading-6  mb-4'>{item.description}</p>
                                    <p className='text-base font-normal  leading-6  mb-4'>{item.description}</p>

                                 <button className='dark:bg-[#111111] bg-[#f1f5f9] hover:text-black border-yellow-300 border-2 text-brand-yellow px-8 py-2 rounded-md hover:bg-yellow-500 transition-colors duration-300'>Book Now</button>
                                </div>
                                </div>
                        ))}

                </div>
            </div>
        </div>
    )
}

export default Hero2
