import React from "react";
import { useNavigate } from "react-router-dom";
import { products } from "../data/brg";

const Pricelist: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section id="pricelist" className="bg-[#fdfcfa] py-20 px-4">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-4xl font-extrabold text-neutral-900">PRICELIST</h2>
        <div className="h-1 w-36 bg-cyan-500 mx-auto mt-2 mb-12" />

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          {products.map(({ image, title, name, price }, index) => (
            <div
              key={index}
              onClick={() => navigate(`/page/brg/${index}`)}
              className="cursor-pointer bg-white rounded-xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 overflow-hidden"
            >
              <div className="h-[220px] flex items-center justify-center bg-white p-4 transition-transform duration-300 hover:scale-105">
                <img src={image} alt={name} className="object-contain h-full" />
              </div>
              <div className="px-6 py-5 text-left space-y-1 border-t">
                <p className="text-sm text-gray-500">{title}</p>
                <h4 className="text-lg font-semibold text-gray-800">{name}</h4>
                <p className="text-sm font-bold text-orange-600">{price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricelist;
