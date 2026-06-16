import React, { useState, useEffect } from 'react';
import { Code2, FolderGit2, Award, ExternalLink } from 'lucide-react';
import Background from '../components/Background';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Portfolio = () => {
  const [activeTab, setActiveTab] = useState('projects');

  useEffect(() => {
    AOS.init({ once: false, offset: 50 });
  }, []);

  const tabs = [
    { id: 'projects', label: 'Projects', icon: FolderGit2 },
    { id: 'certificates', label: 'Certificates', icon: Award },
    { id: 'techstack', label: 'Tech Stack', icon: Code2 },
  ];

  return (
    <div id="portfolio" className="relative min-h-screen pb-20 pt-24 overflow-hidden">
      
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        <div className="text-center mb-12" data-aos="fade-down">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">Portfolio</h2>
          <p className="text-gray-400">My projects, achievements, and technical skills.</p>
        </div>

        {/* Custom Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12" data-aos="fade-up">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  isActive 
                    ? 'bg-[#0066cc] text-white shadow-[0_0_20px_rgba(0,102,204,0.4)]' 
                    : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/5'
                }`}
              >
                <Icon size={18} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <div className="min-h-[400px]" data-aos="fade-up" data-aos-delay="200">
          
          {/* Projects Tab */}
          {activeTab === 'projects' && (
            <div className="flex flex-col items-center justify-center h-full py-20 text-center">
              <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mb-6 border border-white/10">
                <FolderGit2 size={40} className="text-gray-500" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Coming Soon</h3>
              <p className="text-gray-400 max-w-md">I am currently preparing my project showcases. Check back later to see my latest work!</p>
            </div>
          )}

          {/* Certificates Tab */}
          {activeTab === 'certificates' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="group relative bg-white/5 border border-white/10 rounded-2xl p-6 overflow-hidden hover:border-[#2997ff]/50 transition-colors">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#0066cc]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <Award className="text-[#2997ff] mb-4" size={32} />
                  <h3 className="text-xl font-bold text-white mb-2">Juara 3 Braindicator (LCC)</h3>
                  <p className="text-gray-400 text-sm">HIMADIKMIKAL</p>
               </div>
               <div className="group relative bg-white/5 border border-white/10 rounded-2xl p-6 overflow-hidden hover:border-[#2997ff]/50 transition-colors">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#0066cc]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <Award className="text-[#2997ff] mb-4" size={32} />
                  <h3 className="text-xl font-bold text-white mb-2">Juara 1 Olimpiade Sains Pelajar Nasional (OSPN)</h3>
                  <p className="text-gray-400 text-sm">Garuda Sains Indonesia</p>
               </div>
            </div>
          )}

          {/* Tech Stack Tab */}
          {activeTab === 'techstack' && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Tailwind CSS', 'Vite', 'Node.js', 'Figma'].map((tech) => (
                <div key={tech} className="bg-white/5 border border-white/10 rounded-xl p-6 flex flex-col items-center justify-center gap-3 hover:bg-white/10 transition-colors">
                  <span className="text-gray-300 font-medium">{tech}</span>
                </div>
              ))}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default Portfolio;
