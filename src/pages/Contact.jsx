import React, { useState } from "react";
import { Phone, Mail, MapPin } from "lucide-react";

function ContactPage() {
  const [contactPopupOpen,setContactPopupOpen]=useState(false)

  const handleContactSubmit=(e)=>{
e.preventDefault()
 
    setContactPopupOpen(true);
     e.target.reset();
    setTimeout(() => setContactPopupOpen(false), 3000);
  }

  return (
    <section id="contact" className="py-20 bg-zinc-900 min-h-screen">
      <div className="container mx-auto px-6">
        {/* Title */}
        <h1 className="text-4xl font-bold text-center  mb-4">
          Contact Us
        </h1>
        <p className="text-lg  text-center mb-12 max-w-2xl mx-auto">
          Have questions or want to book an appointment? Get in touch with us!
        </p>

        <div className="grid gap-12 md:grid-cols-2 grid-cols-1">
          {/* Contact Form */}
          <div className="bg-zinc-800 shadow-lg rounded-2xl p-8">
            <h2 className="text-2xl font-semibold  mb-6">
              Send us a message
            </h2>
            <form onSubmit={handleContactSubmit} className="space-y-5">
              <div>
                <label className="block text-gray-300 font-medium mb-2">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-pink-500"
                />
              </div>
              <div>
                <label className="block text-gray-300 font-medium mb-2">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-pink-500"
                />
              </div>
              <div>
                <label className="block text-gray-300 font-medium mb-2">
                  Phone
                </label>
                <input
                  type="text"
                  placeholder="Your Phone Number"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-pink-500"
                />
              </div>
              <div>
                <label className="block text-gray-300 font-medium mb-2">
                  Message
                </label>
                <textarea
                  placeholder="Write your message..."
                  rows="4"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-pink-500"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-pink-600 text-white py-3 rounded-lg font-medium hover:bg-pink-700 transition"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info + Map */}
          <div>
            <div className="bg-zinc-800 shadow-lg rounded-2xl p-8 mb-8">
              <h2 className="text-2xl font-semibold  mb-6">
                Get in touch
              </h2>
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-pink-500" />
                  <span>+91 98765 43210</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-pink-500" />
                  <span>info@royalsalon.com</span>
                </li>
                <li className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-pink-500" />
                  <span>123 Beauty Street, Mumbai</span>
                </li>
              </ul>
            </div>

            {/* Google Map Embed */}
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <iframe
                title="Google Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.11609976865!2d72.74109956004878!3d19.082197839725835!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b63a3f3e25ed%3A0xdeb0c4f3bde6f6a5!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1634123456789!5m2!1sen!2sin"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      </div>

      {contactPopupOpen && (
  <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
    {/* Overlay */}
    <div className="absolute inset-0 bg-black/50" />

    {/* Popup Box */}
    <div className="relative bg-gradient-to-r from-pink-400 to-pink-600 text-white rounded-xl p-6 shadow-xl z-10 w-64 sm:w-80 md:w-[28rem] md:h-44 flex flex-col items-center justify-center text-center">
      <h3 className="text-2xl font-bold">Message Sent!</h3>
      <p className="text-lg text-gray-100 mt-3">
        Thank you for reaching out. We’ll get back to you shortly 💌
      </p>
    </div>
  </div>
)}

    </section>
  );
}

export default ContactPage;


