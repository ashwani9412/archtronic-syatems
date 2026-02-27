"use client"

import React from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { 
  Zap, 
  BatteryCharging, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  IndianRupee,
  RefreshCw,
  Activity,
  Award,
  Globe
} from 'lucide-react'
import { Button } from "@/components/ui/button"
import Link from 'next/link'

const HybridSolar = () => {
  const currentYear = new Date().getFullYear();

  const benefits = [
    { 
      title: "Uninterrupted Power", 
      desc: "Automatically switches between solar, battery, and grid to ensure zero blackouts.", 
      icon: Zap 
    },
    { 
      title: "Smart Savings", 
      desc: "Prioritizes self-consumption of stored energy during peak grid tariff hours to lower bills.", 
      icon: IndianRupee 
    },
    { 
      title: "Grid Feedback", 
      desc: "Supports net-metering, allowing you to sell excess power back to the grid for credits.", 
      icon: RefreshCw 
    },
    { 
      title: "Full Backup", 
      desc: "Unlike on-grid systems, your house stays lit even during total grid failure.", 
      icon: BatteryCharging 
    }
  ];

  return (
    <main className="w-full bg-white">
      {/* SECTION 1: INDUSTRIAL HERO (Using /img/civil.png) */}
      <section className="relative h-[65vh] md:h-[80vh] flex items-center bg-slate-900 overflow-hidden">
        <Image 
          src="/img/civil.png" 
          alt="Archtronic Structural Engineering" 
          fill 
          className="object-cover opacity-50 transition-all duration-1000"
          priority
        />
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-400 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest mb-8 backdrop-blur-md">
              <ShieldCheck className="w-4 h-4" /> 150MW+ Structural Excellence
            </div>
            <h1 className="text-5xl md:text-8xl font-black text-white leading-[0.9] tracking-tighter mb-8">
              HYBRID SOLAR: <br /> <span className="text-emerald-500 text-glow">ULTIMATE SECURITY.</span>
            </h1>
            <p className="text-emerald-50 text-lg md:text-xl font-medium border-l-4 border-emerald-500 pl-6 max-w-2xl leading-relaxed">
              Experience the best of both worlds. The reliability of grid-connectivity paired 
              with the absolute independence of battery backup.
            </p>
            <Link href={'/contact'}>
            <Button className="mt-12 bg-emerald-500 hover:bg-emerald-400 text-white px-12 py-8 rounded-2xl font-black text-lg shadow-2xl shadow-emerald-500/20 transition-transform hover:scale-105 active:scale-95">
              Consult an Engineer
            </Button>
            </Link>
          </motion.div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/40 to-transparent pointer-events-none" />
      </section>

      {/* SECTION 2: THE HYBRID ADVANTAGE (GRID) */}
      <section className="py-24 bg-slate-50 border-b border-slate-100">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl md:text-6xl font-black text-slate-900 tracking-tight mb-6">Why Choose Hybrid?</h2>
            <p className="text-slate-500 font-medium">Standardized for homes requiring 24/7 reliability and grid integration.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((item, i) => (
              <div key={i} className="group bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500">
                <div className="h-14 w-14 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 mb-8 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                  <item.icon className="w-7 h-7" />
                </div>
                <h4 className="text-xl font-black text-slate-900 mb-4 tracking-tight">{item.title}</h4>
                <p className="text-slate-500 text-sm leading-relaxed font-medium">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: TECHNICAL INTEGRATION (Dual Flow) */}
      <section className="py-24">
        <div className="container mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight leading-tight uppercase">
              Smart Flow <br /> <span className="text-emerald-600">Technology.</span>
            </h2>
            <p className="text-slate-500 font-medium text-lg leading-relaxed">
              Archtronic Hybrid Inverters act as the system's brain, intelligently managing power 
              between the panels, the grid, and your battery bank.
            </p>
            <div className="space-y-6">
               <div className="flex items-start gap-4">
                  <div className="h-8 w-8 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-600 shrink-0"><Activity size={18} /></div>
                  <p className="text-slate-700 font-bold">Automatic Switchover: Under 10ms transfer time during grid failures.</p>
               </div>
               <div className="flex items-start gap-4">
                  <div className="h-8 w-8 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-600 shrink-0"><ShieldCheck size={18} /></div>
                  <p className="text-slate-700 font-bold">Battery Life Management: Deep-discharge protection for Lithium-ion banks.</p>
               </div>
            </div>
          </div>
          <div className="relative aspect-square rounded-[4rem] overflow-hidden shadow-3xl border-8 border-slate-50">
             <Image src="/img/img10.jpg" alt="Battery Integration" fill className="object-cover" />
             <div className="absolute inset-0 bg-emerald-900/10 hover:bg-transparent transition-all" />
          </div>
        </div>
      </section>

      {/* SECTION 4: ROI & ROI INSIGHTS */}
      <section className="py-24 bg-[#022c22] text-white">
        <div className="container mx-auto px-6 lg:px-12 text-center">
          <h2 className="text-3xl md:text-5xl font-black mb-16 uppercase tracking-tight">The Hybrid ROI Outlook</h2>
          <div className="grid md:grid-cols-3 gap-12">
            <div className="p-8 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-sm">
               <h3 className="text-5xl font-black text-emerald-400 mb-2">4-6 Yrs</h3>
               <p className="text-xs font-bold uppercase tracking-widest text-emerald-100/50">Payback Period</p>
            </div>
            <div className="p-8 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-sm">
               <h3 className="text-5xl font-black text-emerald-400 mb-2">10-12 Yrs</h3>
               <p className="text-xs font-bold uppercase tracking-widest text-emerald-100/50">Inverter Life</p>
            </div>
            <div className="p-8 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-sm">
               <h3 className="text-5xl font-black text-emerald-400 mb-2">₹1.17L+</h3>
               <p className="text-xs font-black uppercase tracking-widest text-emerald-100/50">Potential MNRE Subsidy</p>
            </div>
          </div>
          <p className="mt-12 text-emerald-100/60 max-w-2xl mx-auto text-sm italic font-medium">
            *Payback depends on local grid tariffs and battery type (Lithium vs Lead-acid).
          </p>
        </div>
      </section>

      {/* SECTION 5: TRUSTED EPC PARTNER */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex items-center gap-6">
             <div className="h-20 w-20 bg-emerald-50 rounded-[2rem] flex items-center justify-center text-emerald-600"><Award size={40} /></div>
             <div>
                <p className="text-3xl font-black text-slate-900 tracking-tight leading-none mb-1">ISO 9001:2015 CERTIFIED</p>
                <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Nationwide Service Network Across India</p>
             </div>
          </div>
          <Link href={'/contact'}>
          <Button className="bg-[#022c22] text-white px-12 py-7 rounded-2xl font-black text-lg uppercase tracking-widest shadow-2xl transition-transform hover:scale-105 active:scale-95">
             Get A Hybrid Audit <ArrowRight className="ml-2" />
          </Button>
          </Link>
        </div>
      </section>
    </main>
  )
}

export default HybridSolar