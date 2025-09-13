import React from "react";
import { useSelector } from "react-redux";
import Slider from "react-slick";

import { getAllmovies, getAllshows } from "../feature/movies/movieSlice";
import Moviecard from "./Moviecard";
import "./Moviecard.css";

const MovieListing = () => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 6,
    slidesToScroll: 4,
    arrows: true,
  };

  const Movies = useSelector(getAllmovies);
  const Shows = useSelector(getAllshows);
  console.log(Movies);
  let rendermovies = "";
  rendermovies =
    Movies.Response == "True" ? (
      Movies.Search.map((movie, id) => (
        <div key={id}>
          <Moviecard data={movie} />
        </div>
      ))
    ) : (
      <div>
        <h1  >Movie Not Found</h1>
      </div>
    );

  let RenderShows = "";
  RenderShows =
    Shows.Response == "True" ? (
      Shows.Search.map((show, id) => (
        <div key={id}>
          <Moviecard data={show} />
        </div>
      ))
    ) : (
      <div>
        <h1 className="text-capitalize text-lg-center text-danger m-auto "> Show Not Found</h1>
      </div>
    );

  return (
    <div>
      <div>
        <h1 className="card-header fw-bold text-primary m-2 font-monospace w-100">
          Movie
        </h1>
        <div
          className="d-grid  "
          style={{ gridTemplateColumns: "repeat(4,1fr)" }}
        >
          {rendermovies}
        </div>
      </div>
      <div>
        <h1 className="card-header fw-bold text-primary m-2 font-monospace w-100">
          Shows
        </h1>
        <div
          className="d-grid  "
          style={{ gridTemplateColumns: "repeat(4,1fr)" }}
        >
          {RenderShows}
        </div>
      </div>
    </div>
  );
};

export default MovieListing;
