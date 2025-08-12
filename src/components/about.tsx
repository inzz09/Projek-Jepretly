import React from "react";
import logoImage from "../image/logo.png"; // Pastikan file ini ada

const About: React.FC = () => {
  return (
    <section
      id="about"
      className="w-full bg-[#f5f3f1] py-32 px-6"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-center gap-16">
        
        {/* Kolom Kiri: Teks */}
        <div className="max-w-2xl flex flex-col justify-center h-full">
          <div className="flex flex-col justify-center text-center md:text-right">
            {/* Judul */}
            <h2 className="text-6xl md:text-7xl font-extrabold text-neutral-900">
              Jepretly
            </h2>
            <div className="h-2 w-62 bg-cyan-500 md:ml-auto mt-3 mb-10 "></div>

            {/* Paragraf */}
            <p className="text-2xl md:text-3xl text-neutral-700 leading-relaxed">
              Kami bukan sekadar tempat rental alat film, <br />
              foto, atau konten. Kami hadir untuk <br />
              mendukung Anda — para kreator, fotografer, <br />
              dan videografer — menjadi pusat dari setiap <br />
              produksi, baik skala kecil maupun proyek <br />
              besar.
            </p>
          </div>
        </div>

        {/* Kolom Kanan: Logo */}
        <div className="flex-shrink-0">
          <img
            src={logoImage}
            alt="Jepretly Logo"
            className="w-[400px] md:w-[480px] object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default About;
