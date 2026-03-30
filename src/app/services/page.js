import Image from 'next/image';
import Link from 'next/link'; // 1. Link import karein

const ServicesSection = () => {
  const services = [
    { title: "Wedding & Event Decorations", img: "/s1.jpg", href: "/services/wedding_planning" },
    { title: "Luxury Wedding Décor & Styling", img: "/s2.jpg", href: "/services/luxury-wedding" },
    { title: "Destination Weddings", img: "/s3.jpg", href: "/services/destination-weddings" },
    { title: "Wedding Venue Booking", img: "/s4.jpg", href: "/services/wedding_venue" },
    { title: "Wedding Planning & Management", img: "/s5.jpg", href: "/services/wedding_planning" },
    { title: "Invitations & Wedding Stationery", img: "/s6.jpg", href: "/services/invitation_&_wedding" },
    { title: "Hospitality & Guest Services", img: "/s7.jpg", href: "/services/hospitality_&_guest" },
    { title: "Entertainment & Artist Management", img: "/s8.jpg", href: "/services/special-effects" },
    { title: "Catering & Food Experiences", img: "/s9.jpg", href: "/services/catering" },
    { title: "Photography & Cinematic Films", img: "/s10.jpg", href: "/services/photography" },
    { title: "Special Effects & Unique Experiences", img: "/s11.jpg", href: "/services/special-effects" },
  ];

  return (
    <section className="bg-[#FFF5E9] py-20 px-6">
      <div className="max-w-6xl mx-auto text-center">
        {/* Heading Section */}
        <h2 className="text-3xl md:text-4xl font-serif text-gray-800 tracking-widest uppercase mb-2">
          Our Services
        </h2>
        <div className="flex justify-center items-center gap-2 mb-4">
          <div className="h-[1px] w-12 bg-pink-300"></div>
          <span className="text-pink-400">❤</span>
          <div className="h-[1px] w-12 bg-pink-300"></div>
        </div>
        
        <p className="max-w-3xl mx-auto text-pink-600 text-xs md:text-sm font-medium leading-relaxed mb-12">
          At PS Decor, we specialize in creating extraordinary wedding and event experiences...
        </p>

        {/* Services Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {services.map((service, index) => (
            // 2. Pure card ko Link se wrap karein
            <Link 
              href={service.href} 
              key={index} 
              className="relative group h-64 md:h-72 overflow-hidden rounded-xl shadow-md cursor-pointer block"
            >
              <Image
                src={service.img}
                alt={service.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300"></div>
              
              {/* Text Overlay */}
              <div className="absolute inset-0 flex items-center justify-center p-4">
                <h3 className="text-white font-serif text-xs md:text-sm uppercase tracking-wider text-center leading-tight">
                  {service.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;