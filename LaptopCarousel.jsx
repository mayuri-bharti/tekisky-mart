import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const LaptopCarousel = () => {
  const laptops = [
    {
      id: 1,
      name: "MacBook Air M2",
      price: "₹1,09,999",
      desc: "Powerful performance in a thin design.",
      img: "https://rukminim1.flixcart.com/fk-p-flap/3240/540/image/05cba11116281817.jpeg?q=60",
    },
    {
      id: 2,
      name: "HP Pavilion Plus 14",
      price: "₹78,499",
      desc: "Premium design with Intel Core i7 and OLED display.",
      img: "https://rukminim2.flixcart.com/fk-p-flap/3240/540/image/45348602ad4b2259.jpg?q=60",
    },
    {
      id: 3,
      name: "ASUS TUF Gaming F15",
      price: "₹89,990",
      desc: "Game-ready power with RTX graphics and high refresh rate.",
      img: "https://rukminim2.flixcart.com/fk-p-flap/3240/540/image/633da2402567b910.jpeg?q=60",
    },
  ];

  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
  };

  return (
    <div className="w-[1244px] h-[357px] mx-auto   overflow-hidden shadow-lg">
      <Slider {...settings}>
        {laptops.map((item) => (
          <div key={item.id} className="relative">
            <img
              src={item.img}
              alt={item.name}
              className="w-full h-[450px] object-cover"
            />
            <div className="absolute inset-0 bg-black-200  flex flex-col justify-center px-10">
              <h2 className="text-white text-3xl font-bold mb-2">{item.name}</h2>
              <p className="text-gray-200 mb-3">{item.desc}</p>
              <p className="text-blue-200 text-2xl font-semibold">
                {item.price}
              </p>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default LaptopCarousel;
