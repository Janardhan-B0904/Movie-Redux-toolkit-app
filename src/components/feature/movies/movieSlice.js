import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { Apikey } from "../../api/Apikey";
import Movieapi from "../../api/Movieapi";

export const FectchasyncMovies = createAsyncThunk(
  "movies/Fectchasyncmovies",
  async (term) => {
    const Response = await Movieapi.get(
      `?apikey=${Apikey} &s=${term}&type=movie`
    );
    return Response.data;
  }
);
export const FetchasyncShows = createAsyncThunk(
  "shows/FetchasyncShows",
  async (term) => {
    const Response = await Movieapi.get(
      `?apikey=${Apikey} &s=${term}&type=series`
    );
    return Response.data;
  }
);
export const FetchasyncMoviesorShows = createAsyncThunk(
  "movies/FetchasyncMoviesorShows",
  async (id) => {
    const Response = await Movieapi.get(`?apikey=${Apikey} &i=${id}&plot=full`);
    return Response.data;
  }
);

const initialState = {
  Movies: [],
  Shows: [],
  MoviesorShows: [],
};

const movieSlice = createSlice({
  name: "movies",
  initialState,
  reducers: {
    removeMoviesorShows: (state) => {
      state.MoviesorShows = {};
    },
  },
  extraReducers: {
    [FectchasyncMovies.pending]: () => {
      console.log("pending");
    },
    [FectchasyncMovies.fulfilled]: (state, { payload }) => {
      console.log("sucessfull");
      return {
        ...state,
        Movies: payload,
      };
    },
    [FectchasyncMovies.rejected]: () => {
      console.log("Rejected");
    },
    [FetchasyncShows.fulfilled]: (state, { payload }) => {
      console.log("sucessfull");
      return {
        ...state,
        Shows: payload,
      };
    },
    [FetchasyncMoviesorShows.fulfilled]: (state, { payload }) => {
      console.log("sucessfull");
      return {
        ...state,
        MoviesorShows: payload,
      };
    },
  },
});
export const { Addmovies, removeMoviesorShows } = movieSlice.actions;
export default movieSlice.reducer;
export const getAllmovies = (state) => state.movies.Movies;
export const getAllshows = (state) => state.movies.Shows;
export const getAllMovieorShows = (state) => state.movies.MoviesorShows;
