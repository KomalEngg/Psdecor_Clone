"use client";
import Image from "next/image";
import Link from "next/link";
import { blogsData } from "@/data/blogs"; 

export default function BlogSection() {
  // Slice(0, 3) se sirf 1st, 2nd aur 3rd blog dikhega
  const homeBlogs = blogsData.slice(0, 3);

  return (
    <section className="bg-[#fffcf8] py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-center text-4xl font-serif text-gray-800 mb-12 uppercase">Our Stories</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {homeBlogs.map((item) => (
            <Link href={`/blog/${item.id}`} key={item.id} className="group">
              <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all h-full flex flex-col">
                <div className="relative h-64 overflow-hidden">
                  <Image src={item.img} alt={item.title} fill className="object-cover group-hover:scale-110 transition duration-700" />
                </div>
                <div className="p-6 text-center flex-grow">
                  <p className="text-[#d4a373] text-[10px] tracking-[3px] uppercase mb-2 font-bold">{item.location} • {item.date}</p>
                  <h3 className="font-serif text-lg mb-4 text-gray-900 leading-tight">{item.title}</h3>
                  <div className="w-8 h-[1px] bg-pink-200 mx-auto mb-4"></div>
                  <span className="text-xs font-bold tracking-widest text-gray-800 border-b border-pink-300 pb-1 group-hover:text-pink-500 transition">READ MORE</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View All Button - Jo Full Blog Page par le jayega */}
        <div className="text-center mt-12">
          <Link href="/blog" className="border border-pink-600 text-pink-600 px-10 py-3 rounded-full text-xs font-bold tracking-widest hover:bg-pink-600 hover:text-white transition-all uppercase">
            View All Blogs
          </Link>
        </div>
      </div>
    </section>
  );
}