import React from "react";
import { Link } from "react-router-dom";
import "./Moviecard.css";
const Moviecard = ({ data }) => {
  return (
    <div className=" card-hover">
      <Link to={`/movie/${data.imdbID}`}>
        <div className="card w-99 h-100 m-1  m-3">
          <div className="w-100 h-100">
            <img src={data.Poster} alt="" />
          </div>
          <div className="text-uppercase text-primary">
            <p>{data.Title}</p>
            <h1 className="text-danger">{data.Year}</h1>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default Moviecard;
