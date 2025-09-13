import { configureStore } from "@reduxjs/toolkit";
import moviesreducers from "./movies/movieSlice"

export const Store = configureStore({
    reducer:{
        movies: moviesreducers,
    }
   
})