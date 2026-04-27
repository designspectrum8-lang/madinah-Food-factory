export default function About() {
  return (
    <div className="min-h-screen bg-[#f6f2e9]">
      <div className="container py-20">
        <h1 className="text-4xl md:text-7xl font-serif text-[#8a6a00] text-center mb-10 md:mb-12">
          About Madinah Food Factory
        </h1>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl p-12 shadow-lg mb-8">
            <h2 className="text-4xl font-serif text-[#000000] mb-6">Our Story</h2>
            <p className="text-lg text-[#000000] leading-relaxed mb-6">
              Madinah Food Factory is a trusted catering service dedicated to delivering exceptional taste and flawless service for all your special occasions. With years of experience in the catering industry, we have built a reputation for excellence and reliability.
            </p>
            <p className="text-lg text-[#000000] leading-relaxed">
              Our team of skilled chefs and professional staff work tirelessly to ensure that every event is memorable and every meal is prepared with the finest ingredients and utmost care.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-12 shadow-lg mb-8">
            <h2 className="text-4xl font-serif text-[#000000] mb-6">Our Mission</h2>
            <p className="text-lg text-[#000000] leading-relaxed">
              To provide premium catering services that exceed expectations, delivering delicious food and exceptional service for weddings, corporate events, family celebrations, and all special occasions.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-12 shadow-lg">
            <h2 className="text-4xl font-serif text-[#000000] mb-6">Why Choose Us?</h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-4">
                <span className="text-[#caa400] text-2xl font-bold">✓</span>
                <span className="text-lg text-[#000000]">On-time delivery and professional service</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-[#caa400] text-2xl font-bold">✓</span>
                <span className="text-lg text-[#000000]">Fresh, high-quality ingredients</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-[#caa400] text-2xl font-bold">✓</span>
                <span className="text-lg text-[#000000]">Experienced and skilled team</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-[#caa400] text-2xl font-bold">✓</span>
                <span className="text-lg text-[#000000]">Customized menu options</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-[#caa400] text-2xl font-bold">✓</span>
                <span className="text-lg text-[#000000]">Competitive pricing</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
