import { Link } from 'wouter';
import { MessageCircle, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      {/* Main Footer Section */}
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Logo and Description */}
          <div className="flex flex-col items-center md:items-start">
            <Link href="/">
              <a className="mb-4">
                <img src="/img/madinah_logo.png" alt="Madinah Food Factory" className="h-20 md:h-28 w-auto object-contain" />
              </a>
            </Link>
            <p className="text-white text-sm mt-2 text-center md:text-left">
              Delivering exceptional taste and flawless service, our catering team ensures every occasion becomes a memorable celebration.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-[#fed975] font-bold text-lg mb-4">Contact Info</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center bg-[#fed975] rounded-full text-black">
                  <Phone size={20} />
                </div>
                <span className="text-white text-base">+92 315 6051186</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center bg-[#fed975] rounded-full text-black">
                  <Mail size={20} />
                </div>
                <span className="text-white text-base">info@madinahfoodfactory.com</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center bg-[#fed975] rounded-full text-black">
                  <MapPin size={20} />
                </div>
                <span className="text-white text-base">Karachi, Pakistan</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[#fed975] font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/">
                  <a className="text-white hover:text-[#f1d03d] transition-all">Home</a>
                </Link>
              </li>
              <li>
                <Link href="/about">
                  <a className="text-white hover:text-[#f1d03d] transition-all">About</a>
                </Link>
              </li>
              <li>
                <Link href="/menu">
                  <a className="text-white hover:text-[#f1d03d] transition-all">Menu</a>
                </Link>
              </li>
              <li>
                <Link href="/services">
                  <a className="text-white hover:text-[#f1d03d] transition-all">Services</a>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <a className="text-white hover:text-[#f1d03d] transition-all">Contact</a>
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-[#fed975] font-bold text-lg mb-4">Follow Us</h3>
            <div className="flex gap-4 flex-wrap">
              <a
                href="https://wa.me/923156051186"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#fed975] text-black p-3 rounded-full hover:bg-gray-800 hover:text-white transition-all"
              >
                <MessageCircle size={24} />
              </a>
              <a
                href="https://www.tiktok.com/@zahidshony?_r=1&_t=ZS-95rkxXbDXaz"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#fed975] text-black p-3 rounded-full hover:bg-gray-800 hover:text-white transition-all"
              >
                <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 448 512" height="24" width="24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M448,209.91a210.06,210.06,0,0,1-122.77-39.25V349.38A162.55,162.55,0,1,1,185,188.31V278.2a74.62,74.62,0,1,0,52.23,71.18V0l88,0a121.18,121.18,0,0,0,1.86,22.17h0A122.18,122.18,0,0,0,381,102.39a121.43,121.43,0,0,0,67,20.14Z"></path>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="bg-[#111111] py-6">
        <div className="container text-center">
          <p className="text-gray-400 text-lg">
            &copy; 2024 Madinah Food Factory. All rights reserved. | Delivering exceptional taste and flawless service.
          </p>
        </div>
      </div>
    </footer>
  );
}
