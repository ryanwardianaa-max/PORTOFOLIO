import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, ExternalLink, Download } from 'lucide-react';
import { FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa6';
import Typewriter from 'typewriter-effect';
import SplineScene from '../components/SplineScene';
import { Spotlight } from '../components/Spotlight';
import Background from '../components/Background';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Home = () => {
  useEffect(() => {
    AOS.init({ once: false, offset: 50 });
  }, []);

  useEffect(() => {
    const handlePointerMove = (e) => {
      const canvas = document.querySelector('canvas');
      // Forward the mouse movement to the Spline canvas if we are hovering outside of it
      // so the 3D character follows the cursor anywhere on the screen!
      if (canvas && e.target !== canvas) {
        const pointerEvent = new PointerEvent('pointermove', {
          clientX: e.clientX,
          clientY: e.clientY,
          bubbles: false,
          pointerType: 'mouse'
        });
        const mouseEvent = new MouseEvent('mousemove', {
          clientX: e.clientX,
          clientY: e.clientY,
          bubbles: false
        });
        canvas.dispatchEvent(pointerEvent);
        canvas.dispatchEvent(mouseEvent);
      }
    };

    window.addEventListener('pointermove', handlePointerMove);
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  return (
    <section id="home" className="relative w-full min-h-screen overflow-hidden bg-[#030014]">
      <Background />
      <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="#0066cc" />
      
      <div className="max-w-7xl mx-auto px-8 md:px-16 lg:px-24 pt-32 pb-20 min-h-screen flex flex-col lg:flex-row items-center justify-between z-10 relative">
        {/* Left Content */}
        <div className="w-full lg:w-1/2 flex flex-col gap-6" data-aos="fade-right" data-aos-duration="1000">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md w-fit">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2997ff] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2997ff]"></span>
            </span>
            <span className="text-sm font-medium text-gray-300">Available for Work</span>
          </div>

          <h1 className="text-5xl lg:text-7xl font-bold tracking-tighter text-white">
            Hello, I'm <br />
            <span className="bg-gradient-to-r from-[#0066cc] to-[#2997ff] bg-clip-text text-transparent">
              Ryan Wardiana
            </span>
          </h1>

          <div className="text-xl lg:text-2xl font-medium text-gray-300 h-10 flex items-center gap-2">
            <span>I am a</span>
            <span className="text-white">
              <Typewriter
                options={{
                  strings: [
                    'Mathematics Education Student',
                    'Web Developer',
                    'Mountain Hiker'
                  ],
                  autoStart: true,
                  loop: true,
                  delay: 50,
                  deleteSpeed: 30,
                }}
              />
            </span>
          </div>

          <p className="text-gray-400 text-base lg:text-lg max-w-lg leading-relaxed">
            Passionate about transforming ideas into elegant, interactive web experiences. 
            Blending logical thinking from mathematics with modern web technologies.
          </p>

          <div className="flex flex-wrap items-center gap-4 mt-4">
            <a href="/portfolio" className="group px-6 py-3 bg-white text-black font-semibold rounded-full hover:bg-gray-100 transition-all flex items-center gap-2">
              View Projects
              <ExternalLink size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="/contact" className="px-6 py-3 bg-white/10 text-white font-medium rounded-full hover:bg-white/20 border border-white/5 backdrop-blur-md transition-all flex items-center gap-2">
              <Mail size={18} />
              Contact Me
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-5 mt-8">
            <a href="https://github.com/ryanwardianaa-max" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors">
              <FaGithub size={24} />
            </a>
            <a href="https://www.linkedin.com/in/ryan-wardiana-77510b369/" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-[#0A66C2] transition-colors">
              <FaLinkedin size={24} />
            </a>
            <a href="https://www.instagram.com/ryanwardianaaa/" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-[#E4405F] transition-colors">
              <FaInstagram size={24} />
            </a>
          </div>

          {/* Tech Badges */}
          <div className="flex flex-wrap gap-3 mt-6">
            {['React', 'JavaScript', 'Tailwind CSS', 'Node.js'].map((tech) => (
              <span key={tech} className="px-3 py-1 text-xs font-medium bg-white/5 border border-white/10 rounded-full text-gray-300">
                {tech}
              </span>
            ))}
          </div>

        </div>

        {/* Right Content - Spline 3D */}
        <div 
          className="w-full lg:w-1/2 h-[500px] lg:h-[700px] mt-12 lg:mt-0 relative mix-blend-screen pointer-events-none z-0 flex justify-center items-center" 
          data-aos="fade-left" 
          data-aos-duration="1200"
        >
          <div 
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[130%] h-full"
            style={{ 
              WebkitMaskImage: 'linear-gradient(to bottom, black 60%, transparent 100%)', 
              maskImage: 'linear-gradient(to bottom, black 60%, transparent 100%)' 
            }}
          >
            <SplineScene />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
