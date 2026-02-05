import React from "react";
import mountain from "../assets/mountain.jpg"; // change to your image

export default function Welcome() {
  return (
    <div className="bg-gray-100 py-16 px-6 text-center">
      {/* Small heading */}
      <p className="text-orange-500 text-lg font-large mb-2 font-serif">Welcome To</p>

      {/* Hotel Name */}
      <h1 className="text-4xl md:text-5xl font-bold mb-6 font-serif">
        Hotel Country Villa
      </h1>

      {/* Intro paragraph */}
      <p className="max-w-4xl mx-auto text-black text-lg leading-relaxed mb-10 font-serif">
        Nestled in the peaceful hills of Nagarkot, Hotel Country Villa offers a
        perfect blend of natural beauty, comfort, and traditional Nepali
        hospitality. Wake up to breathtaking Himalayan sunrises, enjoy fresh
        mountain air, and relax in a serene environment designed for rest and
        rejuvenation. Whether you seek a quiet retreat or a memorable getaway,
        our villa promises an unforgettable mountain experience.
      </p>

      {/* Image */}
      <div className="max-w-5xl mx-auto">
        <img
          src={mountain}
          alt="Himalayan View"
          className="w-full h-[420px] object-cover rounded-2xl shadow-lg"
        />
      </div>
    </div>
  );
}
