import React from 'react';
import ProductCard from './ProductCard';

// Sample product data
const products = [
  {
    id: 1,
    name: 'iPhone 15',
    description: 'Apple new phone',
    price: 75000,
    image: 'https://images.pexels.com/photos/1338587/pexels-photo-1338587.jpeg',
  },
  {
    id: 2,
    name: 'Samsung Galaxy S23',
    description: 'Samsung flagship phone',
    price: 65000,
    image: 'https://rukminim2.flixcart.com/image/300/300/xif0q/shoe/3/e/q/8-brd-sh-1362-8-birde-beige-original-imahcyrm5jdrtwm4.jpeg?q=70',
  },
  {
    id: 3,
    name: 'OnePlus 12',
    description: 'Fast and smooth phone',
    price: 55000,
    image: 'https://rukminim2.flixcart.com/image/300/300/xif0q/shoe/s/2/s/-original-imahfttggraqfkyz.jpeg?q=70',
  },
  {
    id: 1,
    name: 'iPhone 15',
    description: 'Apple new phone',
    price: 75000,
    image: 'https://rukminim2.flixcart.com/image/300/300/xif0q/pendant-locket/t/u/l/na-na-mk115-myki-original-imagghqbkchqhnm5.jpeg?q=70',
  },
  {
    id: 2,
    name: 'Samsung Galaxy S23',
    description: 'Samsung flagship phone',
    price: 65000,
    image: 'https://rukminim2.flixcart.com/image/300/300/xif0q/kids-shoe/g/y/r/5-kitto01-hooh-original-imahd8kbkwgushhz.jpeg?q=70',
  },
  {
    id: 3,
    name: 'OnePlus 12',
    description: 'Fast and smooth phone',
    price: 55000,
    image: 'https://rukminim2.flixcart.com/image/300/300/xif0q/bangle-bracelet-armlet/q/a/7/free-0-na-2-hoc-b-3mm-kadli-heer-heni-original-imah52pvhszgfhxa.jpeg?q=70',
  },
  {
    id: 1,
    name: 'iPhone 15',
    description: 'Apple new phone',
    price: 75000,
    image: 'https://rukminim2.flixcart.com/image/312/312/xif0q/kurta/i/q/h/xl-kfm-kurta-s-blue-kurtaformen-original-imahf52ht3szh5kt.jpeg?q=70',
  },
  {
    id: 2,
    name: 'Samsung Galaxy S23',
    description: 'Samsung flagship phone',
    price: 65000,
    image: 'https://rukminim2.flixcart.com/image/300/300/l1mh7rk0/kids-dress/m/8/n/3-4-years-gold-star-porpy-original-imagd5ky9zgmbgng.jpeg?q=70',
  },
  {
    id: 3,
    name: 'OnePlus 12',
    description: 'Fast and smooth phone',
    price: 55000,
    image: 'https://rukminim2.flixcart.com/fk-p-flap/400/400/image/26ac85a4f3822cfd.jpg?q=70',
  },
  {
    id: 1,
    name: 'iPhone 15',
    description: 'Apple new phone',
    price: 75000,
    image: 'https://rukminim2.flixcart.com/fk-p-flap/400/400/image/15a566f7700b00f8.jpg?q=70',
  },
  {
    id: 2,
    name: 'Samsung Galaxy S23',
    description: 'Samsung flagship phone',
    price: 65000,
    image: 'https://rukminim2.flixcart.com/fk-p-flap/400/400/image/f912baca91e0bc2d.png?q=70',
  },
  {
    id: 3,
    name: 'OnePlus 12',
    description: 'Fast and smooth phone',
    price: 55000,
    image: 'https://rukminim2.flixcart.com/image/612/612/xif0q/sari/m/k/t/free-party-wear-mirror-sari-jashvicreation-unstitched-original-imahgagxkcvt5zhu.jpeg?q=70',
  },
  {
    id: 1,
    name: 'iPhone 15',
    description: 'Apple new phone',
    price: 75000,
    image: 'https://rukminim2.flixcart.com/image/612/612/xif0q/sari/d/a/g/free-work-vivan-fab-unstitched-original-imahchzgfufrjaaw.jpeg?q=70',
  },
  {
    id: 2,
    name: 'Samsung Galaxy S23',
    description: 'Samsung flagship phone',
    price: 65000,
    image: 'https://rukminim2.flixcart.com/image/612/612/xif0q/sari/v/7/9/free-sarees-model-new-sarees-for-women-chiffon-saree-latest-original-imah5q2wprpnznfn.jpeg?q=70',
  },
  {
    id: 3,
    name: 'OnePlus 12',
    description: 'Fast and smooth phone',
    price: 55000,
    image: 'https://rukminim2.flixcart.com/image/612/612/xif0q/shirt/2/3/q/l-jypt-dhaduk-original-imah7u6aju6y2h4n.jpeg?q=70',
  },
  {
    id: 1,
    name: 'iPhone 15',
    description: 'Apple new phone',
    price: 75000,
    image: 'https://rukminim2.flixcart.com/image/612/612/xif0q/shirt/b/r/p/s-a2-full-sleeve-black1-shirts-najmafashion-original-imahg3mmpnrefsgb.jpeg?q=70',
  },
  {
    id: 2,
    name: 'Samsung Galaxy S23',
    description: 'Samsung flagship phone',
    price: 65000,
    image: 'https://rukminim2.flixcart.com/image/300/300/xif0q/sling-bag/y/s/y/-original-imahfse6q3zzzvjz.jpeg?q=70',
  },
  {
    id: 3,
    name: 'OnePlus 12',
    description: 'Fast and smooth phone',
    price: 55000,
    image: 'https://rukminim2.flixcart.com/image/300/300/xif0q/watch/k/l/h/-original-imahfmzwrt5mf8hk.jpeg?q=70',
  },
  {
    id: 1,
    name: 'iPhone 15',
    description: 'Apple new phone',
    price: 75000,
    image: 'https://rukminim2.flixcart.com/image/300/300/xif0q/suitcase/f/5/9/-original-imahgy8pjfagker5.jpeg?q=70',
  },
  {
    id: 2,
    name: 'Samsung Galaxy S23',
    description: 'Samsung flagship phone',
    price: 65000,
    image: 'https://rukminim2.flixcart.com/image/300/300/xif0q/shoe/t/g/3/-original-imah4acwxhkhrrcm.jpeg?q=70',
  },
  {
    id: 3,
    name: 'OnePlus 12',
    description: 'Fast and smooth phone',
    price: 55000,
    image: 'https://rukminim2.flixcart.com/image/300/300/xif0q/watch/y/i/7/1-abx4568-skb-abrexo-men-original-imahgdejbyshbxsz.jpeg?q=70',
  },
  {
    id: 1,
    name: 'iPhone 15',
    description: 'Apple new phone',
    price: 75000,
    image: 'https://rukminim1.flixcart.com/image/240/240/xif0q/television/t/w/t/-original-imahfugqyvv6ktc6.jpeg?q=60',
  },
  {
    id: 2,
    name: 'Samsung Galaxy S23',
    description: 'Samsung flagship phone',
    price: 65000,
    image: 'https://rukminim1.flixcart.com/image/240/240/xif0q/microwave-new/s/x/b/-original-imahd82ez72afreh.jpeg?q=60',
  },
  {
    id: 3,
    name: 'OnePlus 12',
    description: 'Fast and smooth phone',
    price: 55000,
    image: 'https://rukminim1.flixcart.com/image/240/240/xif0q/mixer-grinder-juicer/i/0/m/-original-imaghy69gbrjwkvz.jpeg?q=60',
  },
];

const ProductList = () => {
  return (

    
    <div className="flex flex-wrap justify-center mt-20">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
    
  );
};

export default ProductList;
