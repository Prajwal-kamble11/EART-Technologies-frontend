import React, { useState } from 'react';
import BackgroundLayout from '../components/BackgroundLayout';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted", formData);
    setIsSubmitted(true);
    // Reset form after 3 seconds for demo purposes
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    }, 3000);
  };

  return (
    <BackgroundLayout isFixed={true}>
      {/* Main Content Container */}
      <div className="relative z-10 pt-28 pb-20 px-6 md:px-12 lg:px-24 text-white max-w-7xl mx-auto space-y-16">

        {/* Header & Introduction Section */}
        <div className="text-center space-y-4">
          <h1 className="text-5xl md:text-7xl font-bold uppercase tracking-wider text-yellow-300">Contact Us</h1>
          <p className="text-xl md:text-2xl font-light text-gray-300 max-w-4xl mx-auto leading-relaxed">
            EART Technologies welcomes project inquiries, collaboration opportunities, and technical consultations related to embedded systems, IoT, and electronics solutions.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-stretch">

          {/* Left Column: Contact Info & Business Inquiries */}
          <div className="space-y-10 flex flex-col">
            {/* Contact Information */}
            <section className="bg-white/5 backdrop-blur-md p-8 md:p-10 rounded-2xl border border-white/10 flex-grow">
              <h2 className="text-3xl font-semibold mb-8 text-yellow-300">Contact Information</h2>
              <ul className="space-y-8 text-lg text-gray-200">
                <li className="flex items-start gap-5">
                  <span className="text-yellow-300 text-3xl mt-1">📍</span>
                  <div>
                    <strong className="block text-white font-medium mb-1 tracking-wide">Address</strong>
                    <span className="text-gray-300 block leading-relaxed">Plot No. 18, Azad Hind Nagar, Jaitala Road,<br />Nagpur – 440022, Maharashtra, India</span>
                  </div>
                </li>
                <li className="flex items-start gap-5">
                  <span className="text-yellow-300 text-3xl mt-1">📞</span>
                  <div>
                    <strong className="block text-white font-medium mb-1 tracking-wide">Phone</strong>
                    <span className="text-gray-300">+91 9923975776</span>
                  </div>
                </li>
                <li className="flex items-start gap-5">
                  <span className="text-yellow-300 text-3xl mt-1">✉️</span>
                  <div>
                    <strong className="block text-white font-medium mb-1 tracking-wide">Email</strong>
                    <a href="mailto:info@earttech.com" className="text-gray-300 hover:text-yellow-300 transition-colors block leading-relaxed">info@earttech.com</a>
                  </div>
                </li>
                <li className="flex items-start gap-5">
                  <span className="text-yellow-300 text-3xl mt-1">🕒</span>
                  <div>
                    <strong className="block text-white font-medium mb-1 tracking-wide">Working Hours</strong>
                    <span className="text-gray-300 block leading-relaxed">Monday – Friday, 9:00 AM – 6:00 PM</span>
                  </div>
                </li>
              </ul>
            </section>

            {/* Business Inquiries Section */}
            <section className="bg-gradient-to-br from-yellow-300/10 to-transparent p-8 md:p-10 rounded-2xl border border-yellow-300/20">
              <h2 className="text-2xl font-semibold mb-4 text-yellow-300">Business Inquiries</h2>
              <p className="text-gray-300 leading-relaxed text-lg">
                We strongly encourage businesses, startups, and innovators to contact our engineering team to explore and discuss your next big idea. Partner with us for cutting-edge <strong className="text-white font-medium">embedded systems</strong>, <strong className="text-white font-medium">IoT development</strong>, <strong className="text-white font-medium">PCB design</strong>, and <strong className="text-white font-medium">prototype development</strong> projects.
              </p>
            </section>
          </div>

          {/* Right Column: Contact Form Section */}
          <div className="flex flex-col h-full">
            <section className="bg-white/5 backdrop-blur-md p-8 md:p-10 rounded-2xl border border-white/10 flex-grow flex flex-col">
              <h2 className="text-3xl font-semibold mb-8 text-yellow-300">Send Us a Message</h2>
              {isSubmitted ? (
                <div className="flex-grow flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-16 h-16 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  </div>
                  <h3 className="text-2xl font-semibold text-white">Thank You!</h3>
                  <p className="text-gray-300">Your message has been sent successfully. We'll get back to you shortly.</p>
                </div>
              ) : (
                <form className="space-y-6 flex-grow flex flex-col" onSubmit={handleSubmit}>
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
                    <input type="text" id="name" value={formData.name} onChange={handleChange} className="w-full bg-black/40 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-yellow-300 focus:ring-1 focus:ring-yellow-300 transition-colors" placeholder="Mohit Sharma" required />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
                      <input type="email" id="email" value={formData.email} onChange={handleChange} className="w-full bg-black/40 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-yellow-300 focus:ring-1 focus:ring-yellow-300 transition-colors" required />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">Phone Number</label>
                      <input type="tel" id="phone" value={formData.phone} onChange={handleChange} className="w-full bg-black/40 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-yellow-300 focus:ring-1 focus:ring-yellow-300 transition-colors" required />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">Subject</label>
                    <input type="text" id="subject" value={formData.subject} onChange={handleChange} className="w-full bg-black/40 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-yellow-300 focus:ring-1 focus:ring-yellow-300 transition-colors" placeholder="Project Inquiry" required />
                  </div>

                  <div className="flex-grow flex flex-col min-h-[200px]">
                    <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">Message</label>
                    <textarea id="message" value={formData.message} onChange={handleChange} className="w-full flex-grow bg-black/40 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-yellow-300 focus:ring-1 focus:ring-yellow-300 transition-colors resize-none relative" placeholder="Tell us about your project or inquiry..." required></textarea>
                  </div>

                  <button type="submit" className="w-full mt-6 bg-yellow-400 text-black font-bold text-lg py-4 rounded-lg hover:bg-yellow-300 transition-colors focus:outline-none focus:ring-4 focus:ring-yellow-400/50">
                    Send Message
                  </button>
                </form>
              )}
            </section>
          </div>

        </div>
      </div>
    </BackgroundLayout>
  );
};

export default Contact;