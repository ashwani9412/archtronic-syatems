"use client"

import React from 'react'
import Link from 'next/link'
import { 
  MapPin, Clock, Phone, Facebook, Linkedin, Instagram 
} from 'lucide-react'

const Header = () => {
  return (
    <header className="w-full">
      {/* --- TOPBAR --- */}
      {/* Updated to Emerald-950 for a deep, professional Green theme */}
      <div className="w-full bg-[#022c22] text-emerald-50/80 py-2.5 border-b border-emerald-900/50">
        <div className="container mx-auto px-4 lg:px-12">
          <div className="flex justify-between items-center text-[10px] md:text-xs font-medium uppercase tracking-wider">
            
            {/* Left Side: Location & Hours */}
            <div className="flex items-center gap-4 md:gap-6">
              <div className="hidden md:flex items-center gap-2 hover:text-emerald-400 transition-colors">
                <MapPin className="w-3.5 h-3.5 text-emerald-500" />
                <span>Muradnagar, Ghaziabad</span>
              </div>
              <div className="flex items-center gap-2 hover:text-emerald-400 transition-colors">
                <Clock className="w-3.5 h-3.5 text-emerald-500" />
                <span>Mon - Sat: 9AM - 9PM</span>
              </div>
            </div>

            {/* Right Side: Phone & Socials */}
            <div className="flex items-center gap-3 md:gap-5">
              <a 
                href="tel:+919808170015" 
                className="flex items-center gap-2 hover:text-emerald-300 transition-colors group"
              >
                <Phone className="w-3.5 h-3.5 text-emerald-500 group-hover:animate-pulse" />
                <span className="hidden sm:inline font-bold">+91 9808170015</span>
              </a>
              
              {/* Social Icons with Emerald divider */}
              <div className="flex items-center border-l border-emerald-800/50 ml-2 pl-3 md:ml-4 md:pl-4 gap-3">
                <Link href="#" className="hover:text-emerald-400 transition-all hover:-translate-y-0.5">
                  <Facebook className="w-3.5 h-3.5" />
                </Link>
                <Link href="#" className="hover:text-emerald-400 transition-all hover:-translate-y-0.5">
                  <Linkedin className="w-3.5 h-3.5" />
                </Link>
                <Link 
                  href="https://instagram.com/solarwalegzb" 
                  target="_blank" 
                  className="hover:text-emerald-400 transition-all hover:-translate-y-0.5"
                >
                  <Instagram className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header