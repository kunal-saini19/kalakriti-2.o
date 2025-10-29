"use client";

import Image from 'next/image';
import Link from 'next/link';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const Gallery = () => {
  const artisans = [
    '/images/makeWallhanger.jpg',
    '/images/makemugSet.jpg',
    '/images/makeCuff.jpg',
    '/images/makeCoaster.jpg',
  ];

  const products = [
    {
      title: 'Hand-stitched Leather Journal',
      price: '$49.99',
      img: '/images/leatherBag.jpg',
    },
    {
      title: 'Copper and Brass Cuff',
      price: '$59.99',
      img: '/images/brassCuff.jpg',
    },
    {
      title: 'Artisan Ceramic Planter',
      price: '$75.99',
      img: '/images/Planter.jpg',
    },
    {
      title: 'Handwoven Wall Hanging',
      price: '$129.99',
      img: '/images/wallHanging.jpg',
    },
    {
      title: 'Macramé Plant Hanger',
      price: '$39.99',
      img: '/images/planthanger.jpg',
    },
    {
      title: 'Handcrafted Wooden Coasters',
      price: '$24.99',
      img: '/images/coaster.jpg',
    },
    {
      title: 'Stoneware Mug Set',
      price: '$19.99',
      img: '/images/mugSet.jpg',
    },
    {
      title: 'Linen Throw Pillow',
      price: '$34.99',
      img: '/images/linenPillow.jpg',
    },
  ];

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 640,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <main className="bg-black text-black min-h-screen">
      {/* Background Image */}
      <div
        className="h-48 bg-cover bg-center"
        style={{ backgroundImage: "url('https://t3.ftcdn.net/jpg/14/10/40/80/360_F_1410408017_yMMh4Dabny8Rc5eIwW7SBBXgvkSLYVN9.jpg')" }}
      />

      {/* Profile Card */}
      <div className="max-w-4xl mx-auto px-4">
        <div className="relative -top-12 bg-white shadow-lg rounded-xl p-6 flex flex-col md:flex-row items-center md:space-x-6 space-y-4 md:space-y-0">
          {/* Profile Image */}
          <img
            className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-md"
            src="https://th.bing.com/th/id/OIP.VBV2aC3cUYsRwCZmpxXc_QHaJJ?cb=iwp2&rs=1&pid=ImgDetMain"
            alt="Lakshmi Devi"
          />
          {/* Text Content */}
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-yellow-700 text-lg font-semibold">Lakshmi Devi</h2>
            <p className="text-sm text-gray-600">@devi · Rajasthan</p>
            <p className="text-sm text-indigo-600 font-medium">
              Block Printing & Textiles
            </p>
            <p className="text-sm text-gray-700 mt-1">
              Fourth-generation artisan specializing in traditional Bagru and
              Sanganer block printing techniques. Our family has preserved these
              ancient craft methods for over 100 years...
            </p>
            <p className="text-xs text-gray-500 mt-1 flex items-center justify-center md:justify-start">
              <svg
                className="w-4 h-4 mr-1 text-green-500"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm-1-4l5-5-1.4-1.4L9 11.2l-1.6-1.6L6 11l3 3z" />
              </svg>
              Active since 2023
            </p>
          </div>
          {/* Buttons */}
          <div className="flex flex-col space-y-2 w-full md:w-auto md:items-end items-center">
            <button className="bg-orange-500 text-white px-4 py-1 rounded-full font-medium hover:bg-orange-600 w-full md:w-auto">
              Follow
            </button>
            <button className="border border-gray-300 px-3 py-1 rounded-full text-gray-700 hover:bg-blue-100 w-full md:w-auto">
              Support
            </button>
          </div>
        </div>
      </div>

      {/* Gallery Section */}
      <section className="py-12 px-4 bg-black text-white">
        <h2 className="text-3xl font-bold mb-4 text-center">Gallery</h2>
        <p className="text-center mb-8 text-gray-300">
          Bold. Handmade. Unforgettable. Designed for today.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {artisans.map((img, i) => (
            <div key={i} className="relative aspect-square overflow-hidden rounded">
             <Image
  src={img}
  alt={`Artisan ${i + 1}`}
  fill
  className="object-cover w-full h-full"
/>

            </div>
          ))}
        </div>
      </section>

      {/* Featured Products Slider */}
      <section className="bg-black text-white px-4 py-12">
        <h2 className="text-4xl font-extrabold text-center mb-2">Featured Products</h2>
        <p className="text-center mb-8 text-gray-300">
          Each piece is handcrafted with care, combining traditional techniques with modern design.
        </p>
        <div className="flex flex-col items-center">
          <div className="w-full">
            <Slider {...sliderSettings}>
              {products.map((product, i) => (
                <div key={i} className="px-4">
                  <div className="bg-gray-900 p-4 rounded-lg">
                    <div className="aspect-square relative overflow-hidden rounded-lg bg-muted">
                      <Image
                        src={product.img}
                        alt={product.title}
                        fill
                        sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <h3 className="text-lg font-semibold mb-1">{product.title}</h3>
                    <p className="text-yellow-400 font-bold mb-2">{product.price}</p>
                    <a href="#" className="text-blue-400 hover:underline">
                      View Details
                    </a>
                  </div>
                </div>
              ))}
            </Slider>
          </div>
          <div className="mt-6">
            <Link href="/products" passHref>
              <button className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-2 px-4 rounded-full flex items-center gap-2">
                View All Products
                <span className="text-lg">→</span>
              </button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Gallery;