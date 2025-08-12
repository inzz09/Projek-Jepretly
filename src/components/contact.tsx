import React from "react";
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaWhatsapp } from "react-icons/fa";

const Contact: React.FC = () => {
  return (
    <section id="contact" className="bg-[#fdfcfa] py-24 px-4">
      <div className="max-w-6xl mx-auto text-center">
        {/* Judul & Subtitle */}
        <h2 className="text-4xl md:text-5xl font-extrabold text-neutral-900">CONTACT</h2>
        <p className="text-sm text-gray-500 mt-2">Kami siap membantu Anda — silakan hubungi kami melalui informasi berikut.</p>
        <div className="h-1 w-46 bg-cyan-500 mx-auto mt-4 mb-14" />

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 text-left items-center">

          {/* Map */}
          <div className="rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 h-[350px]">
            <iframe
              title="Google Maps"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.190130482759!2d106.8204984!3d-6.236634599999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3fdbbcf8c8f%3A0x7c10dc8231d3b7a2!2sBlok%20M%20Square!5e0!3m2!1sen!2sid!4v1719212345678!5m2!1sen!2sid"
              width="100%"
              height="100%"
              loading="lazy"
              allowFullScreen
              className="w-full h-full border-0"
            ></iframe>
          </div>

          {/* Info Kontak */}
          <div className="bg-white p-8 rounded-2xl shadow-lg space-y-6 transition-all duration-300">
            <div className="flex items-start gap-4">
              <FaMapMarkerAlt className="text-cyan-500 text-xl mt-1" />
              <div>
                <h4 className="text-base font-semibold text-gray-700">Alamat</h4>
                <p className="text-sm text-gray-600">Jl. Kemaren No. 123, Jakarta Selatan, DKI Jakarta</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <FaEnvelope className="text-cyan-500 text-xl mt-1" />
              <div>
                <h4 className="text-base font-semibold text-gray-700">Email</h4>
                <p className="text-sm text-gray-600">support@jepretly.com</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <FaPhone className="text-cyan-500 text-xl mt-1" />
              <div>
                <h4 className="text-base font-semibold text-gray-700">Telepon</h4>
                <p className="text-sm text-gray-600">+62 812 3456 7890</p>
              </div>
            </div>

            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-3 text-white bg-green-500 hover:bg-green-600 px-5 py-2.5 rounded-full font-semibold text-sm transition"
            >
              <FaWhatsapp className="text-lg" />
              Hubungi via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
