export default function Services() {
  const services = [
    {
      id: 'wedding',
      title: 'Wedding Events',
      description: 'Premium catering for Barat, Walima, Mehndi and engagement functions with elegant presentation.',
      features: ['Full Menu Customization', 'Professional Staff', 'Elegant Presentation', 'On-Time Service']
    },
    {
      id: 'corporate',
      title: 'Corporate Events',
      description: 'Professional catering for meetings, seminars, office lunches and corporate gatherings with timely service.',
      features: ['Buffet Setup', 'Professional Servers', 'Quality Food', 'Flexible Timing']
    },
    {
      id: 'family',
      title: 'Family Events',
      description: 'Delicious food and smooth service for birthdays, anniversaries, house parties and all personal celebrations.',
      features: ['Customized Menus', 'Affordable Pricing', 'Friendly Service', 'Quick Setup']
    },
    {
      id: 'outdoor',
      title: 'Outdoor Events',
      description: 'Outdoor catering for picnics, garden parties, and outdoor celebrations with complete setup.',
      features: ['Portable Setup', 'Weather Protection', 'Full Equipment', 'Professional Team']
    },
    {
      id: 'community',
      title: 'Community Events',
      description: 'Catering for community gatherings, fundraisers, and social events with bulk food preparation.',
      features: ['Large Quantity', 'Budget Friendly', 'Quick Service', 'Experienced Team']
    },
    {
      id: 'islamic',
      title: 'Islamic Events',
      description: 'Halal catering for Eid celebrations, Qawwali nights, and other Islamic occasions.',
      features: ['Halal Certified', 'Traditional Recipes', 'Respectful Service', 'Quality Ingredients']
    }
  ];

  return (
    <div className="min-h-screen bg-[#f6f2e9]">
      <div className="container py-20">
        <h1 className="text-4xl md:text-7xl font-serif text-[#8a6a00] text-center mb-12 md:mb-16">
          Our Services
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {services.map((service) => (
            <div
              key={service.id}
              id={service.id}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all"
            >
              <h2 className="text-3xl font-serif text-[#000000] mb-4">{service.title}</h2>
              <p className="text-[#000000] text-lg mb-6">{service.description}</p>
              <div className="space-y-2">
                <h3 className="font-semibold text-[#6a4d00]">Key Features:</h3>
                <ul className="space-y-2">
                  {service.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <span className="w-2 h-2 bg-[#caa400] rounded-full"></span>
                      <span className="text-[#000000]">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-[#655001] rounded-2xl p-12 text-center">
          <h2 className="text-4xl font-serif text-[#ffda91] mb-4">Ready to Plan Your Event?</h2>
          <p className="text-white text-lg mb-8">
            Contact us today to discuss your catering needs and get a customized quote for your special occasion.
          </p>
          <a
            href="https://wa.me/923156051186"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#caa400] text-[#000000] px-8 py-4 rounded-lg font-semibold hover:bg-[#e7b719] transition-all"
          >
            Contact Us Now
          </a>
        </div>
      </div>
    </div>
  );
}
