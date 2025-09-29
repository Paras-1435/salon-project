// import React from 'react'

// function Service() {
//   const categories = [
//     {
//       name: "Hair Care",
//       services: [
//         { title: "Hair Rebonding", price: "₹2500" },
//         { title: "Hair Styling", price: "₹800" },
//         { title: "Hair Cut", price: "₹500" },
//         { title: "Hair Conditioning", price: "₹700" },
//         { title: "Hair Straightening", price: "₹2000" },
//         { title: "Hair Curling", price: "₹1500" },
//         { title: "Hair Ironing", price: "₹600" },
//         { title: "Cysteine Hair Treatment", price: "₹3500" },
//         { title: "Hair Treatment - Keratine Cysteine", price: "₹4000" },
//       ],
//     },
//     {
//       name: "Skin Care",
//       services: [
//         { title: "Gold Facial", price: "₹1200" },
//         { title: "Facial", price: "₹1000" },
//         { title: "Skin Treatment", price: "₹2000" },
//         { title: "Bleaching", price: "₹600" },
//         { title: "Tooth Bleaching", price: "₹1500" },
//       ],
//     },
//     {
//       name: "Makeup",
//       services: [
//         { title: "Bridal Package", price: "₹15,000" },
//         { title: "Party Makeup", price: "₹3000" },
//         { title: "Bridal Makeup", price: "₹12,000" },
//         { title: "Kryolan Waterproof Makeup", price: "₹5000" },
//         { title: "Basic Makeup", price: "₹2000" },
//       ],
//     },
//     {
//       name: "Hair Removal",
//       services: [
//         { title: "Threading - Eyebrows", price: "₹100" },
//         { title: "Threading - Forehead", price: "₹150" },
//         { title: "Waxing", price: "₹700" },
//         { title: "Waxing and Hair Removal", price: "₹1200" },
//       ],
//     },
//     {
//       name: "Massage",
//       services: [
//         { title: "Head Massage", price: "₹500" },
//         { title: "Aromatherapy", price: "₹1500" },
//       ],
//     },
//   ];
//   return (
//    <>
 
//     <section className="py-25 bg-zinc-900 min-h-screen">
//       <div className="container mx-auto px-6">
//         {/* Page Title */}
//         <h1 className="text-4xl font-bold text-center  mb-4">
//           Our Services
//         </h1>
//         <p className="text-lg  text-center mb-12 max-w-2xl mx-auto">
//           Explore our wide range of luxury salon services, designed to make you
//           feel beautiful, confident, and pampered.
//         </p>

//         {/* Categories */}
//         <div className="space-y-12">
//           {categories.map((category, idx) => (
//             <div key={idx} className="bg-zinc-800 shadow-lg rounded-2xl p-8">
//               {/* Category Title */}
//               <h2 className="text-2xl font-semibold text-pink-600 mb-6 border-b pb-2">
//                 {category.name}
//               </h2>

//               {/* Service List */}
//               <ul className="divide-y divide-gray-200">
//                 {category.services.map((service, i) => (
//                   <li
//                     key={i}
//                     className="flex justify-between items-center py-4 "
//                   >
//                     <span className="text-lg">{service.title}</span>
//                     <span className="font-semibold text-pink-600">
//                       {service.price}
//                     </span>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
  

//    </>
//   )
// }

// export default Service

import React, { useState } from "react";

function Service() {
  const categories = [
    {
      name: "Hair Care",
      image: "/images/hair.png",
      services: [
        { title: "Hair Rebonding", price: "₹2500" },
        { title: "Hair Styling", price: "₹800" },
        { title: "Hair Cut", price: "₹500" },
        { title: "Hair Conditioning", price: "₹700" },
        { title: "Hair Straightening", price: "₹2000" },
        { title: "Hair Curling", price: "₹1500" },
        { title: "Hair Ironing", price: "₹600" },
        { title: "Cysteine Hair Treatment", price: "₹3500" },
        { title: "Hair Treatment - Keratine Cysteine", price: "₹4000" },
      ],
    },
    {
      name: "Skin Care",
      image: "/images/skin.png",
      services: [
        { title: "Gold Facial", price: "₹1200" },
        { title: "Facial", price: "₹1000" },
        { title: "Skin Treatment", price: "₹2000" },
        { title: "Bleaching", price: "₹600" },
        { title: "Tooth Bleaching", price: "₹1500" },
      ],
    },
    {
      name: "Makeup",
      image: "/images/makeup.png",
      services: [
        { title: "Bridal Package", price: "₹15,000" },
        { title: "Party Makeup", price: "₹3000" },
        { title: "Bridal Makeup", price: "₹12,000" },
        { title: "Kryolan Waterproof Makeup", price: "₹5000" },
        { title: "Basic Makeup", price: "₹2000" },
      ],
    },
    {
      name: "Hair Removal",
      image: "/images/hair_removal.png",
      services: [
        { title: "Threading - Eyebrows", price: "₹100" },
        { title: "Threading - Forehead", price: "₹150" },
        { title: "Waxing", price: "₹700" },
        { title: "Waxing and Hair Removal", price: "₹1200" },
      ],
    },
    {
      name: "Massage",
      image: "/images/massage.png",
      services: [
        { title: "Head Massage", price: "₹500" },
        { title: "Aromatherapy", price: "₹1500" },
      ],
    },
  ];

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const openModal = (category) => {
    setSelectedCategory(category);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedCategory(null);
  };

  return (
    <section className="py-25 bg-zinc-900 min-h-screen">
      <div className="container mx-auto px-6">
        {/* Page Title */}
        <h1 className="text-4xl font-bold text-center mb-4 text-white">
          Our Services
        </h1>
        <p className="text-lg text-center mb-12 max-w-2xl mx-auto text-gray-300">
          Explore our wide range of luxury salon services, designed to make you
          feel beautiful, confident, and pampered.
        </p>

        {/* Service Cards */}
        <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, idx) => (
            <div
              key={idx}
              className="bg-zinc-800 shadow-pink-300 rounded-2xl shadow-md overflow-hidden relative"
            >
              {/* Image */}
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-48 object-cover"
              />
              {/* Card Content */}
              <div className="p-6">
                <h2 className="text-2xl font-semibold text-pink-600 mb-2">
                  {category.name}
                </h2>
                <p className="text-gray-400 mb-4">
                  Click below to view detailed services and prices.
                </p>
                <button
                  onClick={() => openModal(category)}
                  className="bg-pink-600 hover:bg-pink-700 text-white px-4 py-2 rounded-md transition"
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {modalOpen && selectedCategory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={closeModal}
          />
          <div className="relative bg-black/70 shadow-amber-200 shadow-md rounded-xl max-w-lg w-full p-6  z-10">
            <h3 className="text-2xl font-semibold text-pink-600 mb-4">
              {selectedCategory.name} Services
            </h3>
            <ul className="divide-y divide-gray-700">
              {selectedCategory.services.map((service, i) => (
                <li
                  key={i}
                  className="flex justify-between py-2 text-gray-300"
                >
                  <span>{service.title}</span>
                  <span className="font-semibold text-pink-600">
                    {service.price}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex justify-end">
              <button
                onClick={closeModal}
                className="bg-pink-600 hover:bg-pink-700 text-white px-4 py-2 rounded-md transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Service;
