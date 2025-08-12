import React from "react";
import bannerImage from "../image/banner.jpg";

const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen bg-cover bg-center flex items-center justify-center text-center px-4"
      style={{
        backgroundImage: `url(${bannerImage})`,
        fontFamily: "'Baloo 2', cursive",
      }}
    >
      {/* Overlay Gelap */}
      <div className="absolute inset-0 bg-black/40 z-0" />

      {/* Konten */}
      <div className="relative z-10 text-white max-w-3xl space-y-5">
        <h1 className="text-5xl md:text-6xl font-extrabold leading-snug text-white">
          Jepret Momen Tanpa Batas
        </h1>
        <p className="text-lg md:text-xl font-medium text-white">
          Sewa Kamera dan Alat Multimedia Berkualitas, <br className="hidden sm:block" />
          Harga Bersahabat.
        </p>
        <a
          href="#pricelist"
          className="inline-block bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded font-semibold text-sm shadow-md transition"
        >
          PRICELIST
        </a>
      </div>
    </section>
  );
};

export default Hero;
