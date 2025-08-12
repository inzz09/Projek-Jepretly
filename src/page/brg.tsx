import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { products } from "../data/brg";
import Header from "../components/header";
import Footer from "../components/footer";

const ProductDetail: React.FC = () => {
  const { id } = useParams();
  const index = parseInt(id ?? "-1", 10);
  const product = products[index];

  const [selectedImage, setSelectedImage] = useState(product?.image);
  const navigate = useNavigate();

  if (!product) {
    return (
      <>
        <Header />
        <div className="text-center text-red-500 py-24 text-xl">
          Produk tidak ditemukan.
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <section className="w-full bg-[#fdfcfa] py-16 px-6 mt-28">
        <div className="max-w-5xl mx-auto bg-white shadow-lg rounded-xl overflow-hidden grid md:grid-cols-2 gap-10 p-8">
          {/* Gambar dan Galeri */}
          <div>
            <div className="w-full h-[300px] mb-6 border rounded-lg overflow-hidden flex items-center justify-center bg-gray-50">
              <img
                src={selectedImage}
                alt={product.name}
                className="max-h-full object-contain"
              />
            </div>

            {/* Gallery Thumbnails */}
            <div className="grid grid-cols-4 gap-3">
              {[product.image, ...(product.gallery || [])].map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`border rounded-md overflow-hidden focus:outline-none ring-offset-2 transition-transform hover:scale-105 ${
                    selectedImage === img ? "ring-2 ring-cyan-600" : ""
                  }`}
                >
                  <img
                    src={img}
                    alt={`Thumbnail ${idx}`}
                    className="object-cover h-20 w-full"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Detail Produk */}
          <div className="flex flex-col justify-center space-y-5">
            <div>
              <p className="text-sm text-gray-500 uppercase">{product.title}</p>
              <h2 className="text-2xl font-bold text-neutral-800">
                {product.name}
              </h2>
              <p className="text-lg font-semibold text-orange-600">
                {product.price}
              </p>
            </div>

            <div>
              <h4 className="font-medium text-gray-700 mb-2">Include:</h4>
              <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                {product.include.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>

            <button className="mt-4 w-fit bg-cyan-600 hover:bg-cyan-700 text-white font-semibold px-6 py-2 rounded-lg transition">
              Sewa Sekarang
            </button>
            <button
              onClick={() => navigate("/")}
              className="w-fit mt-2 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold px-6 py-2 rounded-lg transition"
            >
              ← Kembali ke Pricelist
            </button>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default ProductDetail;
