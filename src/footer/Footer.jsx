import React from 'react'
import { FaFacebook, FaInstagram, FaLinkedin, FaLocationArrow, FaMobileAlt } from 'react-icons/fa'
const footerdata=[
    {
        id:1,
        link:"Home",
    },
     {
        id:2,
        link:"About",
    },
     {
        id:3,
        link:"Contact",
    },
     {
        id:4,
        link:"Blog",
    },

]
const Footer = () => {
    return (
        <div className='bg-[#f3f4f6] dark:bg-[#111111] text-black dark:text-white py-10 px-4 sm:px-15   '>
            <div className="container mx-auto flex flex-col sm:flex-row justify-between items-center">
                <div className="grid md:grid-cols-3 gap-4">
                    {/* first section */}
                    <div className="mb-4 flex flex-col items-start justify-center">
                        <h3 className="text-lg sm:text-4xl font-semibold mb-2">About Us</h3>
                        <p className="text-sm sm:text-1xl ">We are a leading car rental service providing a wide range of vehicles for your needs.</p>

                        <div className="flex  text-black dark:text-white space-x-4 mt-4  hover:text-yellow-300 transition-colors duration-300">
                            <FaLocationArrow className='mt-2' />
                            <p className='text-xl'>Developed by Shoaib Ghafoor</p>
                        </div>

                        <div className="flex text-black dark:text-white space-x-4 mt-4  hover:text-yellow-300 transition-colors duration-300">
                            <FaMobileAlt className='mt-1' />
                            <p>0345-7520477</p>
                        </div>
                        <div className="flextext-black dark:text-white flex-col space-x-4 mt-4   transition-colors duration-300">
                            <div className="flex items-center space-x-4">
                                <FaFacebook className='text-3xl hover:text-yellow-300' />
                                <FaLinkedin className='text-3xl hover:text-yellow-300' />
                                <FaInstagram className='text-3xl hover:text-yellow-300' />
                            </div>
                        </div>
                    </div>
                    {/* second section */}
<div className='      mb-4 flex  items-start  justify-between'>
    <div >
<h3 className=" text-lg sm:text-2xl font-semibold mb-2">Important Links</h3>
{footerdata.map((item)=>{
    return(
        <div key={item.id} className="flex  text-black dark:text-white space-x-4 mt-4  hover:text-yellow-300 transition-colors duration-300">
        <FaLocationArrow className='mt-2' />
        <p >{item.link}</p>
    </div>
    );
})
}
</div>
<div className='' >
    <h3 className=" text-lg sm:text-2xl font-semibold mb-2">Important Links</h3>
  {footerdata.map((item)=>{
    return(
        <div key={item.id} className="flex  text-black dark:text-white space-x-4 mt-4  hover:text-yellow-300 transition-colors duration-300">
        <FaLocationArrow className='mt-2' />
        <p >{item.link}</p>
    </div>
    );
})
}  
</div>

</div>
{/* third section */}
<div className=" mb-6 flex items-start  sm:block">
    <div className='hidden sm:block ml-10'>
    <h3 className=" text-lg sm:text-2xl font-semibold mb-2">Important Links</h3>
{footerdata.map((item)=>{
    return(
        <div key={item.id} className="flex  text-black dark:text-white space-x-4 mt-4  hover:text-yellow-300 transition-colors duration-300">
        <FaLocationArrow className='mt-2' />
        <p >{item.link}</p>
    </div>
    );
})
}
</div>
</div>

                </div>
            </div>
        </div>
    )
}

export default Footer
