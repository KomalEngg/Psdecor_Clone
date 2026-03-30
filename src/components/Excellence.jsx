"use client";

export default function Excellence() {
  const team = [
    {
      id: 1,
      name: "Creative Director",
      desc: "Leads the design vision, ensuring every event reflects creativity, elegance, and unique storytelling.",
      img: "/excellence_2.jpg",
    },
    {
      id: 2,
      name: "Event Manager",
      desc: "Handles planning and execution with precision, delivering seamless and stress-free celebrations.",
      img: "/excellence_1.jpg",
    },
    {
      id: 3,
      name: "Production Head",
      desc: "Oversees production and logistics, ensuring timely setup and flawless event delivery.",
      img: "/excellence_3.jpg",
    },
  ];

  return (
    <>
      {/* WHY CHOOSE US */}
      <section className="py-16 bg-[#fff1e0]">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Why Choose Us
          </h2>

          <p className="text-gray-700 leading-relaxed text-justify">
            PS Decor is a trusted name in wedding décor, corporate events, and luxury celebrations, known for blending creativity, precision, and certified quality. With ISO 9001:2015 certification, award-winning designs, and recognition from leading industry platforms, we ensure that every event is unique, elegant, and stress-free.
            <br /><br />
            Our experienced team delivers on-time execution, transparent processes, and innovative décor concepts tailored to your needs. Trusted by top venues, brands, and clients across India, PS Decor stands for excellence, reliability, and unforgettable experiences.
            <br /><br />
            Choose us for decor solutions that combine artistry with professionalism—making every celebration truly remarkable.
          </p>
        </div>
      </section>

      {/* OUR TEAM */}
      <section className="py-16 bg-[#fff1e0]">
        <div className="max-w-6xl mx-auto px-6 text-center">

          <h2 className="text-3xl md:text-4xl font-bold mb-12">
            Our Team
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
            {team.map((member) => (
              <div
                key={member.id}
                className="group bg-[#fafafa] rounded-xl overflow-hidden shadow hover:shadow-xl transition"
              >
                <div className="overflow-hidden">
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-full h-80 object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>

                <div className="p-6">
                  <h3 className="font-semibold text-lg mb-2">
                    {member.name}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {member.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
    </>
  );
}