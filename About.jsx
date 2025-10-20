import React from 'react'
import tekilogo from './images/tekilogo1.png'

const About = () => {
  return (
    <>
    <div className='bg-gray-50'>
      <div className="flex flex-col md:flex-row items-center justify-between  px-10 py-16 gap-10">
        {/* Image Section */}
        <div className="flex-1 flex justify-center">
          <img 
            src={tekilogo} 
            alt="Tekisky Logo" 
            className="w-80 md:w-[400px] object-contain"
          />
        </div>

        {/* Text Section */}
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl font-bold mb-6 text-blue-900">Who We Are</h1>
          <p className="text-gray-600 mb-6 leading-relaxed text-lg">
            Tekisky Private Limited is a dynamic technology company incorporated on 
            September 27, 2021. Based in India, Tekisky is a powerhouse of dedicated 
            developers and creative designers committed to providing elegant business 
            solutions for brands worldwide. Our team thrives on innovation and creativity, 
            leveraging the latest technologies to craft tailored solutions that meet the 
            unique needs of each client.
          </p>
          <h2 className="text-2xl font-bold mb-6 text-blue-900 ">Our Mission</h2>
          <p className="text-gray-600 mb-6 leading-relaxed text-lg">Our mission is to provide the best fully tested products and solutions for our customers And Quality Trained Resources .</p>
          <h2 className="text-2xl font-bold mb-6 text-blue-900 ">Our Vision</h2>
          <p className="text-gray-600 mb-6 leading-relaxed text-lg">To be the biggest technology enabler for building the future of our customers .</p>



        </div>
      </div>

      {/* another para//////////////// */}

      <div className='md:flex-row items-center bg-white w-200 h-100 justify-center px-10 py-16 mt-20 mb-20 shadow-grey-200'>
        <h1 className="text-4xl font-bold mb-6 text-blue-900">
       Tekisky Pvt Ltd
      </h1>
      <h2>Verticals</h2>
      <p>Explore our key verticals where we excel in delivering top-notch services and solutions to cater to various needs.

</p>
      </div>


      </div>
    </>
  )
}

export default About
