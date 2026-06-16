import React, { useEffect, useState } from 'react';
import { Mail, Send } from 'lucide-react';
import { FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa6';
import Background from '../components/Background';
import Swal from 'sweetalert2';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    AOS.init({ once: false, offset: 50 });
  }, []);

  const onSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    
    // Replace this with your actual formsubmit.co endpoint if needed
    const formData = new FormData(event.target);
    formData.append("access_key", "YOUR_ACCESS_KEY_HERE"); 

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        Swal.fire({
          title: 'Success!',
          text: 'Message sent successfully!',
          icon: 'success',
          confirmButtonColor: '#0066cc'
        });
        event.target.reset();
      } else {
        throw new Error(data.message);
      }
    } catch (error) {
      Swal.fire({
        title: 'Error!',
        text: 'Failed to send message. Please try again.',
        icon: 'error',
        confirmButtonColor: '#0066cc'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div id="contact" className="relative min-h-screen pb-20 pt-24 overflow-hidden">
      
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        <div className="text-center mb-16" data-aos="fade-down">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">Get in Touch</h2>
          <p className="text-gray-400">Have a question or want to work together? Leave a message!</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Left Column - Contact Info */}
          <div className="w-full lg:w-1/3 flex flex-col gap-6" data-aos="fade-right">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-md">
              <h3 className="text-2xl font-bold text-white mb-6">Let's Connect</h3>
              
              <a href="mailto:ryanwardianaa@gmail.com" className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors mb-8 group">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-[#0066cc] transition-colors">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="font-medium">ryanwardianaa@gmail.com</p>
                </div>
              </a>

              <div className="space-y-4">
                <p className="text-sm text-gray-500">Social Profiles</p>
                <div className="flex gap-4">
                  <a href="https://github.com/ryanwardianaa-max" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-[#333] hover:text-white transition-all">
                    <FaGithub size={20} />
                  </a>
                  <a href="https://www.linkedin.com/in/ryan-wardiana-77510b369/" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-[#0A66C2] hover:text-white transition-all">
                    <FaLinkedin size={20} />
                  </a>
                  <a href="https://www.instagram.com/ryanwardianaaa/" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-[#E4405F] hover:text-white transition-all">
                    <FaInstagram size={20} />
                  </a>
                  <a href="https://www.tiktok.com/@libraynnn" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-black hover:text-[#25F4EE] transition-all">
                     <svg width="20px" height="20px" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="w-full lg:w-2/3" data-aos="fade-left">
            <form onSubmit={onSubmit} className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-md flex flex-col gap-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-sm font-medium text-gray-300">Your Name</label>
                  <input type="text" id="name" name="name" required className="bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#2997ff] focus:ring-1 focus:ring-[#2997ff] transition-all" placeholder="John Doe" />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-sm font-medium text-gray-300">Your Email</label>
                  <input type="email" id="email" name="email" required className="bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#2997ff] focus:ring-1 focus:ring-[#2997ff] transition-all" placeholder="john@example.com" />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-sm font-medium text-gray-300">Message</label>
                <textarea id="message" name="message" required rows="5" className="bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#2997ff] focus:ring-1 focus:ring-[#2997ff] transition-all resize-none" placeholder="How can I help you?"></textarea>
              </div>

              <button type="submit" disabled={isSubmitting} className="w-full sm:w-auto self-start px-8 py-4 bg-[#0066cc] hover:bg-[#2997ff] text-white font-medium rounded-full transition-colors flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed">
                {isSubmitting ? (
                  <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                ) : (
                  <>
                    <Send size={18} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
