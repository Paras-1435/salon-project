import React from 'react'
import BookAppointment from '../components/BookAppointment'

function About() {
  return (
    <>
    {/* About Section */}
<section className="about py-16 pt-25 bg-zinc-900 text-gray-300">
  <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center gap-12">
    
    {/* Left Image */}
    <div className="about-img md:w-1/2 w-full">
      <img 
        src="images/about.png" 
        alt="About Salon" 
        className="rounded-2xl shadow-lg w-full h-[400px] object-cover"
      />
    </div>

    {/* Right Content */}
    <div className="about-text md:w-1/2 w-full">
      <h2 className="text-4xl font-bold mb-4">About Us</h2>
      <p className="mb-4 text-lg leading-relaxed">
        Established in <span className="font-semibold">2017</span>, Royal Hair & Beauty Salon 
        is a premium destination for women seeking luxury beauty treatments. 
        Our team of professional stylists and makeup artists specialize in 
        <span className="font-medium"> bridal makeup, hair rebonding, and aroma therapy</span>.
      </p>
      <p className="mb-6 text-lg leading-relaxed">
        We believe beauty is not just about appearance—it’s about confidence, 
        care, and luxury. Step into our salon to experience a blend of 
        modern trends with timeless elegance.
      </p>
     <div className="mt-20 md:mt-8">
           <BookAppointment />
         </div>
    </div>

  </div>
</section>

    </>
  )
}

export default About