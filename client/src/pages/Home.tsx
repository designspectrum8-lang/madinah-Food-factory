import { useState, useRef, useEffect } from 'react';
import { Link } from 'wouter';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  const dishes = [
    { id: 1, name: 'White Biryani', image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663484261127/LAdUHpyqhwmSyJsFVAFYgd/white-biryani-Dba6Z3rY8J6r2c2qBUhDdd.webp' },
    { id: 2, name: 'Mutton Kunna', image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663484261127/LAdUHpyqhwmSyJsFVAFYgd/mutton-kunna-mZewFWpGhpyLTg89pxFztR.webp' },
    { id: 3, name: 'Beef Qorma', image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663484261127/LAdUHpyqhwmSyJsFVAFYgd/beef-qorma-hP8DEZXTU4F4hfrGWves6T.webp' },
    { id: 4, name: 'Beef Biryani', image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663484261127/LAdUHpyqhwmSyJsFVAFYgd/beef-biryani-L3mWytzTnysGqi8CawKEEU.webp' },
    { id: 5, name: 'Chicken Tikka', image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663484261127/LAdUHpyqhwmSyJsFVAFYgd/chicken-tikka-9M9if3S7LCJosfUDSsgqiP.webp' },
    { id: 6, name: 'Loki Ka Halwa', image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663484261127/LAdUHpyqhwmSyJsFVAFYgd/loki-ka-halwa-8AdPwSYvcVoReWMqSaYvbh.webp' },
  ];

  const handlePrev = () => {
    const isMobile = window.innerWidth < 768;
    const maxSlide = isMobile ? dishes.length - 1 : dishes.length - 3;
    setCurrentSlide((prev) => (prev === 0 ? maxSlide : prev - 1));
  };

  const handleNext = () => {
    const isMobile = window.innerWidth < 768;
    const maxSlide = isMobile ? dishes.length - 1 : dishes.length - 3;
    setCurrentSlide((prev) => (prev === maxSlide ? 0 : prev + 1));
  };

  useEffect(() => {
    if (trackRef.current) {
      const isMobile = window.innerWidth < 768;
      const itemWidth = isMobile ? 100 : (100 / 3 + 2.5);
      const offset = currentSlide * itemWidth;
      trackRef.current.style.transform = `translateX(-${offset}%)`;
    }
  }, [currentSlide]);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="h-screen bg-cover bg-center flex items-center justify-center text-center relative"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('https://i.pinimg.com/1200x/2f/12/95/2f12954240bcf80e9c02f5deb671000f.jpg')`,
          backgroundAttachment: 'fixed',
        }}
      >
        <div className="max-w-4xl px-4">
          <h1 className="text-4xl md:text-8xl font-serif text-white mb-6 leading-tight">
            Your trusted catering solution for tasty and memorable meals!
          </h1>
          <Link href="/menu">
            <a className="inline-block bg-[#000000] text-white px-8 py-4 rounded-lg text-2xl font-semibold border-2 border-[#caa400] hover:bg-[#000000] transition-all">
              Explore Our Menu →
            </a>
          </Link>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-[#f6f2e9]">
        <div className="container">
          <h2 className="text-4xl md:text-7xl font-serif text-[#8a6a00] text-center mb-12">
            Making Your Occasions Special!
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Wedding Events */}
            <div className="bg-[#efe3c9] rounded-2xl p-8 text-center hover:shadow-lg transition-all">
              <div className="w-full h-64 bg-gray-300 rounded-lg mb-6 overflow-hidden">
                <img
                  src="https://i.pinimg.com/1200x/24/01/7a/24017aa410f6e917d48247da2459850e.jpg"
                  alt="Wedding Events"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-3xl font-serif text-[#6a4d00] mb-3">Wedding Events</h3>
              <p className="text-[#6a4d00] text-base">
                Premium catering for Barat, Walima, Mehndi and engagement functions with elegant presentation.
              </p>
            </div>

            {/* Corporate Events */}
            <div className="bg-[#efe3c9] rounded-2xl p-8 text-center hover:shadow-lg transition-all">
              <div className="w-full h-64 bg-gray-300 rounded-lg mb-6 overflow-hidden">
                <img
                  src="https://i.pinimg.com/736x/99/91/c2/9991c20d1b47768922bcf8bd0e3c3acf.jpg"
                  alt="Corporate Events"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-3xl font-serif text-[#6a4d00] mb-3">Corporate Events</h3>
              <p className="text-[#6a4d00] text-base">
                Professional catering for meetings, seminars, office lunches and corporate gatherings with timely service and quality food.
              </p>
            </div>

            {/* Family Events */}
            <div className="bg-[#efe3c9] rounded-2xl p-8 text-center hover:shadow-lg transition-all">
              <div className="w-full h-64 bg-gray-300 rounded-lg mb-6 overflow-hidden">
                <img
                  src="https://i.pinimg.com/736x/fe/69/84/fe6984f666e8f2018d4f12969ff41d13.jpg"
                  alt="Family Events"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-3xl font-serif text-[#6a4d00] mb-3">Family Events</h3>
              <p className="text-[#6a4d00] text-base">
                Delicious food and smooth service for birthdays, anniversaries, house parties and all personal celebrations.
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link href="/services">
              <a className="inline-block bg-[#000000] text-white px-8 py-4 rounded-lg text-xl font-semibold border-2 border-[#caa400] hover:bg-[#000000] transition-all">
                View More Services and Details
              </a>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-[#000000]">
        <div className="container">
          <h2 className="text-4xl md:text-7xl font-serif text-[#ffda91] text-center mb-12">
            Why Choose Us?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* On-Time Service */}
            <div className="bg-[#0e3b1c] border-2 border-[#fed975] rounded-2xl p-4 text-center hover:shadow-lg transition-all">
              <div className="w-full h-56 md:h-64 rounded-xl overflow-hidden mb-4 border border-[#fed975]">
                <img src="/img/why-choose-us/on-time.jpg" alt="On-Time Service" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-2xl font-serif text-white mb-3">On-Time Service</h3>
              <p className="text-[#fae273] text-sm">We deliver and serve everything right on schedule.</p>
            </div>

            {/* Professional Staff */}
            <div className="bg-[#0e3b1c] border-2 border-[#fed975] rounded-2xl p-4 text-center hover:shadow-lg transition-all">
              <div className="w-full h-56 md:h-64 rounded-xl overflow-hidden mb-4 border border-[#fed975]">
                <img src="/img/why-choose-us/staff.jpg" alt="Professional Staff" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-2xl font-serif text-white mb-3">Professional Staff</h3>
              <p className="text-[#fae273] text-sm">Our experienced team ensures smooth and pleasant service.</p>
            </div>

            {/* Fresh Ingredients */}
            <div className="bg-[#0e3b1c] border-2 border-[#fed975] rounded-2xl p-4 text-center hover:shadow-lg transition-all">
              <div className="w-full h-56 md:h-64 rounded-xl overflow-hidden mb-4 border border-[#fed975]">
                <img src="/img/why-choose-us/ingredients.jpg" alt="Fresh Ingredients" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-2xl font-serif text-white mb-3">Fresh Ingredients</h3>
              <p className="text-[#fae273] text-sm">All meals are made using clean and carefully selected ingredients.</p>
            </div>

            {/* High-Quality Food */}
            <div className="bg-[#0e3b1c] border-2 border-[#fed975] rounded-2xl p-4 text-center hover:shadow-lg transition-all">
              <div className="w-full h-56 md:h-64 rounded-xl overflow-hidden mb-4 border border-[#fed975]">
                <img src="/img/why-choose-us/food.jpg" alt="High-Quality Food" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-2xl font-serif text-white mb-3">High-Quality Food</h3>
              <p className="text-[#fae273] text-sm">Premium-quality dishes prepared with care.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Signature Dishes Carousel */}
      <section className="py-20 bg-[#f6f2e9]">
        <div className="container">
          <h2 className="text-4xl md:text-7xl font-serif text-[#8a6a00] text-center mb-12">
            Our Signature Dishes
          </h2>

          <div className="flex items-center justify-center gap-6">
            {/* Previous Button */}
            <button
              onClick={handlePrev}
              className="bg-[#000000] text-white p-3 rounded-full hover:bg-[#000000] transition-all flex-shrink-0"
            >
              <ChevronLeft size={32} />
            </button>

            {/* Carousel Container */}
            <div className="flex-1 overflow-hidden">
              <div
                ref={trackRef}
                className="flex gap-6 transition-transform duration-500"
              >
                {dishes.map((dish) => (
                  <div
                    key={dish.id}
                    className="flex-shrink-0 w-full md:w-1/3"
                  >
                    <div className="rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all">
                      <img
                        src={dish.image}
                        alt={dish.name}
                        className="w-full h-80 object-cover"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Next Button */}
            <button
              onClick={handleNext}
              className="bg-[#000000] text-white p-3 rounded-full hover:bg-[#000000] transition-all flex-shrink-0"
            >
              <ChevronRight size={32} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
