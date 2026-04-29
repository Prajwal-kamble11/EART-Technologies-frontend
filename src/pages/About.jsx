import React from 'react';
import BackgroundLayout from '../components/BackgroundLayout';

const About = () => {
  return (
    <BackgroundLayout isFixed={true}>
      {/* Main Content Container */}
      <div className="relative z-10 pt-28 pb-20 px-6 md:px-12 lg:px-24 text-white max-w-7xl mx-auto space-y-16">
        
        {/* Header */}
        <div className="text-center space-y-4 group">
          <h1 className="text-5xl md:text-7xl font-bold uppercase tracking-wider text-yellow-300 hover:text-yellow-400 transition-colors duration-300 cursor-default">About Us</h1>
          <p className="text-xl md:text-2xl font-light text-gray-300 max-w-3xl mx-auto">
            Empowering the future through Embedded IoT development, PCB design, and intelligent hardware solutions.
          </p>
        </div>

        {/* 1. Introduction About the Company */}
        <section className="bg-white/5 backdrop-blur-md p-8 md:p-12 rounded-2xl border border-white/10 hover:border-white/20 hover:bg-white/10 transition-all duration-300 hover:shadow-xl hover:shadow-white/5">
          <h2 className="text-3xl font-semibold mb-6 text-yellow-300">Who We Are</h2>
          <p className="text-lg leading-relaxed text-gray-200">
            EART Technologies is an innovation-driven technology company passionately focused on embedded systems and Internet of Things (IoT) solutions. We specialize in transforming bold ideas into reliable, high-performance electronic products, partnering with businesses, researchers, and innovators to bridge the gap between concept and reality.
          </p>
        </section>

        {/* 2 & 3. Vision & Mission (Grid) */}
        <div className="grid md:grid-cols-2 gap-8">
          <section className="bg-white/5 backdrop-blur-md p-8 rounded-2xl border border-white/10 hover:-translate-y-2 hover:shadow-2xl hover:shadow-yellow-300/10 hover:border-yellow-300/30 transition-all duration-500 cursor-default">
            <h2 className="text-3xl font-semibold mb-6 text-yellow-300">Our Vision</h2>
            <p className="text-lg leading-relaxed text-gray-200">
              To become a globally recognized, premier technology provider in embedded systems and IoT innovation, driving the intelligent systems of tomorrow and shaping a more connected world.
            </p>
          </section>
          
          <section className="bg-white/5 backdrop-blur-md p-8 rounded-2xl border border-white/10 hover:-translate-y-2 hover:shadow-2xl hover:shadow-yellow-300/10 hover:border-yellow-300/30 transition-all duration-500 cursor-default">
            <h2 className="text-3xl font-semibold mb-6 text-yellow-300">Our Mission</h2>
            <p className="text-lg leading-relaxed text-gray-200">
              To consistently deliver reliable, innovative, and highly scalable technology solutions that empower our clients to achieve their business and technological objectives effectively.
            </p>
          </section>
        </div>

        {/* 4. What the Company Does */}
        <section className="space-y-8">
          <h2 className="text-4xl font-semibold text-center text-yellow-300 cursor-default hover:scale-105 transition-transform duration-300">What We Do</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Embedded IoT Development", desc: "Building seamlessly connected devices and data-driven IoT ecosystems." },
              { title: "PCB Design", desc: "Crafting optimized, multi-layer printed circuit boards tailored for performance." },
              { title: "Prototype Development", desc: "Rapid prototyping bringing concepts to functional life quickly and efficiently." },
              { title: "Smart Electronic Systems", desc: "Engineering customized, intelligent electronics for diverse industrial applications." }
            ].map((item, i) => (
              <div key={i} className="bg-white/5 backdrop-blur-sm p-6 rounded-xl border border-white/10 hover:border-yellow-300/50 hover:bg-white/10 hover:-translate-y-3 hover:shadow-[0_10px_30px_rgba(253,224,71,0.15)] transition-all duration-300 group cursor-pointer">
                <h3 className="text-xl font-medium mb-3 text-white group-hover:text-yellow-300 transition-colors">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Technical Expertise */}
        <section className="bg-white/5 backdrop-blur-md p-8 md:p-12 rounded-2xl border border-white/10 hover:border-white/20 transition-colors duration-300">
          <h2 className="text-3xl font-semibold mb-6 text-yellow-300">Our Technical Expertise</h2>
          <ul className="grid md:grid-cols-2 gap-6 text-lg text-gray-200">
            {[
              "Advanced Embedded Systems",
              "End-to-End IoT Solutions",
              "Hardware & Firmware Integration",
              "Automation & Smart Device Development"
            ].map((skill, i) => (
              <li key={i} className="flex items-center gap-4 group hover:translate-x-3 transition-transform duration-300 cursor-default">
                <span className="w-3 h-3 bg-yellow-300 rounded-full group-hover:scale-150 group-hover:shadow-[0_0_10px_rgba(253,224,71,0.8)] transition-all duration-300"></span>
                <span className="group-hover:text-yellow-300 transition-colors duration-300">{skill}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 6 & 7. Research & Training */}
        <div className="grid md:grid-cols-2 gap-8">
          <section className="bg-gradient-to-br from-yellow-300/10 to-transparent p-8 rounded-2xl border border-yellow-300/20 hover:from-yellow-300/20 transition-all duration-500 cursor-default group">
            <h2 className="text-2xl font-semibold mb-4 text-yellow-300 group-hover:translate-x-2 transition-transform duration-300">Research & Innovation</h2>
            <p className="text-gray-300 leading-relaxed">
              We hold a steadfast commitment to research and development. By continuously exploring emerging technologies, we stay ahead of industry trends, ensuring our solutions are always state-of-the-art and future-proof.
            </p>
          </section>

          <section className="bg-gradient-to-br from-emerald-500/10 to-transparent p-8 rounded-2xl border border-emerald-500/20 hover:from-emerald-500/20 transition-all duration-500 cursor-default group">
            <h2 className="text-2xl font-semibold mb-4 text-emerald-400 group-hover:translate-x-2 transition-transform duration-300">Training & Skill Development</h2>
            <p className="text-gray-300 leading-relaxed">
              We give back to the tech community by providing comprehensive corporate and institutional training programs. Our courses cover embedded systems, IoT, and PCB design, empowering students and professionals with hands-on, industry-ready skills.
            </p>
          </section>
        </div>

        {/* 8 & 9. Commitment to Quality & Why Choose Us */}
        <section className="space-y-8">
          <h2 className="text-4xl font-semibold text-center text-yellow-300">Why Partner With Us?</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white/5 backdrop-blur-md p-8 rounded-2xl border border-white/10 hover:-translate-y-2 hover:bg-white/10 transition-all duration-300 hover:shadow-[0_10px_30px_rgba(255,255,255,0.05)] cursor-default">
              <h3 className="text-2xl font-semibold mb-4 text-white">Commitment to Quality</h3>
              <p className="text-gray-300 leading-relaxed">
                Quality is non-negotiable. EART Technologies focuses heavily on the reliability, performance, and durability of every product we build, adhering strictly to high engineering standards across all levels of development.
              </p>
            </div>
            <div className="bg-white/5 backdrop-blur-md p-8 rounded-2xl border border-white/10 hover:-translate-y-2 hover:bg-white/10 transition-all duration-300 hover:shadow-[0_10px_30px_rgba(255,255,255,0.05)] cursor-default">
              <h3 className="text-2xl font-semibold mb-4 text-white">The EART Advantage</h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-center gap-3 group hover:translate-x-2 transition-transform duration-300"><span className="text-yellow-300 text-xl group-hover:scale-125 transition-transform duration-300">✓</span> Strong, provable technical expertise</li>
                <li className="flex items-center gap-3 group hover:translate-x-2 transition-transform duration-300"><span className="text-yellow-300 text-xl group-hover:scale-125 transition-transform duration-300">✓</span> Highly innovative, custom-tailored solutions</li>
                <li className="flex items-center gap-3 group hover:translate-x-2 transition-transform duration-300"><span className="text-yellow-300 text-xl group-hover:scale-125 transition-transform duration-300">✓</span> Premium quality software and hardware development</li>
                <li className="flex items-center gap-3 group hover:translate-x-2 transition-transform duration-300"><span className="text-yellow-300 text-xl group-hover:scale-125 transition-transform duration-300">✓</span> A transparent, client-focused approach to engineering</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 10. Future Goals */}
        <section className="text-center bg-black/40 backdrop-blur-xl p-12 rounded-3xl border border-yellow-300/30 relative overflow-hidden group hover:border-yellow-300/60 transition-colors duration-500 cursor-default">
          <div className="absolute inset-0 bg-gradient-to-r from-yellow-300/5 via-transparent to-yellow-300/5 group-hover:from-yellow-300/10 group-hover:to-yellow-300/10 transition-colors duration-500"></div>
          <div className="relative z-10 transform group-hover:scale-[1.02] transition-transform duration-500">
            <h2 className="text-3xl font-semibold mb-6 text-yellow-300">Looking Forward</h2>
            <p className="text-xl leading-relaxed text-gray-200 max-w-4xl mx-auto">
              Our journey is just beginning. EART Technologies aims to aggressively expand our footprint in cloud-connected IoT platforms, embedded software technologies, and complex intelligent automation systems, bringing the next generation of smart technology to industries worldwide.
            </p>
          </div>
        </section>

      </div>
    </BackgroundLayout>
  );
};

export default About;