import React, { useState } from "react";
import "./Navbar.css";
import jana from "../Asets/jana.jpeg";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { FectchasyncMovies, FetchasyncShows } from "../feature/movies/movieSlice";

const Navbar = () => {
  const dispatch = useDispatch();
  const [term,Setterm] = useState("");
const searchterm =(e)=>{
  e.preventDefault();
  dispatch(FectchasyncMovies(term));
  dispatch(FetchasyncShows(term))
  
}
   
  return (
    <nav className="mt-10 p-10px" style={{ padding: "10px" }}>
      <div className="container mt-10 p-10">
        <div className="d-flex justify-content-between">
          <Link to="/">
            <p className="text">Movie-App-Redux-Toolkit</p>
          </Link>
          <form onSubmit={searchterm}>
          <input type="text" value={term} onChange={(e)=>Setterm(e.target.value)} />
<input  type="submit"/> 
          </form>
         
          <img
            className="nav-img"
            style={{
              width: "50px",
              height: "50px",
              borderRadius: "50px",
            }}
            src={jana}
            alt="jana"
          />
        </div>
      </div>
    </nav>
  );
};
export default Navbar;
