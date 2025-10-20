import React from 'react';

const ProductCard = ({ product }) => {
  return (
    <>
    <div className="bg-white shadow-2xl object-cover rounded-lg p-1 m-2 w-50">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-30    overflow-hidden"
      />
      <h2 className="text-lg text-green-900 font-semibold mt-2">{product.name}</h2>
      <p className="text-green-900 mt-1">{product.description}</p>
      <p className="text-green-900 font-bold mt-2">₹{product.price}</p>

    
    </div>

    
    </>
  
    
  );
};

export default ProductCard;
