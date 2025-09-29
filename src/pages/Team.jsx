import React from "react";

function Team() {
  const teamMembers = [
    {
      name: "Shanaz Begum",
      role: "Founder & Bridal Expert",
      img: "images/team1.png",
    },
    {
      name: "Aisha Khan",
      role: "Senior Hair Stylist",
      img: "images/team2.png",
    },
    {
      name: "Nisha Patel",
      role: "Makeup Artist",
      img: "images/team3.jpg",
    },
    {
      name: "Riya Sharma",
      role: "Skin & Spa Specialist",
      img: "images/team4.png",
    },
  ];

  return (
    <section id="team" className="py-8 bg-zinc-900">
      <div className="container mx-auto px-6 text-center">
        {/* Section Title */}
        <h2 className="text-4xl font-bold  mb-4">Meet Our Experts</h2>
        <p className="text-lg  mb-12 max-w-2xl mx-auto">
          Our talented and passionate team ensures you get the luxury experience you deserve.
        </p>

        {/* Team Grid */}
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4 grid-cols-1">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="bg-zinc-800 rounded-2xl shadow-gray-600 shadow-lg hover:shadow-2xl transition overflow-hidden"
            >
              {/* Image */}
              <img
                src={member.img}
                alt={member.name}
                className="w-full h-64 object-cover"
              />
              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold">{member.name}</h3>
                <p className="text-pink-600 font-medium">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Team;
