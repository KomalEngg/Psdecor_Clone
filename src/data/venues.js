// src/data/venues.js

export const ALL_VENUES = [
  {
    id: 1,
    name: "Taj Corbett Resort & Spa",
    location: "Dhikhuli, Ramnagar, Uttarakhand",
    rating: "4.8",
    reviews: "1,240",
    price: "1,50,000",
    rooms: "64 Rooms",
    capacity: "200 - 800 Guests",
    type: "5 Star Resort",
    city: "Jim Corbett",
    img: "/ven_1.jpg",
    description: "Located in the heart of Jim Corbett National Park, Taj Corbett Resort & Spa offers a legendary experience with riverside views and lush forest surroundings.",
    amenities: ["Riverside View", "Swimming Pool", "Spa & Wellness", "AC Banquet", "Valet Parking"]
  },
  {
    id: 2,
    name: "Aahana The Corbett Wilderness",
    location: "Saweldeh, Ramnagar, Uttarakhand",
    rating: "4.7",
    reviews: "980",
    price: "1,25,000",
    rooms: "48 Rooms",
    capacity: "150 - 500 Guests",
    type: "Luxury Resort",
    city: "Jim Corbett",
    img: "/ven_2.jpg",
    description: "An eco-friendly luxury resort offering a perfect blend of nature and comfort for your grand wedding celebrations.",
    amenities: ["Organic Garden", "Poolside Lawn", "Luxury Suites", "Kids Zone"]
  },
  {
    id: 3,
    name: "Namah Resort",
    location: "Dhikhuli, Jim Corbett, Uttarakhand",
    rating: "4.6",
    reviews: "1,100",
    price: "1,10,000",
    rooms: "50 Rooms",
    capacity: "200 - 600 Guests",
    type: "5 Star Resort",
    city: "Jim Corbett",
    img: "/ven_3.jpg",
    description: "A beautiful upscale resort on the banks of Kosi river, ideal for destination weddings and corporate retreats.",
    amenities: ["River Access", "Large Lawn", "Multi-cuisine Restaurant", "Gym"]
  },
  {
    id: 4,
    name: "Sarangi Resort",
    location: "Jhirna Road, Jim Corbett",
    rating: "4.5",
    reviews: "750",
    price: "85,000",
    rooms: "42 Rooms",
    capacity: "100 - 400 Guests",
    type: "Luxury Resort",
    city: "Jim Corbett",
    img: "/ven_4.jpg",
    description: "Sarangi offers a boutique wedding experience with personalized services and a peaceful forest atmosphere.",
    amenities: ["Forest View", "Open Terrace", "AC Rooms", "In-house Catering"]
  },
  {
    id: 5,
    name: "Lebua Corbett",
    location: "Bhakrakot, Uttarakhand",
    rating: "4.9",
    reviews: "600",
    price: "2,00,000",
    rooms: "44 Rooms",
    capacity: "100 - 300 Guests",
    type: "Luxury Resort",
    city: "Jim Corbett",
    img: "/ven_5.jpg",
    description: "A bespoke luxury destination for those who want an exclusive and private wedding experience in the wild.",
    amenities: ["Private Villas", "Infinity Pool", "Nature Trails", "Bar & Lounge"]
  },
  {
    id: 16,
    name: "Holiday Regency",
    location: "Om Enclave, Moradabad, UP",
    rating: "4.4",
    reviews: "2,500",
    price: "90,000",
    rooms: "80 Rooms",
    capacity: "500 - 2000 Guests",
    type: "5 Star Hotel",
    city: "Moradabad",
    img: "/ven_6.jpg",
    description: "The most premium hotel in Moradabad with massive banquet halls and luxury accommodation for big city weddings.",
    amenities: ["Grand Banquet", "Huge Parking", "Central AC", "Bar", "Elevators"]
  },
  {
    id: 20,
    name: "Ganga Kinare",
    location: "Virbhadra Road, Rishikesh",
    rating: "4.7",
    reviews: "1,400",
    price: "1,30,000",
    rooms: "38 Rooms",
    capacity: "50 - 250 Guests",
    type: "Boutique Resort",
    city: "Rishikesh",
    img: "/ven_7.jpg",
    description: "A riverside boutique hotel offering a spiritual and serene environment for intimate weddings by the Ganges.",
    amenities: ["Ganga View", "Yoga Deck", "Private Ghat", "Vegetarian Food"]
  },
  {
    id: 31,
    name: "JW Marriott Walnut Grove",
    location: "Mussoorie, Uttarakhand",
    rating: "4.9",
    reviews: "3,200",
    price: "3,50,000",
    rooms: "115 Rooms",
    capacity: "100 - 500 Guests",
    type: "Luxury Hotel",
    city: "Mussoorie",
    img: "/ven_8.jpg",
    description: "Experience the pinnacle of luxury in the hills. Perfect for high-end destination weddings with a Himalayan backdrop.",
    amenities: ["Himalayan View", "Heated Pool", "Luxury Spa", "Indoor Games", "Grand Ballroom"]
  }
];

// Helper Function: Agar aapko 40 cards pure karne hain toh baki IDs generate karne ke liye
const generateRemaining = () => {
  const remaining = [];
  const existingIds = ALL_VENUES.map(v => v.id);
  
  for (let i = 1; i <= 40; i++) {
    if (!existingIds.includes(i)) {
      remaining.push({
        id: i,
        name: `Venue ${i}: Luxury Property`,
        location: i % 2 === 0 ? "Jim Corbett, UK" : "Moradabad, UP",
        rating: (4.0 + Math.random()).toFixed(1),
        reviews: Math.floor(Math.random() * 1000),
        price: (50000 + (Math.random() * 50000)).toFixed(0),
        rooms: `${20 + i} Rooms`,
        capacity: "100 - 500 Guests",
        type: i % 3 === 0 ? "Heritage Hotel" : "Resort",
        city: i % 2 === 0 ? "Jim Corbett" : "Moradabad",
        img: `/ven_${(i % 12) + 1}.jpg`,
        description: "A beautiful venue equipped with all modern facilities to make your wedding day special and hassle-free.",
        amenities: ["AC Rooms", "Parking", "Catering"]
      });
    }
  }
  return remaining;
};

export const FINAL_VENUES = [...ALL_VENUES, ...generateRemaining()].sort((a, b) => a.id - b.id);