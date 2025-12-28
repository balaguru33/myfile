// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
// import React, { useState } from "react";
import React from "react"
import Home from'./component/Home.jsx'
import About from './component/About.jsx'
import  Contact from'./component/Contact.jsx'
import Service from "./component/Service.jsx" 
import { Routes,Route,Link } from "react-router-dom"


function App() {
 
  return (
    
    <>
    <nav className="navbar">
      <Link to={"/Home"}>Home</Link>|{" "}
      <Link to={"/About"}>About</Link>|{" "}
      <Link to={"/Contact"}>Contact</Link>|{" "}
      <Link to={"/Service"}>Service</Link>|{" "}

    </nav>
<Routes>
      <Route path="/Home" element={<Home/>}/>
      <Route path="/About" element={<About/>}/>
      <Route path="/Contact" element={<Contact/>}/>
      <Route path="/Service" element={<Service/>}/>

    </Routes>

    </>
      
  );
}

export default App
