import React from "react";
import { FaInstagram, FaWhatsapp, FaEnvelope } from "react-icons/fa";

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#f5f3f1] text-neutral-800 pt-16 pb-8 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 text-sm">
        
        {/* Kolom 1: Logo + Slogan */}
        <div>
          <h3 className="text-2xl font-bold mb-2">Jepretly</h3>
          <p className="text-gray-600 leading-relaxed">
            Jepret momen tanpa batas. Platform rental kamera & multimedia untuk para kreator sejati.
          </p>
        </div>

        {/* Kolom 2: Navigasi */}
        <div>
          <h4 className="font-semibold mb-3">Navigasi</h4>
          <ul className="space-y-2 text-gray-700">
            <li><a href="#home" className="hover:text-cyan-600 transition">Home</a></li>
            <li><a href="#about" className="hover:text-cyan-600 transition">About</a></li>
            <li><a href="#pricelist" className="hover:text-cyan-600 transition">Pricelist</a></li>
            <li><a href="#contact" className="hover:text-cyan-600 transition">Contact</a></li>
          </ul>
        </div>

        {/* Kolom 3: Kontak & Sosial */}
        <div>
          <h4 className="font-semibold mb-3">Hubungi Kami</h4>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-center gap-2">
              <FaEnvelope className="text-cyan-500" />
              support@jepretly.com
            </li>
            <li className="flex items-center gap-2">
              <FaWhatsapp className="text-green-500" />
              +62 812 3456 7890
            </li>
            <li className="flex items-center gap-2">
              <FaInstagram className="text-pink-500" />
              @jepretly
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="mt-12 text-center text-xs text-gray-500">
        &copy; {new Date().getFullYear()} Jepretly. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
