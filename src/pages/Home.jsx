import React from 'react'
import About from './About'
import WhyChooseUs from './WhyChoosUs'
import Team from './Team'
import Review from './Review'
import BookAppointment from "../components/BookAppointment";

function Home() {
  return (
  
    <>


<div className="hero-con relative flex flex-col md:flex-row h-[100vh] w-full">
  {/* Left side */}
  <div className="hero-left w-full md:w-1/2 h-1/2 md:h-full">
    <div className="img w-full h-full overflow-hidden">
      <img
        className="w-full h-full object-cover"
        src="images/hero1.png"
        alt=""
      />
    </div>
  </div>

  {/* Right side */}
  <div className="hero-right w-full md:w-1/2 h-1/2 md:h-full">
    <div className="img w-full h-full overflow-hidden">
      <img
        className="w-full h-full object-cover"
        src="images/hero.png"
        alt=""
      />
    </div>
  </div>

  {/* Black transparent overlay */}
  <div className="absolute inset-0 bg-black/50"></div>

  {/* Title content */}
  <div className="title absolute inset-0 flex flex-col items-center justify-center text-center text-white p-6">
    <h1 className="text-4xl md:text-6xl font-bold">
      Royal Luxury Beauty Salon
    </h1>
    <h3 className="text-2xl md:text-3xl mt-4 md:mt-5">
      Crafting Beauty with a Touch of Luxury
    </h3>
    <p className="mt-3 md:mt-4 text-lg md:text-xl max-w-3xl">
      Premium beauty salon offering bridal makeup, hair rebonding, and aroma
      therapy treatments for women.
    </p>

    {/* Book Appointment Button */}
    <div className="mt-20 md:mt-8">
      <BookAppointment />
    </div>
  </div>
</div>


<WhyChooseUs />
<Team/>
<Review/>
 
    </>
  )
}

export default Home