import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import {
  FetchasyncMoviesorShows,
  getAllMovieorShows,
  removeMoviesorShows,
} from "../feature/movies/movieSlice";

const MovieDetails = () => {
  const { imdbID } = useParams();
  const data = useSelector(getAllMovieorShows);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(FetchasyncMoviesorShows(imdbID));
    dispatch(removeMoviesorShows());
  }, [imdbID]);
  return (
    <div>
      {Object.keys(data).length === 0 ? (
        <div>
          <h1>..Loading </h1>
        </div>
      ) : (
        <div>
          <div className=" ">  
            <div className="card w-99 h-100 m-1  m-3">
              <div className="w-100 h-100">
                <img src={data.Poster} />
              </div>
              <div className="text-uppercase text-primary">
                <p>{data.Title}</p>
                <p> Actor:&nbsp;{data.Actors}</p>
                <h1 className="text-danger">{data.Year}</h1>
                <h1 className="text-secondary">{data.Awards}</h1>
               
              </div>
            </div>
          </div>
        </div>
      )}
      <Link to="/">
        <button>Go To Home</button>
      </Link>
    </div>
  );
};

export default MovieDetails;
