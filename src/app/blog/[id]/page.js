// File Path: app/blog/[id]/page.js

import { blogsData } from '@/data/blogs';
import Link from 'next/link';
import { IoArrowBack } from "react-icons/io5";

export default async function BlogDetailPage({ params }) {
  const { id } = await params;
  
  // ID match fix: string to string comparison
  const blog = blogsData.find(b => b.id.toString() === id);

  if (!blog) {
    return (
      <div className="py-40 text-center font-serif bg-[#FFF8F0] min-h-screen">
        <h1 className="text-4xl text-gray-800 mb-4">Blog Not Found</h1>
        <p className="text-gray-500 mb-8">Looking for ID: {id}</p>
        <Link href="/blog" className="bg-pink-600 text-white px-8 py-3 rounded-full uppercase text-xs tracking-widest font-bold">
          Back to Blogs
        </Link>
      </div>
    );
  }

  // Blog ki apni image ko Hero image banayein
  const heroImage = blog.img || "/bag-1.webp"; 
  const remainingHeaderImages = blog.content?.headerImages?.slice(1) || [];

  return (
    <>
   
      <main className="bg-[#FFF8F0] min-h-screen ">
        
        {/* 1. TOP HERO IMAGE */}
        <div className="w-full h-[350px] md:h-[600px] relative overflow-hidden">
          <img 
            src={heroImage} 
            alt={blog.title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/20"></div>
        </div>

        {/* 2. BACK BUTTON SECTION */}
        <div className="max-w-7xl mx-auto px-6 pt-10 mb-6">
          <Link href="/blog" className="inline-flex items-center gap-2 text-pink-600 font-bold uppercase text-[10px] tracking-[0.2em] hover:gap-4 transition-all">
            <IoArrowBack /> BACK TO STORIES
          </Link>
        </div>

        {/* 3. MAIN CONTENT GRID */}
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* LEFT COLUMN: Blog Content */}
          <div className="lg:col-span-2 space-y-10">
            <header className="space-y-6">
               <div className="flex items-center gap-4 text-gray-400 text-[11px] uppercase tracking-[0.3em] font-bold">
                 <span>{blog.location || "India"}</span>
                 <span className="text-pink-200">•</span>
                 <span>{blog.date}</span>
               </div>
               <h1 className="text-3xl md:text-5xl font-serif leading-tight text-gray-900">
                {blog.title}
              </h1>
              <div className="w-20 h-[1px] bg-pink-200"></div>
            </header>

            {/* Content Sections */}
            <div className="space-y-12">
              {blog.content?.sections?.map((section, idx) => (
                <div key={idx} className="space-y-6">
                  {section.type === "image" && (
                    <div className="rounded-2xl overflow-hidden shadow-sm border-8 border-white">
                        <img src={section.src} className="w-full h-auto" alt="Wedding Decor" />
                    </div>
                  )}

                  {section.type === "text" && (
                    <div className="prose prose-lg max-w-none font-light text-gray-700 leading-[1.8] space-y-6">
                      {section.title && <h2 className="text-2xl font-serif text-gray-900 pt-4">{section.title}</h2>}
                      <p className="whitespace-pre-line">{section.text}</p>
                      {section.text2 && <p>{section.text2}</p>}
                    </div>
                  )}

                  {section.type === "about" && (
                    <div className="bg-white p-8 rounded-[30px] shadow-sm flex flex-col md:flex-row gap-8 items-center border border-pink-50">
                      <div className="md:w-1/2 space-y-4">
                        <h2 className="text-xl font-serif uppercase tracking-wider text-pink-600">About PS Decor</h2>
                        <p className="text-gray-600 text-sm leading-relaxed italic">
                          PS Decor (Pradeep Shukla Decor) is a premium wedding planning brand bringing royal aesthetics to modern celebrations across India.
                        </p>
                      </div>
                      <img src={section.src || heroImage} className="md:w-1/2 rounded-xl object-cover h-40 shadow-inner" alt="PS Decor Team" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN: Sticky Enquiry Form */}
          <aside className="lg:col-span-1">
            <div className="sticky top-28 bg-white p-8 rounded-[30px] shadow-xl border border-pink-50">
              <div className="text-center mb-8">
                <h3 className="text-xl font-serif text-gray-800 mb-2">Book Your Date</h3>
                <div className="w-10 h-[2px] bg-pink-500 mx-auto"></div>
              </div>
              
              <form className="space-y-4">
                <input type="text" placeholder="Full Name" className="w-full bg-[#fdfaf7] border-none p-4 rounded-2xl text-sm focus:ring-1 focus:ring-pink-400 outline-none" />
                <input type="email" placeholder="Email Address" className="w-full bg-[#fdfaf7] border-none p-4 rounded-2xl text-sm focus:ring-1 focus:ring-pink-400 outline-none" required />
                <input type="tel" placeholder="Mobile Number" className="w-full bg-[#fdfaf7] border-none p-4 rounded-2xl text-sm focus:ring-1 focus:ring-pink-400 outline-none" required />
                
                <select className="w-full bg-[#fdfaf7] border-none p-4 rounded-2xl text-sm text-gray-500 outline-none">
                  <option>Wedding Planning</option>
                  <option>Decor Only</option>
                  <option>Destination Wedding</option>
                </select>

                <textarea placeholder="Tell us about your dream wedding..." rows="3" className="w-full bg-[#fdfaf7] border-none p-4 rounded-2xl text-sm focus:ring-1 focus:ring-pink-400 outline-none"></textarea>
                
                <button type="submit" className="w-full bg-gray-900 text-white font-bold py-4 rounded-2xl hover:bg-pink-600 transition-all shadow-lg uppercase tracking-widest text-[10px]">
                  Send Enquiry
                </button>
              </form>
            </div>
          </aside>

        </div>
      </main>
  
    </>
  );
}