import React, { useEffect } from 'react';
import { Download, GraduationCap, MapPin, Briefcase } from 'lucide-react';
import Background from '../components/Background';
import AOS from 'aos';
import 'aos/dist/aos.css';

const About = () => {
  useEffect(() => {
    AOS.init({ once: false, offset: 50 });
  }, []);

  return (
    <div id="about" className="relative min-h-screen pb-20 pt-24 overflow-hidden">
      
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Profile Section */}
        <div className="flex flex-col md:flex-row items-center gap-12 mt-12" data-aos="fade-up">
          {/* Image */}
          <div className="relative w-64 h-64 md:w-80 md:h-80 flex-shrink-0">
            <div className="absolute inset-0 bg-gradient-to-br from-[#0066cc] to-[#2997ff] rounded-3xl opacity-20 blur-2xl animate-pulse" />
            <img 
              src="/photos/profile.jpeg" 
              alt="Ryan Wardiana" 
              className="w-full h-full object-cover rounded-3xl border border-white/10 shadow-2xl relative z-10"
              style={{ objectPosition: 'center 80%' }}
            />
          </div>

          {/* Text content */}
          <div className="flex flex-col gap-6">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-2 tracking-tight">About Me</h2>
              <div className="w-20 h-1 bg-[#2997ff] rounded-full" />
            </div>
            
            <p className="text-gray-300 text-lg leading-relaxed">
              Saya adalah seorang Mahasiswa Pendidikan Matematika di Universitas Siliwangi yang memiliki minat mendalam terhadap dunia teknologi, khususnya Web Development. Memiliki semangat untuk memadukan logika matematis dengan kreativitas desain dalam membangun antarmuka web yang interaktif.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-400 text-sm">
              <div className="flex items-center gap-3">
                <GraduationCap className="text-[#2997ff] flex-shrink-0" size={20} />
                <span>Universitas Siliwangi (IPK: 3.76)</span>
              </div>
              <div className="flex items-center gap-3">
                <Briefcase className="text-[#2997ff] flex-shrink-0" size={20} />
                <span>Mitra Driver Shopee Food</span>
              </div>
              <div className="flex items-center gap-3">
                <Briefcase className="text-[#2997ff] flex-shrink-0" size={20} />
                <span>Eks-Magang di Rumah BUMN Tasikmalaya</span>
              </div>
              <div className="flex items-center gap-3">
                <Briefcase className="text-[#2997ff] flex-shrink-0" size={20} />
                <span>Eks-Staf Dokumentasi Brand.ink</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="text-[#2997ff] flex-shrink-0" size={20} />
                <span>Tasikmalaya, Indonesia</span>
              </div>
            </div>

            <div className="pt-4">
              <a href="/Ryan Wardiana-resume (4).pdf" download className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/10 text-white rounded-full font-medium transition-all backdrop-blur-md">
                <Download size={18} />
                Download CV
              </a>
            </div>
          </div>
        </div>

        {/* Motivational Quote */}
        <div className="mt-24 mb-24" data-aos="fade-up">
          <div className="max-w-4xl mx-auto text-center p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-lg">
            <p className="text-xl md:text-2xl font-medium text-gray-200 italic leading-relaxed">
              "Logic takes you from A to B. Imagination and code take you everywhere."
            </p>
            <p className="mt-4 text-[#2997ff] font-semibold">— Ryan Wardiana</p>
          </div>
        </div>

        {/* Life Gallery Section */}
        <div className="mt-12">
          <div className="text-center mb-12" data-aos="fade-up">
            <h2 className="text-3xl font-bold text-white mb-2">Life & Hobbies</h2>
            <p className="text-gray-400">Glimpses of my life beyond the screen.</p>
          </div>

          <div className="columns-1 md:columns-2 gap-8 space-y-8">
            
            {/* Mountain Photos */}
            <div className="flex flex-col gap-4 break-inside-avoid" data-aos="fade-up">
              <div className="overflow-hidden rounded-2xl">
                 <img src="/photos/hiking-lawu-summit.jpeg" alt="Mt Lawu" className="w-full h-auto object-cover transition-transform duration-500 hover:scale-105" />
              </div>
              <div>
                <span className="text-xs font-bold text-[#2997ff] uppercase tracking-wider mb-1 block">Hiking</span>
                <h3 className="text-white font-semibold text-lg">Puncak Gunung Lawu</h3>
                <p className="text-gray-400 text-sm mt-1">Berada di ketinggian 3.265 MDPL, perjalanan yang melatih fisik dan ketahanan mental.</p>
              </div>
            </div>

            <div className="flex flex-col gap-4 break-inside-avoid" data-aos="fade-up">
              <div className="overflow-hidden rounded-2xl">
                 <img src="/photos/hiking-canar-summit.jpeg" alt="Mt Canar" className="w-full h-auto object-cover transition-transform duration-500 hover:scale-105" />
              </div>
              <div>
                <span className="text-xs font-bold text-[#2997ff] uppercase tracking-wider mb-1 block">Hiking</span>
                <h3 className="text-white font-semibold text-lg">Gunung Canar</h3>
                <p className="text-gray-400 text-sm mt-1">Eksplorasi puncak pada ketinggian 2.083 MDPL.</p>
              </div>
            </div>

            <div className="flex flex-col gap-4 break-inside-avoid" data-aos="fade-up">
              <div className="overflow-hidden rounded-2xl">
                 <img src="/photos/hiking-rest.jpeg" alt="Hiking Rest" className="w-full h-auto object-cover transition-transform duration-500 hover:scale-105" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-lg">Menikmati Sabana</h3>
                <p className="text-gray-400 text-sm mt-1">Istirahat sejenak menikmati pemandangan alam bebas yang asri.</p>
              </div>
            </div>

            {/* Shopee Driver */}
            <div className="flex flex-col gap-4 break-inside-avoid" data-aos="fade-up">
              <div className="overflow-hidden rounded-2xl">
                 <img src="/photos/shopee-driver.jpeg" alt="Shopee Driver" className="w-full h-auto object-cover transition-transform duration-500 hover:scale-105" />
              </div>
              <div>
                <span className="text-xs font-bold text-[#f53d2d] uppercase tracking-wider mb-1 block">Side Hustle</span>
                <h3 className="text-white font-semibold text-lg">Shopee Food Driver</h3>
                <p className="text-gray-400 text-sm mt-1">Mengisi waktu luang dan mencari pengalaman di jalanan.</p>
              </div>
            </div>

            {/* Additional Hiking */}
            <div className="flex flex-col gap-4 break-inside-avoid" data-aos="fade-up">
              <div className="overflow-hidden rounded-2xl">
                 <img src="/photos/hiking-lawu-landscape.jpeg" alt="Lawu Landscape" className="w-full h-auto object-cover transition-transform duration-500 hover:scale-105" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-lg">Breathtaking Views</h3>
                <p className="text-gray-400 text-sm mt-1">Momen tak terlupakan dengan pemandangan lautan awan.</p>
              </div>
            </div>

            <div className="flex flex-col gap-4 break-inside-avoid" data-aos="fade-up">
              <div className="overflow-hidden rounded-2xl">
                 <img src="/photos/hiking-forest.jpeg" alt="Forest" className="w-full h-auto object-cover transition-transform duration-500 hover:scale-105" />
              </div>
              <div>
                 <h3 className="text-white font-semibold text-lg">Jalur Hutan</h3>
                 <p className="text-gray-400 text-sm mt-1">Melewati rimbunnya hutan hijau di perjalanan mendaki.</p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default About;
