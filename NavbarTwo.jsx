import React from 'react'
import { Routes, Route, Link } from "react-router-dom";
import HomeKitchen from './HomeKitchen';
import Beauty from './Beauty'
import Fashion from './Fashion'
import Electrinocs from './Electronics'
import Applinces from './Applinces'
import Mobile from './Mobiles'
import mobile from './images/mobile.jpg'
import Mobiles from './Mobiles';

const NavbarTwo = () => {
  return (
    <>

      <nav className="flex flex-wrapitems-center justify-between bg-white text-black px-10 py-4 shadow-md">




        {/* Links (all in one line) */}
        <div className="flex  space-x-25 text-lg font-medium">

          <Link to="/Mobiles">
            <div className=''>
              <img
                src={mobile}
                alt="Go to Products"
                className="w-5 h-5 object-cover cursor-pointer"
              />
              <h1>mobile</h1>
            </div>

          </Link>
          <Link to="/Mobiles">
            <div className=''>
              <img
                src={mobile}
                alt="Go to Products"
                className="w-5 h-5 object-cover cursor-pointer"
              />
              <h1>mobile</h1>
            </div>

          </Link>
          <Link to="/Mobiles">
            <div className=''>
              <img
                src={mobile}
                alt="Go to Products"
                className="w-5 h-5 object-cover cursor-pointer"
              />
              <h1>mobile</h1>
            </div>

          </Link>
          <Link to="/Mobiles">
            <div className=''>
              <img
                src={mobile}
                alt="Go to Products"
                className="w-5 h-5 object-cover cursor-pointer"
              />
              <h1>mobile</h1>
            </div>

          </Link>
          <Link to="/Mobiles">
            <div className=''>
              <img
                src={mobile}
                alt="Go to Products"
                className="w-5 h-5 object-cover cursor-pointer"
              />
              <h1>mobile</h1>
            </div>

          </Link>
          <Link to="/Mobiles">
            <div className=''>
              <img
                src={mobile}
                alt="Go to Products"
                className="w-5 h-5 object-cover cursor-pointer"
              />
              <h1>mobile</h1>
            </div>

          </Link>
          <Link to="/Mobiles">
            <div className=''>
              <img
                src={mobile}
                alt="Go to Products"
                className="w-5 h-5 object-cover cursor-pointer"
              />
              <h1>mobile</h1>
            </div>

          </Link>
          <Link to="/Mobiles">
            <div className=''>
              <img
                src={mobile}
                alt="Go to Products"
                className="w-5 h-5 object-cover cursor-pointer"
              />
              <h1>mobile</h1>
            </div>

          </Link>
          <Link to="/Mobiles">
            <div className=''>
              <img
                src={mobile}
                alt="Go to Products"
                className="w-5 h-5 object-cover cursor-pointer"
              />
              <h1>mobile</h1>
            </div>

          </Link>

        </div>
      </nav>

      {/* routess */}
      <div className="pt-7">
        <Routes>

          <Route path="/Mobiles" element={<Mobiles />} />
        </Routes>
      </div>

    </>
  )
}

export default NavbarTwo
