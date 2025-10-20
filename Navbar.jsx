import React, { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import Ourservices from "./OueServices";
import QuerySection from "./QuerySection";
import About from "./About";
import tekilogo1 from "./images/tekilogo1.png"
import Kart from "./Kart";
import Products from "./Products";
import Mobiles from "./Mobiles";

const Navbar = () => {
  const [searchVal, setSearchVal] = useState('');
   
  // let [allProduct,setAllProduct]=useState([]);

  // let filterData=allProduct.filter((product)=>product.title.toLowerCase()
  //          .includes(searchVal.toLowerCase()))

  return (
    <>
      
      <nav className="flex  flex-wrap items-center justify-between bg-gradient-to-r from-[#1E3A8A] via-[#4169E1] to-[#284c78] text-white px-10 py-4 shadow-md">

        {/* Logo */}
                  <img
            src={tekilogo1}
            alt="Logo"
            className="w-25 h-9  object-cover"
          />

           <input
            type="text"
            placeholder="Search more..."
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            className="w-full sm:w-150 px-6 py-2 border  border-gray-600 rounded-2xl text-white focus:outline-none focus:ring-2 focus:ring-white-700 focus:border-transparent transition duration-200"
          />

                
        {/* Links (all in one line) */}
        <div className="flex space-x-8 text-lg font-medium"> 
          <Link to="/" className="hover:text-yellow-200 transition duration-200">
            Home
          </Link>
          <Link to="/Ourservices" className="hover:text-yellow-200 transition duration-200">
            login
          </Link>
          <Link to="/kart" className="hover:text-yellow-200 transition duration-200">Kart</Link>
          <Link to="/Query" className="hover:text-yellow-200 transition duration-200">
            Query
          </Link>
          <Link to="/About" className="hover:text-yellow-200 transition duration-200">
            About
          </Link>


        </div>
      </nav>

      {/* ✅ Page Routes */}
      <div className="pt-7">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Ourservices" element={<Ourservices />} />
          <Route path="/Contact" element={<QuerySection/>} />
          <Route path="/About" element={<About />} />
          <Route path="/kart" element={<Kart/>}/>
          <Route path="/Products" element={<Products/>}/>
          <Route path="/Mobiles" element={<Mobiles />} />
        </Routes>
      </div>
    </>
  );
};

export default Navbar;
