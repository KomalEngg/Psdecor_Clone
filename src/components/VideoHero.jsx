"use client";

import { useRef, useState } from "react";

export default function VideoHero() {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const toggleVideo = () => {
    if (!videoRef.current) return;

    if (playing) {
      videoRef.current.pause();
      setPlaying(false);
    } else {
      videoRef.current.play();
      setPlaying(true);
    }
  };

  return (
    <section className="relative w-full h-[70vh] md:h-[85vh] overflow-hidden">

      {/* Video */}
      <video
        ref={videoRef}
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover"
      >
        <source src="/vdo1.mp4" type="video/mp4" />
      </video>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 text-white">

        <h1 className="text-3xl md:text-5xl font-bold mb-3">
          Latest Wedding Video
        </h1>

        <p className="text-sm md:text-lg opacity-90 mb-6">
          Discover the magic behind our latest celebration of love
        </p>

        {/* Play Pause Button */}
        <button
          onClick={toggleVideo}
          className="px-6 py-3 rounded-full bg-[#d4af37] hover:scale-105 transition"
        >
          {playing ? "Pause Video" : "Play Video"}
        </button>

      </div>
    </section>
  );
}