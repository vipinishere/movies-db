import React from 'react'
import { Link } from 'react-router-dom'

const SideNav = () => {

    return (
        <div className='w-[20%] h-full border-r-2 border-zinc-400 p-5'>
            <h1 className='text-white text-2xl font-bold'>
                <i className="ri-movie-fill text-[#6556cd] mr-3"></i>
                <span>Movies-DB</span>
            </h1>
            <nav className='flex flex-col gap-3 text-zinc-400'>
                <h1 className='text-white text-lg font-semibold mt-5 mb-2'>
                    New Feeds
                </h1>
                <Link className='hover:bg-[#6556cd] hover:text-white duration-300 p-4 rounded-lg' >
                    <i className="ri-fire-fill mr-2"></i>
                    Trending
                </Link>
                <Link className='hover:bg-[#6556cd] hover:text-white duration-300 p-4 rounded-lg'>
                    <i className="ri-sparkling-2-fill mr-2"></i>
                    Popular
                </Link>
                <Link className='hover:bg-[#6556cd] hover:text-white duration-300 p-4 rounded-lg'>
                    <i className="ri-movie-2-fill mr-2"></i>
                    Movies</Link>
                <Link className='hover:bg-[#6556cd] hover:text-white duration-300 p-4 rounded-lg'>
                    <i className="ri-tv-fill mr-2"></i>
                    TV Shows</Link>
                <Link className='hover:bg-[#6556cd] hover:text-white duration-300 p-4 rounded-lg'>
                    <i className="ri-team-fill mr-2"></i>
                    People</Link>
            </nav>
            <hr className='border-none h-[1px] bg-zinc-400 mt-1' />
            <nav className='flex flex-col gap-3 text-zinc-400'>
                <h1 className='text-white text-lg font-semibold mt-5 mb-2'>
                    Website Information
                </h1>
                <Link className='hover:bg-[#6556cd] hover:text-white duration-300 p-4 rounded-lg' >
                    <i className="ri-information-fill mr-2"></i>
                    About Us
                </Link>
                <Link className='hover:bg-[#6556cd] hover:text-white duration-300 p-4 rounded-lg'>
                    <i className="ri-phone-fill mr-2"></i>
                    Contact Us
                </Link>
            </nav>

        </div>
    )
}

export default SideNav