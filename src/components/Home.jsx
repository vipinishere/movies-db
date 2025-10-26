import React, { useEffect, useState } from 'react'
import SideNav from '../templates/SideNav';
import TopBar from '../templates/TopBar';
import axiosInstance from '../utils/axios';
import Hearder from '../templates/Hearder';

const Home = () => {
    document.title = "Movies-DB | Home Page"

    const [wallpaper, setWallpaper] = useState(null)

    const getWallpaper = async () => {
        try {
            const { data } = await axiosInstance.get("/trending/all/day")
            const randomData = data.results[(Math.random() * data.results.length + 1).toFixed()]
            setWallpaper(randomData)
        } catch (error) {
            console.log("Error: ", error)
        }
    }

    useEffect(() => {
        !wallpaper && getWallpaper();
    }, [])

    return wallpaper ? (
        <div className="w-full h-full flex">
            <SideNav />
            <div className='w-full h-full'>
                <TopBar />
                <Hearder data={wallpaper} />
            </div>
        </div>
    ) : <h1>Loading!!</h1>
}

export default Home;