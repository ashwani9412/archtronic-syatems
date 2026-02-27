"use client"

import React from 'react'
import { ArrowRight, Star, ShieldCheck } from 'lucide-react'
import { Button } from "@/components/ui/button"
import Link from 'next/link'

const HeroBanner = () => {
  return (
    <section className="relative w-full min-h-[90vh] flex flex-col items-center justify-center overflow-hidden bg-white px-6 py-12">
      {/* Background Video - High Clarity */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute z-0 w-full h-full object-cover opacity-90"
      >
        <source src="/Hero.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Light Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 z-10" />

      {/* Main Content */}
      <div className="relative z-20 w-full max-w-6xl mx-auto flex flex-col items-center text-center space-y-8 md:space-y-10">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-emerald-600/40 backdrop-blur-md border border-white/20 px-5 py-2 rounded-full">
          <ShieldCheck className="w-5 h-5 text-emerald-300" />
          <span className="text-white text-[10px] md:text-xs font-black uppercase tracking-[0.25em]">
            Professional Engineering Since 2017
          </span>
        </div>

        {/* Large Typography Restored */}
        <div className="space-y-6">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[1.05] tracking-tight drop-shadow-2xl">
            Engineering a <br />
            <span className="text-emerald-400">Greener Future.</span>
          </h1>
          
          <p className="text-lg md:text-2xl font-semibold text-white max-w-3xl mx-auto leading-relaxed drop-shadow-lg opacity-95">
            Expert commissioning of solar plants with over <strong>150MW+</strong> installed nationwide. 
            Delivering global engineering excellence on time.
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-5 w-full sm:w-auto">
          <Link href={'/housing-subsidy'}>
          <Button className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white rounded-full px-10 py-8 text-xl font-black transition-all shadow-2xl hover:scale-105">
            Our Solutions
            <ArrowRight className="ml-2 h-6 w-6" />
          </Button>
          </Link>
          <Link href={'/projects'}>
          <Button variant="outline" className="w-full sm:w-auto bg-white/10 backdrop-blur-md border-white/40 text-white hover:bg-white/20 rounded-full px-10 py-8 text-xl font-black transition-all">
            View Projects
          </Button>
          </Link>
        </div>

        {/* Google Review Card - Safe Flow Positioning */}
        {/* <div className="pt-10 md:pt-16 w-full flex justify-center">
          <div className="bg-white/95 backdrop-blur-md rounded-2xl p-5 shadow-2xl flex items-center gap-5 border border-emerald-100 max-w-lg w-full transition-transform hover:scale-105">
            <div className="bg-white p-2 rounded-full shadow-sm flex-shrink-0">
              <svg className="w-10 h-10 md:w-12 md:h-12" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
            </div>
            <div className="text-left">
              <p className="text-slate-900 font-black text-sm md:text-base leading-tight">
                Trusted by 6000+ Customers
              </p>
              <div className="flex items-center gap-1.5 mt-1.5">
                <span className="text-slate-600 text-xs md:text-sm font-bold uppercase">Rated 4.8</span>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 md:w-4 h-4 fill-emerald-500 text-emerald-500" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div> */}
      </div>
    </section>
  )
}

export default HeroBanner