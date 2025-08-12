import React, { useState } from "react";
import { FaWhatsapp, FaBars, FaTimes } from "react-icons/fa";
import LogoImage from "../image/logo.png";

const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[85%] max-w-6xl flex justify-center">
      <nav
        className="bg-[#e4cfd0]/60 backdrop-blur-md rounded-full px-6 md:px-8 py-4 md:py-6 shadow-lg flex items-center justify-between w-full"
        style={{ fontFamily: "'Baloo 2', cursive" }}
      >
        {/* LEFT MENU */}
        <div className="hidden md:flex gap-10 text-[26px] font-extrabold text-black leading-none pl-6 md:pl-14">
          <a href="#home" className="hover:text-orange-500 scroll-smooth">HOME</a>
          <a href="#about" className="hover:text-orange-500 scroll-smooth">ABOUT</a>
          <a href="#partner" className="hover:text-orange-500 scroll-smooth">PARTNER</a>
        </div>

        {/* LOGO */}
        <div className="flex-shrink-0">
          <img
            src={LogoImage}
            alt="Logo"
            className="h-10 md:h-16 object-contain"
          />
        </div>

        {/* RIGHT MENU */}
        <div className="hidden md:flex gap-10 items-center text-[26px] font-extrabold text-black leading-none pr-6 md:pr-14">
          <a href="#pricelist" className="hover:text-orange-500 scroll-smooth">PRICELIST</a>
          <a href="#contact" className="hover:text-orange-500 scroll-smooth">CONTACT</a>
          <a
            href="https://wa.me/your_number"
            target="_blank"
            rel="noreferrer"
            className="bg-green-500 p-2 rounded-full text-white hover:bg-green-600"
          >
            <FaWhatsapp size={24} />
          </a>
        </div>

        {/* MOBILE TOGGLE */}
        <div className="md:hidden">
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      {isMobileMenuOpen && (
        <div className="mt-2 px-4 py-3 bg-white rounded-xl shadow-md flex flex-col gap-3 text-[18px] font-semibold text-black md:hidden">
          <a href="#home" onClick={() => setIsMobileMenuOpen(false)}>HOME</a>
          <a href="#about" onClick={() => setIsMobileMenuOpen(false)}>ABOUT</a>
          <a href="#partner" onClick={() => setIsMobileMenuOpen(false)}>PARTNER</a>
          <a href="#pricelist" onClick={() => setIsMobileMenuOpen(false)}>PRICELIST</a>
          <a href="#contact" onClick={() => setIsMobileMenuOpen(false)}>CONTACT</a>
          <a
            href="https://wa.me/your_number"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-green-600"
          >
            <FaWhatsapp size={18} /> WhatsApp
          </a>
        </div>
      )}
    </header>
  );
};

export default Header;
