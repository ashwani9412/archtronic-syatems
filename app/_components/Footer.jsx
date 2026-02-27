"use client"

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  Phone, 
  Mail, 
  Facebook, 
  Youtube, 
  ArrowUpRight,
  Send,
  ShieldCheck,
  Zap,
  Globe,
  MessageCircle,
  Instagram,
  Pin,
  MapPin
} from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const galleryImages = [
    '/img/img2.jpg', '/img/img5.jpg', '/img/img10.jpg',
    '/img/img11.jpg', '/img/img15.jpg', '/img/img18.jpg'
  ];

  return (
    <footer className="bg-[#011a14] text-emerald-50/70 pt-16 md:pt-24 pb-8 md:pb-12 relative overflow-hidden">
      
      {/* 1. Mobile-Only Floating WhatsApp Button */}
      <div className="md:hidden fixed bottom-6 right-6 z-50">
        <Link 
          href="https://wa.me/919808170015" 
          target="_blank"
          className="bg-emerald-500 text-white p-4 rounded-full shadow-2xl flex items-center justify-center animate-bounce"
        >
          <MessageCircle className="w-6 h-6" />
        </Link>
      </div>

      {/* Premium Visual Backdrop - Hidden on Mobile */}
      <div className="hidden md:block absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full translate-x-1/2 -translate-y-1/2 blur-3xl pointer-events-none" />
      
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Top Section: Brand Identity & Contact */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16 mb-12 md:mb-20 border-b border-emerald-900/30 pb-12 md:pb-20">
          
          <div className="lg:col-span-5 space-y-8 text-center md:text-left">
            <div className="space-y-4">
              <h2 className="text-white text-3xl md:text-4xl font-black tracking-tighter uppercase">
                ARCHTRONIC <span className="text-emerald-500">SYSTEMS.</span>
              </h2>
              <p className="text-sm md:text-base leading-relaxed max-w-md mx-auto md:mx-0">
                A professionally managed engineering firm specializing in solar power plant commissioning, 
                design, and EPC activities across India since 2017.
              </p>
            </div>
            
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
               <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest text-emerald-400">
                  <ShieldCheck className="w-3.5 h-3.5" /> 150MW+ Installed
               </div>
               <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest text-emerald-400">
                  <Zap className="w-3.5 h-3.5" /> Engineering Excellence
               </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-6 text-center md:text-left">
              <h5 className="text-white text-sm font-black uppercase tracking-[0.2em] md:border-l-2 md:border-emerald-500 md:pl-4">Contact Gateway</h5>
              <div className="space-y-4 flex flex-col items-center md:items-start">
                <a href="tel:+919808170015" className="group flex items-center gap-4 hover:text-white transition-all">
                  <div className="h-10 w-10 rounded-xl bg-emerald-950 flex items-center justify-center group-hover:bg-emerald-600 transition-colors shadow-sm">
                    <Phone className="w-4 h-4 text-emerald-400 group-hover:text-white" />
                  </div>
                  <span className="font-bold">+91 9808170015</span>
                </a>
                <a href="mailto:archtronicsystem@gmail.com" className="group flex items-center gap-4 hover:text-white transition-all">
                  <div className="h-10 w-10 rounded-xl bg-emerald-950 flex items-center justify-center group-hover:bg-emerald-600 transition-colors shadow-sm">
                    <Mail className="w-4 h-4 text-emerald-400 group-hover:text-white" />
                  </div>
                  <span className="font-bold truncate max-w-[250px] md:max-w-none">support@archtronicsystems.com</span>
                </a>
                <div className="group flex items-start gap-4 transition-all">
                {/* Icon Container - Matching your premium theme */}
                <div className="h-10 w-10 shrink-0 rounded-xl bg-emerald-950 flex items-center justify-center group-hover:bg-emerald-600 transition-colors shadow-sm">
                  <MapPin className="w-4 h-4 text-emerald-400 group-hover:text-white" />
                </div>

                {/* Address Text - Professional Typography */}
                <div className="flex flex-col">
                  <span className="text-[10px] font-black uppercase text-emerald-500 tracking-widest mb-1">
                    Corporate Office
                  </span>
                  <address className="not-italic font-bold text-emerald-50/90 leading-relaxed text-xs md:text-sm group-hover:text-white transition-colors">
                    Santpura, Gali No. 2, Govind Puri, <br />
                    Modinagar, Ghaziabad, UP – 201201
                  </address>
                </div>
              </div>
              </div>
            </div>
            
            <div className="space-y-6 text-center md:text-left">
              <h5 className="text-white text-sm font-black uppercase tracking-[0.2em] md:border-l-2 md:border-emerald-500 md:pl-4">Digital Presence</h5>
              <div className="flex justify-center md:justify-start gap-4">
                <Link href="https://www.facebook.com/archtronicsystems" target="_blank" 
                  className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-emerald-500 hover:text-white border border-white/10 transition-all hover:scale-110">
                  <Facebook className="w-5 h-5" />
                </Link>
                <Link href="http://www.youtube.com/@Solarwalegzb" target="_blank" 
                  className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-emerald-500 hover:text-white border border-white/10 transition-all hover:scale-110">
                  <Youtube className="w-5 h-5" />
                </Link>
                
                <Link 
                  href="https://instagram.com/solarwalegzb" 
                  target="_blank" 
                  className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-emerald-500 hover:text-white border border-white/10 transition-all hover:scale-110">
                  <Instagram className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Section: Optimized for Mobile (Centering and Hiding) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 md:mb-20">
          
          <div className="lg:col-span-3 space-y-8 text-center md:text-left">
            <h5 className="text-white text-xs font-black uppercase tracking-[0.2em]">Our Locations</h5>
            <div className="space-y-8">
              <div className="space-y-3">
                <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Sales Hub</p>
                <p className="text-xs font-medium leading-relaxed">38 Radheshyam Vihar 3, Muradnagar, Uttar Pradesh</p>
              </div>
              <div className="space-y-3">
                <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Corporate Head</p>
                <p className="text-xs font-medium leading-relaxed">Santpura, Gali No. 2, Govind Puri, Modinagar, Ghaziabad</p>
              </div>
            </div>
          </div>

          {/* HIDDEN ON MOBILE: Sitemap */}
          <div className="hidden md:block lg:col-span-3 space-y-8">
            <h5 className="text-white text-xs font-black uppercase tracking-[0.2em]">Sitemap</h5>
            <ul className="grid grid-cols-2 lg:grid-cols-1 gap-y-4">
              {['Home', 'About Us', 'Our Services', 'Projects', 'Contact Us', 'Support'].map((item) => (
                <li key={item}>
                  <Link 
                    href={`/${item.toLowerCase().replace(' ', '-')}`} 
                    className="text-xs font-bold hover:text-emerald-400 transition-colors uppercase tracking-wider flex items-center gap-2 group"
                  >
                    <ArrowUpRight className="w-3 h-3 text-emerald-950 group-hover:text-emerald-500 transition-colors" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* HIDDEN ON MOBILE: Recent Works */}
          <div className="hidden md:block lg:col-span-3 space-y-8">
            <h5 className="text-white text-xs font-black uppercase tracking-[0.2em]">Recent Works</h5>
            
            {/* Changed grid-cols-3 to grid-cols-2 to make each image wider */}
            <div className="grid grid-cols-3 gap-4"> 
              {galleryImages.map((src, index) => (
                <div 
                  key={index} 
                  className="aspect-4/3 relative rounded-xl overflow-hidden group cursor-pointer border border-white/10 shadow-2xl transition-all duration-300 hover:border-emerald-500/50"
                >
                  <Image 
                    src={src} 
                    alt={`Solar Project ${index + 1}`} 
                    fill 
                    // Increase quality from default 75 to 95 for maximum sharpness
                    quality={95} 
                    // Tell Next.js to provide a high-res version based on the container width
                    sizes="(max-width: 1200px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-emerald-600/5 group-hover:bg-transparent transition-all" />
                </div>
              ))}
            </div>
          </div>

          {/* HIDDEN ON MOBILE: Join Revolution */}
          <div className="hidden md:block lg:col-span-3 space-y-8">
            <h5 className="text-white text-xs font-black uppercase tracking-[0.2em]">Join Revolution</h5>
            <div className="p-8 rounded-[2rem] bg-emerald-950/30 border border-emerald-900/50 space-y-6">
              <p className="text-xs font-medium leading-relaxed italic text-emerald-100/50">
                "Integrity and commitment drive us today."
              </p>
              <div className="relative">
                <input 
                  type="email" 
                  placeholder="Enter email" 
                  className="w-full bg-emerald-950/50 border border-emerald-800/50 rounded-xl py-4 pl-5 text-[10px] uppercase font-bold tracking-widest text-white focus:outline-none focus:border-emerald-500"
                />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 h-10 w-10 bg-emerald-500 rounded-lg flex items-center justify-center hover:bg-emerald-400 transition-all text-white shadow-lg">
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

        </div>

      {/* Bottom Bar: Professional Credit */}
      <div className="border-t border-emerald-900/30 pt-10 mt-12 text-center flex justify-center items-center text-[10px] md:text-xs font-black text-emerald-500/40 uppercase tracking-[0.2em]">
        
        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3">
          <p className="whitespace-nowrap">
            &copy; {currentYear} ARCHTRONIC SYSTEMS, ALL RIGHTS RESERVED
          </p>
          
          <span className="hidden sm:inline opacity-30">|</span>
          
          <Link href="/privacy-policy" className="hover:text-emerald-400 transition-colors whitespace-nowrap">
            Privacy Policy
          
          <span className="hidden sm:inline opacity-30"> | </span>
            Disclaimer
          </Link>

        </div>

      </div>
      </div>
    </footer>
  );
};

export default Footer;