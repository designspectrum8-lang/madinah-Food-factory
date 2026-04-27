import { useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function MenuView() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const pages = [
    "/img/menu/page-1.jpg",
    "/img/menu/page-2.jpg",
    "/img/menu/page-3.jpg",
    "/img/menu/page-4.jpg",
    "/img/menu/page-5.jpg"
  ];

  return (
    <div className="min-h-screen bg-[#000000]">
      <div className="container py-12">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-serif text-[#ffda91] mb-4">Complete Menu</h1>
            <p className="text-white/80 text-lg">Swipe or scroll to view all pages of our signature menu.</p>
          </div>
          
          <div className="flex flex-col items-center gap-4">
            {pages.map((page, index) => (
              <div key={index} className="w-full bg-white rounded-lg shadow-2xl overflow-hidden border-4 border-[#caa400]">
                <img 
                  src={page} 
                  alt={`Menu Page ${index + 1}`} 
                  className="w-full h-auto object-contain"
                  loading="lazy"
                />
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <a 
              href="/menu" 
              className="inline-block bg-[#caa400] text-black px-8 py-3 rounded-md font-semibold hover:bg-[#e7b719] transition-all"
            >
              Back to Menu
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
