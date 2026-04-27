import { useState } from 'react';
import { Link } from 'wouter';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const toggleDropdown = (name: string) => {
    setOpenDropdown(openDropdown === name ? null : name);
  };

  return (
    <>
      {/* Header */}
      <header className="fixed top-0 left-0 w-full bg-black px-4 py-4 shadow-md z-20">
        <div className="container flex justify-between items-center">
          {/* Logo */}
          <Link href="/">
            <a className="flex items-center gap-4 no-underline">
              <img src="/img/madinah_logo.png" alt="Madinah Food Factory" className="h-20 md:h-28 w-auto object-contain py-2" />
            </a>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-2 items-center">
            <Link href="/">
              <a className="px-3 py-2 rounded-lg text-[#fed975] font-medium text-lg hover:bg-gray-900 hover:text-[#f1d03d] transition-all">
                Home
              </a>
            </Link>
            <Link href="/about">
              <a className="px-3 py-2 rounded-lg text-[#fed975] font-medium text-lg hover:bg-gray-900 hover:text-[#f1d03d] transition-all">
                About
              </a>
            </Link>

            {/* Menu Dropdown */}
            <div className="relative group">
              <button className="px-3 py-2 rounded-lg text-[#fed975] font-medium text-lg hover:bg-gray-900 hover:text-[#f1d03d] transition-all">
                Menu ▾
              </button>
              <div className="absolute left-0 mt-0 w-56 bg-black rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                <Link href="/menu#chefs-special">
                  <a className="block px-5 py-3 text-[#fed975] hover:bg-gray-900 hover:text-[#f1d03d]">Chef's Special</a>
                </Link>
                <Link href="/menu#appetizers">
                  <a className="block px-5 py-3 text-[#fed975] hover:bg-gray-900 hover:text-[#f1d03d]">Appetizers</a>
                </Link>
                <Link href="/menu#desi">
                  <a className="block px-5 py-3 text-[#fed975] hover:bg-gray-900 hover:text-[#f1d03d]">Pakistani Cuisine</a>
                </Link>
                <Link href="/menu#rice">
                  <a className="block px-5 py-3 text-[#fed975] hover:bg-gray-900 hover:text-[#f1d03d]">Biryani & Rice Dishes</a>
                </Link>
                <Link href="/menu#chinese">
                  <a className="block px-5 py-3 text-[#fed975] hover:bg-gray-900 hover:text-[#f1d03d]">Chinese & Pan-Asian</a>
                </Link>
                <Link href="/menu#bbq">
                  <a className="block px-5 py-3 text-[#fed975] hover:bg-gray-900 hover:text-[#f1d03d]">BBQ Grilled Items</a>
                </Link>
                <Link href="/menu#fried">
                  <a className="block px-5 py-3 text-[#fed975] hover:bg-gray-900 hover:text-[#f1d03d]">Fried Snacks</a>
                </Link>
                <Link href="/menu#sweet">
                  <a className="block px-5 py-3 text-[#fed975] hover:bg-gray-900 hover:text-[#f1d03d]">Sweet Dishes</a>
                </Link>
                <Link href="/menu#tea">
                  <a className="block px-5 py-3 text-[#fed975] hover:bg-gray-900 hover:text-[#f1d03d]">Tea & Coffee</a>
                </Link>
                <Link href="/menu#naan">
                  <a className="block px-5 py-3 text-[#fed975] hover:bg-gray-900 hover:text-[#f1d03d]">Naan & Tandori Breads</a>
                </Link>
                <Link href="/menu#salad">
                  <a className="block px-5 py-3 text-[#fed975] hover:bg-gray-900 hover:text-[#f1d03d]">Fresh Salads</a>
                </Link>
                <Link href="/menu#icecream">
                  <a className="block px-5 py-3 text-[#fed975] hover:bg-gray-900 hover:text-[#f1d03d]">Ice Cream & Qulfi</a>
                </Link>
                <Link href="/menu#beverages">
                  <a className="block px-5 py-3 text-[#fed975] hover:bg-gray-900 hover:text-[#f1d03d]">Beverages</a>
                </Link>
              </div>
            </div>

            {/* Services Dropdown */}
            <div className="relative group">
              <button className="px-3 py-2 rounded-lg text-[#fed975] font-medium text-lg hover:bg-gray-900 hover:text-[#f1d03d] transition-all">
                Services ▾
              </button>
              <div className="absolute left-0 mt-0 w-56 bg-black rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                <Link href="/services#wedding">
                  <a className="block px-5 py-3 text-[#fed975] hover:bg-gray-900 hover:text-[#f1d03d]">Wedding Events</a>
                </Link>
                <Link href="/services#corporate">
                  <a className="block px-5 py-3 text-[#fed975] hover:bg-gray-900 hover:text-[#f1d03d]">Corporate Events</a>
                </Link>
                <Link href="/services#family">
                  <a className="block px-5 py-3 text-[#fed975] hover:bg-gray-900 hover:text-[#f1d03d]">Family Events</a>
                </Link>
                <Link href="/services#outdoor">
                  <a className="block px-5 py-3 text-[#fed975] hover:bg-gray-900 hover:text-[#f1d03d]">Outdoor Events</a>
                </Link>
                <Link href="/services#community">
                  <a className="block px-5 py-3 text-[#fed975] hover:bg-gray-900 hover:text-[#f1d03d]">Community Events</a>
                </Link>
                <Link href="/services#islamic">
                  <a className="block px-5 py-3 text-[#fed975] hover:bg-gray-900 hover:text-[#f1d03d]">Islamic Events</a>
                </Link>
              </div>
            </div>

            <Link href="/contact">
              <a className="px-3 py-2 rounded-lg text-[#fed975] font-medium text-lg hover:bg-gray-900 hover:text-[#f1d03d] transition-all">
                Contact
              </a>
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-[#fed975]"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-gray-800 bg-black">
            <Link href="/">
              <a className="block px-4 py-2 text-[#fed975] hover:bg-gray-900">Home</a>
            </Link>
            <Link href="/about">
              <a className="block px-4 py-2 text-[#fed975] hover:bg-gray-900">About</a>
            </Link>
            <button
              onClick={() => toggleDropdown('menu')}
              className="w-full text-left px-4 py-2 text-[#fed975] hover:bg-gray-900"
            >
              Menu ▾
            </button>
            {openDropdown === 'menu' && (
              <div className="pl-4">
                <Link href="/menu#chefs-special">
                  <a className="block px-4 py-2 text-sm text-[#fed975]">Chef's Special</a>
                </Link>
                <Link href="/menu#appetizers">
                  <a className="block px-4 py-2 text-sm text-[#fed975]">Appetizers</a>
                </Link>
              </div>
            )}
            <button
              onClick={() => toggleDropdown('services')}
              className="w-full text-left px-4 py-2 text-[#fed975] hover:bg-gray-900"
            >
              Services ▾
            </button>
            {openDropdown === 'services' && (
              <div className="pl-4">
                <Link href="/services#wedding">
                  <a className="block px-4 py-2 text-sm text-[#fed975]">Wedding Events</a>
                </Link>
                <Link href="/services#corporate">
                  <a className="block px-4 py-2 text-sm text-[#fed975]">Corporate Events</a>
                </Link>
              </div>
            )}
            <Link href="/contact">
              <a className="block px-4 py-2 text-[#fed975] hover:bg-gray-900">Contact</a>
            </Link>
          </nav>
        )}
      </header>

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/923156051186"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-4 right-4 bg-[#38c86d] hover:bg-[#14231a] text-white p-3 rounded-full z-30 transition-all border-2 border-[#caa400] flex items-center justify-center"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="currentColor" viewBox="0 0 16 16">
          <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"/>
        </svg>
      </a>
    </>
  );
}
