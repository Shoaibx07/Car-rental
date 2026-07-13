import React from 'react'
import Darkmode from '../darkmode/Darkmode'


const Menulinks = [
    {
        id: 1,
        name: "Home",
        link: "/#"

    },
    {
        id: 1,
        name: "Cars",
        link: "/cars"

    }, {
        id: 1,
        name: "About",
        link: "/about"

    }, {
        id: 1,
        name: "Booking",
        link: "/booking"

    },
]
const Navbar = () => {
    return (
        <div className=' shadow-lg dark:bg-black dark:text-white relative duration-300 transition-all'>
            <div className='px-3 sm:px-18  '>
                <div className='flex items-center justify-between  '>
                    {/* company name */}
                    <div className=''>
                        <a href="#">
                            <h1 className='md:text-3xl text-2xl font-serif font-bold  '>Car Rental</h1>
                        </a>
                    </div>
                        <div className='flex items-center   gap-8 text-xl '>
                        {
                            Menulinks.map((data, index) => (
                                <a className='hover:text-brand-yellow hover:border-b-2 py-2  transition-all duration-500 text-lg font-medium hidden md:block'  key={index}>
                                    {data.name}
                                </a>
                            ))
                        }
                       

                        <div>
                              <Darkmode/>
                        </div>
                       
                    </div>
                

                </div>
            </div>
        </div>
    )
}

export default Navbar
