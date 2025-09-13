import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { Apikey } from '../api/Apikey'
import Movieapi from '../api/Movieapi'
import {  FectchasyncMovies, FetchasyncMoviesorShows, FetchasyncShows } from '../feature/movies/movieSlice'
import MovieListing from './MovieListing'

const Home = () => {
  const MovieText = "Harry";
  const SeriesText = "Friends";
  const dispatch = useDispatch();
  useEffect(()=>{
dispatch(FectchasyncMovies(MovieText));
dispatch(FetchasyncShows(SeriesText));
  },[dispatch])
  return (
    <div>
      <MovieListing/>
    </div>
  )
}

export default Home