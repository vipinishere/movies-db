import React from 'react'

const Hearder = ({ data }) => {
    console.log(data)
    return (
        <div style={
            {
                background: `linear-gradient(rgba(0,0,0,0.2),rgba(0,0,0,0.5),rgba(0,0,0,0.7)), url(https://image.tmdb.org/t/p/original/${data.backdrop_path || data.poster_path})`,
                backgroundPosition: "center",
                backgroundSize: "cover",
                objectFit: "cover"
            }
        }
            className='w-full h-[70vh] relative'
        >
            <h1 className='text-5xl font-black text-white absolute bottom-12 left-4'>
                {data.original_name || data.original_title || data.name || data.title}
            </h1>
            {data.release_date && <h4 className='text-lg text-zinc-300 absolute bottom-6 left-5 mt-2'>Release Date: {data.release_date}</h4>}
        </div>
    )
}

export default Hearder;