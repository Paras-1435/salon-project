import React from "react";
import { Star, Scissors, Sparkles, Heart } from "lucide-react"; // using lucide-react icons

function WhyChooseUs() {
  const uspData = [
    {
      icon: <Scissors className="w-10 h-10 text-pink-600" />,
      title: "Expert Stylists",
      desc: "Our experienced professionals bring creativity, skill, and passion to every service.",
    },
    {
      icon: <Sparkles className="w-10 h-10 text-pink-600" />,
      title: "Premium Products",
      desc: "We use only high-quality, luxury beauty products for the best results.",
    },
    {
      icon: <Star className="w-10 h-10 text-pink-600" />,
      title: "7+ Years Experience",
      desc: "Trusted by clients since 2017, delivering excellence and satisfaction every time.",
    },
    {
      icon: <Heart className="w-10 h-10 text-pink-600" />,
      title: "Personalized Care",
      desc: "Every service is tailored to your needs, ensuring a relaxing and unique experience.",
    },
  ];

  return (
    <section   className="why-us bg-zinc-900 py-15">
      <div className="container mx-auto px-6 text-center">
        {/* Title */}
        <h2 className="text-4xl font-bold  mb-4">Why Choose Us</h2>
        <p className="text-lg  mb-12 max-w-2xl mx-auto">
          Discover what makes Royal Hair & Beauty Salon the perfect choice for
          your beauty needs.
        </p>

        {/* USP Grid */}
        <div className="grid gap-8 md:grid-cols-4 sm:grid-cols-2 grid-cols-1">
          {uspData.map((usp, index) => (
            <div
              key={index}
              className="bg-zinc-800 p-8 rounded-2xl shadow-gray-600 shadow-xs hover:shadow-lg transition flex flex-col items-center text-center"
            >
              {/* Icon */}
              <div className="mb-4">{usp.icon}</div>
              {/* Title */}
              <h3 className="text-xl font-semibold mb-2">{usp.title}</h3>
              {/* Description */}
              <p className="text-gray-300 text-sm">{usp.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
