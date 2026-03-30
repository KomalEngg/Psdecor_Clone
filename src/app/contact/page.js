"use client";
import React, { useState } from 'react';
import { IoCall, IoMail, IoLocation, IoCheckmarkCircle } from "react-icons/io5";

export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    
    const formData = new FormData(event.target);

    // Aapki provided key yahan add kar di gayi hai
    formData.append("access_key", "b1fd2dc3-04f8-42b1-82c2-4dd51df2d726");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: json
      });
      
      const result = await response.json();
      if (result.success) {
        setIsSubmitted(true);
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Network error. Please check your connection.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen flex flex-col">
      <section className="relative min-h-[90vh] flex items-center justify-center py-20 px-4">
        {/* Background Image */}
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: "url('/contact_bg.jpg')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        <div className="relative z-10 max-w-6xl w-full bg-white rounded-sm overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          
          {/* LEFT SIDE: Contact Info */}
          <div className="lg:w-1/2 p-10 md:p-16 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-gray-100">
            <span className="text-pink-500 uppercase tracking-[0.3em] text-[10px] font-bold mb-4">Get In Touch</span>
            <h1 className="text-4xl md:text-5xl font-serif text-gray-800 mb-8">Contact Us</h1>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <IoCall className="text-pink-600 mt-1" size={20} />
                <div>
                  <h4 className="font-bold text-gray-800 text-[10px] uppercase tracking-widest">Call Us</h4>
                  <p className="text-pink-600 font-bold">+91 7599208222</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <IoLocation className="text-pink-600 mt-1" size={20} />
                <div>
                  <h4 className="font-bold text-gray-800 text-[10px] uppercase tracking-widest">Registered Office</h4>
                  <p className="text-gray-500 text-xs leading-relaxed max-w-[250px]">
                    Office No.- 2/344, Avas Vikas, Moradabad, Uttar Pradesh, Pincode- 244001
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <IoLocation className="text-pink-600 mt-1" size={20} />
                <div>
                  <h4 className="font-bold text-gray-800 text-[10px] uppercase tracking-widest">Branch Office</h4>
                  <p className="text-gray-500 text-xs leading-relaxed max-w-[250px]">
                    Office No.- A4, First Floor, Khosla Complex, Gagan Vihar Extension, Delhi, 110051
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Form or Success */}
          <div className="lg:w-1/2 bg-[#2D2926] p-10 md:p-16 text-white flex flex-col justify-center min-h-[500px]">
            
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <input type="hidden" name="from_name" value="PS Decor Website Enquiry" />
                
                <div>
                  <label className="block text-[10px] uppercase tracking-widest mb-2 font-bold opacity-80">Name *</label>
                  <input type="text" name="name" required className="w-full bg-transparent border-b border-gray-600 py-2 outline-none focus:border-pink-500 transition placeholder:text-gray-600" placeholder="Your full name" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest mb-2 font-bold opacity-80">Email *</label>
                    <input type="email" name="email" required className="w-full bg-transparent border-b border-gray-600 py-2 outline-none focus:border-pink-500 transition placeholder:text-gray-600" placeholder="Email address" />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest mb-2 font-bold opacity-80">Phone *</label>
                    <input type="tel" name="phone" required className="w-full bg-transparent border-b border-gray-600 py-2 outline-none focus:border-pink-500 transition placeholder:text-gray-600" placeholder="Phone number" />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-widest mb-2 font-bold opacity-80">Message *</label>
                  <textarea name="message" rows="4" required className="w-full bg-transparent border-b border-gray-600 py-2 outline-none focus:border-pink-500 transition resize-none placeholder:text-gray-600" placeholder="Tell us about your event plans..."></textarea>
                </div>

                <div className="pt-6">
                  <button 
                    type="submit" 
                    disabled={loading}
                    className="bg-white text-gray-900 px-10 py-3 text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-pink-600 hover:text-white transition-all duration-300 shadow-xl disabled:bg-gray-500"
                  >
                    {loading ? "Sending..." : "Send Message"}
                  </button>
                </div>
              </form>
            ) : (
              <div className="text-center">
                <IoCheckmarkCircle className="text-pink-500 mx-auto mb-6 animate-bounce" size={70} />
                <h2 className="text-3xl font-serif mb-4">Enquiry Sent!</h2>
                <p className="text-gray-400 text-sm mb-8 leading-relaxed">
                  Thank you for reaching out to PS Decor. We have received your message and our team will contact you shortly.
                </p>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="text-[10px] uppercase tracking-widest border border-gray-600 px-6 py-2 hover:bg-white hover:text-black transition"
                >
                  Send Another Message
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}