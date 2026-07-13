import React from "react";
import Image from "../assets/hero/hero2car.webp";
import image2 from "../assets/categorey/categorey2.webp";
import image3 from "../assets/categorey/categorey3.webp";

const cars = [
  {
    id: 1,
    image: Image,
    name: "BMW UX",
    price: "$100/Day",
    distance: "12km",
  },
  {
    id: 2,
    image: image2,
    name: "Tesla Model S",
    price: "$120/Day",
    distance: "15km",
  },
  {
    id: 3,
    image: image3,
    name: "Audi Q8",
    price: "$140/Day",
    distance: "18km",
  },
];

const Categorey2 = () => {
  return (
    <section className="py-16 px-4 sm:px-8 lg:px-16 dark:bg-[#111111] dark:text-white duration-300">
      <div className="container mx-auto">
        {/* Heading */}
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold">
            Popular Rental Cars
          </h1>

          <p className="mt-4 text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Choose from our collection of premium cars at affordable prices.
            Enjoy comfort, luxury, and a smooth driving experience.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {cars.map((car) => (
            <div
              key={car.id}
              className="group bg-white dark:bg-[#1a1a1a] border border-gray-300 dark:border-gray-300 rounded-2xl p-6 hover:border-yellow-400 hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
            >
              {/* Distance */}
              <h2 className="text-xl font-semibold">{car.distance}</h2>

              {/* Image */}
              <div className="flex justify-center py-6 overflow-hidden">
                <img
                  src={car.image}
                  alt={car.name}
                  className="w-44 sm:w-48 md:w-52 object-contain transition duration-500 group-hover:scale-110"
                />
              </div>

              {/* Car Name */}
              <h3 className="text-lg font-semibold text-yellow-500">
                {car.name}
              </h3>

              {/* Price & Button */}
              <div className="flex items-center justify-between mt-5">
                <h4 className="text-2xl font-bold">{car.price}</h4>

                <button className="text-sm font-semibold px-4 py-2 border border-yellow-400 rounded-lg hover:bg-yellow-400 hover:text-black transition">
                  Details →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categorey2;