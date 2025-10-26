import axios from "axios"
const axiosInstance = axios.create({
    baseURL: "https://api.themoviedb.org/3",
    timeout: 10000,
    headers: {
        Accept: "application/json",
        Authorization: "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI4NWFkODEwZWZlMGMxYTJjYTdjOWE0NGE2YjYyYmFiYiIsIm5iZiI6MTcyMDQ0NDQ2MC4zMTE0MjYsInN1YiI6IjY2OGJlMzNmNmViNmFjZjZhOTY2M2U0MiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.MsYh8ZGMM6LsDOygxZJM3li0vhjV1nQVToEXgULaCjI",
    }
})

export default axiosInstance;