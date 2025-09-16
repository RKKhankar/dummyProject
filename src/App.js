import React from "react";
import { BrowserRouter as router, Route, switch, Link, Router} from "react-router-dom";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Vision from "./pages/Vision";
import "/Apps.css";

function App(){
  return(
    <Router>
      <Div>
        <nav className="navbar">
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/about">About</Link>
        </nav>
      </Div>
    </Router>
  )
}