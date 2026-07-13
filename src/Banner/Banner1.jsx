import React from "react";
import banner from "../assets/banner/banner.webp";
import google from "../assets/banner/google.webp";
import appstore from "../assets/banner/appstore.webp";

const Banner1 = () => {
  return (
    <section className="px-4 sm:px-8 lg:px-16 py-10 dark:bg-black">
      <div className="container mx-auto">
        <div className="relative overflow-hidden rounded-2xl">
          {/* Banner Image */}
          <img
            src={banner}
            alt="Banner"
            className="w-full h-[280px] sm:h-[350px] md:h-[420px] object-cover"
          />

          {/* Overlay */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">

            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold">
              Get Started with our App
            </h1>

            <p className="mt-4 max-w-2xl text-sm sm:text-base md:text-lg">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit.
              Nisi neque nam sed quia. Lorem ipsum dolor sit amet.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 mt-8">
              <img
                src={google}
                alt="Google Play"
                className="w-40 sm:w-44 md:w-52"
              />

              <img
                src={appstore}
                alt="App Store"
                className="w-40 sm:w-44 md:w-52"
              />
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner1;