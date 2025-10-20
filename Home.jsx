import React from 'react'

import TekisktMart from "./images/TekiskyMart.png"
import ProductList from './ProductList';
import Carousel from './Carousel';
import NavbarTwo from './NavbarTwo';
import Mobiles from './Mobiles';


// import Carousel from './Carousel.jsx'


const Home = () => {
 
  return (
    <>
      

      {/* second navbar///////////////////////// */}
      <NavbarTwo/>


      <Carousel />
      {/* <button className='bg-blue-400 text-[20px] p-2 cursor-pointer text-white hover:shadow-2xl '>View All</button> */}
      <ProductList />

    </>
  )
}

export default Home
