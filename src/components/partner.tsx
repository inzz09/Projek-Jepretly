import React from "react";
import partner1 from "../image/laura.jpeg";
import partner2 from "../image/scentsy.jpg";
import partner3 from "../image/icon.jpg";

const Partner: React.FC = () => {
  const partners = [partner1, partner2, partner3];

  return (
    <section id="partner" className="w-full bg-[#f5f3f1] py-24 px-6">
      <div className="max-w-5xl mx-auto text-center">
        {/* Judul */}
        <h2 className="text-4xl md:text-5xl font-extrabold text-neutral-900">
          PARTNER
        </h2>
        <div className="h-1 w-24 bg-cyan-500 mx-auto mt-2 mb-12 rounded-full" />

        {/* Grid Logo Partner */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
          {partners.map((img, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-6 flex items-center justify-center aspect-square w-full"
            >
              <img
                src={img}
                alt={`Partner ${idx + 1}`}
                className="object-contain max-h-[160px] w-auto"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partner;
