import { useState } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send the form data to a backend
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-[#f6f2e9]">
      <div className="container py-20">
        <h1 className="text-4xl md:text-7xl font-serif text-[#8a6a00] text-center mb-10 md:mb-12">
          Contact Us
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Contact Information */}
          <div>
            <h2 className="text-4xl font-serif text-[#000000] mb-8">Get in Touch</h2>

            <div className="space-y-8">
              {/* Phone */}
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-[#000000] text-white">
                    <Phone size={24} />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-[#000000] mb-2">Phone</h3>
                  <p className="text-[#000000]">+92 315 6051186</p>
                  <p className="text-[#000000]">Available 24/7 for inquiries</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-[#000000] text-white">
                    <Mail size={24} />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-[#000000] mb-2">Email</h3>
                  <p className="text-[#000000]">info@madinahfoodfactory.com</p>
                  <p className="text-[#000000]">We respond within 24 hours</p>
                </div>
              </div>

              {/* Location */}
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-[#000000] text-white">
                    <MapPin size={24} />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-[#000000] mb-2">Location</h3>
                  <p className="text-[#000000]">Karachi, Pakistan</p>
                  <p className="text-[#000000]">Serving all areas in Karachi</p>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <div className="mt-12 bg-[#38c86d] rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-serif mb-4">Quick Contact via WhatsApp</h3>
              <p className="mb-6">Get instant responses for your catering inquiries on WhatsApp.</p>
              <a
                href="https://wa.me/923156051186"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-white text-[#38c86d] px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h2 className="text-3xl font-serif text-[#000000] mb-8">Send us a Message</h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label className="block text-[#000000] font-semibold mb-2">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 border-[#e5d4b8] rounded-lg focus:border-[#000000] focus:outline-none transition-all"
                  placeholder="Your name"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-[#000000] font-semibold mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 border-[#e5d4b8] rounded-lg focus:border-[#000000] focus:outline-none transition-all"
                  placeholder="Your email"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-[#000000] font-semibold mb-2">Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 border-[#e5d4b8] rounded-lg focus:border-[#000000] focus:outline-none transition-all"
                  placeholder="Your phone number"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-[#000000] font-semibold mb-2">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 border-2 border-[#e5d4b8] rounded-lg focus:border-[#000000] focus:outline-none transition-all"
                  placeholder="Tell us about your event..."
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-[#000000] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#000000] transition-all"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Hours Section */}
        <div className="bg-[#655001] rounded-2xl p-12 text-center text-white">
          <h2 className="text-4xl font-serif mb-8">Business Hours</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-2xl font-serif text-[#ffda91] mb-2">Monday - Friday</h3>
              <p className="text-lg">9:00 AM - 10:00 PM</p>
            </div>
            <div>
              <h3 className="text-2xl font-serif text-[#ffda91] mb-2">Saturday - Sunday</h3>
              <p className="text-lg">10:00 AM - 11:00 PM</p>
            </div>
            <div>
              <h3 className="text-2xl font-serif text-[#ffda91] mb-2">Holidays</h3>
              <p className="text-lg">Open by appointment</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
