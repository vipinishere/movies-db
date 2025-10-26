import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axiosInstance from '../utils/axios'
import noimage from "./../../public/no-image.jpg"


const TopBar = () => {

    const [query, setQuery] = useState("")
    const [searches, setSearches] = useState([])
    const getSearches = async () => {
        try {
            const { data } = await axiosInstance.get(`/search/multi?query=${query}`);
            setSearches(data.results)
        } catch (error) {
            console.log("error:", error);
        }
    }
    useEffect(() => {
        getSearches()
    }, [query])

    return (
        <div className='w-full h-[10vh] flex justify-center items-center relative'>
            <i className="ri-search-line text-2xl cursor-pointer text-white"></i>
            <input value={query} onChange={e => setQuery(e.target.value)} className='w-[50%] p-3 outline-none border-none mx-4 text-zinc-200 font-semibold bg-transparent' type="text" placeholder='Search Anything' />
            <i onClick={() => setQuery("")} className={`ri-close-line cursor-pointer text-2xl ${query ? "" : "invisible"} text-white`}></i>

            <div className='absolute w-[50%] max-h-[50vh] bg-zinc-200 top-[100%] overflow-auto rounded-b-lg'>
                {searches.map((s, i) =>
                    <Link key={i} className='hover:text-black hover:bg-zinc-300 duration-200 font-semibold text-zinc-600 w-full p-5 flex justify-start items-center border-b-2 border-zinc-100'>
                        <img className='w-[20vh] h-[20vh] object-cover mr-4 rounded shadow-lg' src={
                            s.poster_path || s.profile_path || s.backdrop_path ?
                                `https://image.tmdb.org/t/p/original/${s.poster_path || s.profile_path || s.backdrop_path}` : noimage} alt="" />

                        <span>{s.original_name || s.original_title || s.name || s.title}</span>
                    </Link>
                )}

            </div>

        </div>
    )
}

export default TopBar