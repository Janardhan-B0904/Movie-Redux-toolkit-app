import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css"; 
import Footer from "./components/footer/Footer";
import Navbar from "./components/navbar/Navbar";
import Home from "./components/pages/Home";
import MovieDetails from "./components/pages/MovieDetails";
import Pagenotfound from "./components/pages/Pagenotfound";

function App() {
  return (
    <div className="App">
      <BrowserRouter >
        <Navbar />

        <Routes>
          <Route path="/" element={< Home/>}></Route>
          <Route path="/movie/:imdbID" element={<MovieDetails />}></Route>
          
          <Route path="*" element={<Pagenotfound/>}></Route>
        </Routes>
        <Footer/>
      </BrowserRouter>
    </div>
  );
}

export default App;
