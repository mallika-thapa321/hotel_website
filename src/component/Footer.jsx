import React from "react";

export default function Footer() {
  return (
    <footer className="bg-violet-300 text-black py-10">
      <div className="container mx-auto grid md:grid-cols-3 gap-8 px-4">
        {/* Hotel Info */}
        <div>
          <h2 className="text-2xl font-extrabold mb-4 font-serif">
            Hotel Country Villa
          </h2>
          <p className="mb-2 font-serif">
            123 Mountain View Road
          </p>
          <p className="mb-2  font-serif">Kathmandu, Nepal</p>
          <p className="mb-2  font-serif">
            Phone: +977 01 1234567
          </p>
          <p className="font-serif">Email: info@hotelcountryvilla.com</p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-extrabold mb-4 font-serif">
            Quick Links
          </h3>
          <ul className="space-y-2">
            <li>
              <a href="/" className="hover:text-orange-500 font-serif ">
                Home
              </a>
            </li>
            <li>
              <a
                href="/rooms"
                className="hover:text-orange-500 font-serif "
              >
                Rooms
              </a>
            </li>
            <li>
              <a
                href="/about"
                className="hover:text-orange-500 font-serif "
              >
                About Us
              </a>
            </li>
            <li>
              <a
                href="/contact"
                className="hover:text-orange-500 font-serif "
              >
                Contact
              </a>
            </li>
            <li>
              <a
                href="/booking"
                className="hover:text-orange-500 font-serif "
              >
                Booking
              </a>
            </li>
          </ul>
        </div>

        {/* Note / Newsletter */}
        <div>
          <h3 className="text-xl font-extrabold mb-4 font-serif">
            Our Commitment
          </h3>
          <p className="mb-4 font-serif ">
            We offer the finest luxury accommodations with breathtaking views
            and exceptional hospitality.
          </p>
          <p className="text-sm font-serif">
            &copy; {new Date().getFullYear()} Hotel Country Villa. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
