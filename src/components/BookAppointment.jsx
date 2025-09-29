import React, { useState } from "react";

export default function BookAppointment() {
  const [isOpen, setIsOpen] = useState(false);
  const [thankYouOpen, setThankYouOpen] = useState(false);

  const handleOpen = () => setIsOpen(true);
  const handleClose = () => setIsOpen(false);
  const handleSubmitApp=(e)=>{
    e.preventDefault()
    setThankYouOpen(true);
    setIsOpen(false)
    setTimeout(() => setThankYouOpen(false), 3000);
  }

  return (
    <>
    
    <div className="relative">
      {/* Book Appointment Button */}
      <button
        onClick={handleOpen}
        className="bg-pink-600/50 text-white px-6 py-3 rounded-lg hover:bg-pink-700 transition"
      >
        Book Appointment
      </button>

      {/* Modal Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 bg-opacity-50 backdrop-blur-sm flex justify-center items-start pt-15 z-50 transition-opacity"
          onClick={handleClose}
        >
          {/* Modal with slide-down animation */}
          <div
            className="bg-zing-800 rounded-xl p-8 w-full max-w-md relative transform transition-transform duration-500 ease-out translate-y-[-40px] animate-slide-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
              onClick={handleClose}
            >
              ✖
            </button>

            <h2 className="text-2xl font-semibold mb-5">Book Appointment</h2>

            {/* Appointment Form */}
            <form onSubmit={handleSubmitApp} className="space-y-4">
              <input
                type="text"
                placeholder="Full Name"
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
                required
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
                required
              />
              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
                required
              />
              <select
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400 [&_option]:bg-zinc-900"
                required
              >
                <option disabled value="">Select Service</option>
                <option>Hair Cut</option>
                <option>Hair Styling</option>
                <option>Hair Rebonding</option>
                <option>Facial</option>
                <option>Skin Treatment</option>
                <option>Massage</option>
              </select>
              <input
                type="date"
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
                required
              />
              <input
                type="time"
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
                required
              />
              <textarea
                placeholder="Additional Notes"
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
              ></textarea>

              <button
              
                type="submit"
                className="w-full bg-pink-600 text-white py-2 rounded-lg hover:bg-pink-700 transition"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      )}
    </div>

     {thankYouOpen && (
  <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
    <div className="absolute inset-0 bg-black/40" />
    <div className="relative bg-gradient-to-r from-pink-500 to-pink-600
 text-white rounded-xl p-6 shadow-xl z-10 w-64 sm:w-80 md:w-[28rem] md:h-44">
      <h3 className="text-2xl font-bold text-center">
        Appointment Confirmed!
      </h3>
      <p className="text-lg text-white font-semibold mt-3 text-center">
        We’re excited to serve you. See you soon ✨💖
      </p>
    </div>
  </div>
)}

    </>
  );
}
