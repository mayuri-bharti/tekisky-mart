import React, { useState, useEffect } from "react";

const images = [
  "src/components/pages/images/flipt.webp",
  "https://rukminim1.flixcart.com/fk-p-flap/3240/540/image/77ea732cb8deaa95.jpeg?q=60",
  "https://rukminim1.flixcart.com/fk-p-flap/3240/540/image/c1c083c907ab5a5b.jpeg?q=60",
  "https://rukminim1.flixcart.com/fk-p-flap/3240/540/image/484fbfd5e987d69c.jpeg?q=60",
];

const Carousel = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    }, 3000); // change slide every 3 seconds
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full overflow-hidden">
      {/* Carousel images */}
      <div
        className="flex transition-transform ease-in-out duration-700"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`Slide ${index}`}
            className="w-full h-[200px] sm:h-[400px] md:h-[250px] object-cover flex-shrink-0"
          />
        ))}
      </div>

      {/* Navigation buttons */}
      <button
        onClick={() =>
          setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1))
        }
        className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white text-black rounded-full px-3 py-2"
      >
        ◀
      </button>
      <button
        onClick={() =>
          setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1))
        }
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white text-black rounded-full px-3 py-2"
      >
        ▶
      </button>

      {/* Dots indicator */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2 shadow-2xl">
        {images.map((_, index) => (
          <div
            key={index}
            className={`w-3 h-3 rounded-full ${
              current === index ? "bg-white" : "bg-gray-400"
            }`}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default Carousel;
