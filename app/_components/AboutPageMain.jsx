"use client"

import React from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { 
  ShieldCheck, 
  Zap, 
  Users, 
  Target, 
  Award, 
  Globe, 
  CheckCircle2, 
  ArrowRight,
  Briefcase,
  History
} from 'lucide-react'
import { Button } from "@/components/ui/button"
import Link from 'next/link'

const AboutPageMain = () => {
  const stats = [
    { label: "Sector Expertise", value: "10+ Yrs", icon: History, delay: 0.1 },
    { label: "DC Work Done", value: "100MW+", icon: Zap, delay: 0.2 },
    { label: "Module Mounting", value: "150MW+", icon: ShieldCheck, delay: 0.3 },
    { label: "Award Recognition", value: "15+", icon: Award, delay: 0.4 }
  ];

  const values = [
    { title: "Integrity", desc: "Building long-lasting goodwill through honest engineering.", icon: ShieldCheck },
    { title: "Innovation", desc: "Solving unsolved problems with Technically advanced ideas.", icon: Zap },
    { title: "Teamwork", desc: "Fostering a participative management & Kaizen culture.", icon: Users },
    { title: "Commitment", desc: "Ensuring timely execution and 24/7 information sharing.", icon: Briefcase }
  ];

  return (
    <main className="w-full bg-white">
      {/* SECTION 1: INDUSTRIAL HERO */}
      <section className="relative min-h-[70vh] flex items-center bg-[#022c22] overflow-hidden">
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="max-w-4xl">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-400 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest mb-8"
            >
              <Globe className="w-4 h-4" />
              Standardizing Global Excellence
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-5xl md:text-8xl font-black text-white leading-[0.9] tracking-tighter mb-8"
            >
              OVER A DECADE OF <br />
              <span className="text-emerald-500">SOLAR INNOVATION.</span>
            </motion.h1>
            <p className="text-emerald-100/70 text-lg md:text-xl font-medium max-w-2xl leading-relaxed">
              Archtronic Systems, established in 2017, is backed by professional engineers 
              dedicated to high-quality solar power plant commissioning across India.
            </p>
          </div>
        </div>
        {/* Abstract Backdrop */}
        <div className="absolute right-0 bottom-0 w-1/2 h-full opacity-20 pointer-events-none">
           <div className="absolute inset-0 bg-gradient-to-t from-emerald-500/40 to-transparent blur-3xl rounded-full translate-x-1/2 translate-y-1/2" />
        </div>
      </section>

      {/* SECTION 2: THE TRACK RECORD (STATS) */}
      <section className="py-12 bg-slate-50 border-b border-slate-100">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: stat.delay }}
                className="text-center md:text-left"
              >
                <div className="flex items-center gap-4 justify-center md:justify-start">
                  <stat.icon className="w-6 h-6 text-emerald-600" />
                  <span className="text-3xl md:text-4xl font-black text-slate-900">{stat.value}</span>
                </div>
                <p className="text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-[0.2em] mt-2">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: STORY & PHILOSOPHY */}
      <section className="py-24">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="rounded-[3rem] overflow-hidden shadow-2xl">
                <Image 
                  src="/img/about.jpg" 
                  alt="Archtronic Engineering Team" 
                  width={800} height={600}
                  className="w-full h-[600px] object-cover"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 bg-[#022c22] p-10 rounded-[2.5rem] shadow-2xl hidden xl:block text-white max-w-xs">
                 <p className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-2">Our Motto</p>
                 <p className="font-bold leading-relaxed">
                   "Committed to providing unmatched service and reliability."
                 </p>
              </div>
            </div>

            <div className="space-y-8">
              <div className="space-y-4">
                <h6 className="text-emerald-600 font-black uppercase tracking-[0.3em] text-xs">The Archtronic Heritage</h6>
                <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight">
                  Engineering Global Standards Since 2017
                </h2>
                <p className="text-slate-500 text-lg leading-relaxed">
                  We are a professionally managed company engaged in commissioning solar power plants 
                  all over India. Our focus is to provide innovative, high-quality services including 
                  design, erection, and project management.
                </p>
              </div>

              <div className="space-y-4 pt-6">
                {[
                  "Expertise in On-Grid & Off-Grid Solutions",
                  "Dedicated Teams for Design, Drawings & Installation",
                  "Proven Track Record with 150MW+ Success"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 group">
                    <div className="h-6 w-6 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <span className="text-slate-700 font-bold text-sm">{item}</span>
                  </div>
                ))}
              </div>
              <Link href={'/projects'}>
              <Button className="bg-[#022c22] hover:bg-emerald-900 text-white px-10 py-7 rounded-2xl font-black text-sm uppercase tracking-widest shadow-2xl transition-transform hover:scale-105 active:scale-95">
                Explore Our Projects <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: VISION & VALUES (GRID) */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h6 className="text-emerald-600 font-black uppercase tracking-widest text-xs mb-4">Foundation & Culture</h6>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight">
              Values That Drive The Future
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((val, i) => (
              <div key={i} className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-2xl transition-all group">
                <div className="h-14 w-14 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600 mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                  <val.icon className="w-6 h-6" />
                </div>
                <h4 className="text-xl font-black text-slate-900 mb-3">{val.title}</h4>
                <p className="text-slate-500 text-sm leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>

          {/* Vision/Objective Banner */}
          <div className="mt-16 grid lg:grid-cols-2 gap-8">
            <div className="bg-[#022c22] p-12 rounded-[3rem] text-white">
              <Target className="w-12 h-12 text-emerald-400 mb-6" />
              <h3 className="text-2xl font-black mb-4 uppercase tracking-widest">Our Vision</h3>
              <p className="text-emerald-100/60 leading-relaxed font-medium">
                To grow Archtronic into a globally recognized leadership position in the solar sector, 
                setting new benchmarks with professionalism, speed, and trust.
              </p>
            </div>
            <div className="bg-emerald-600 p-12 rounded-[3rem] text-white">
              <Users className="w-12 h-12 text-emerald-200 mb-6" />
              <h3 className="text-2xl font-black mb-4 uppercase tracking-widest">Our Culture</h3>
              <p className="text-emerald-50 leading-relaxed font-medium">
                We foster a participative management environment with 24x7 information sharing and an 
                eco-friendly office culture that empowers every team member.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: CALL TO ACTION */}
      <section className="py-24 relative overflow-hidden">
         <div className="container mx-auto px-6 lg:px-12">
            <div className="bg-slate-900 rounded-[4rem] p-12 md:p-24 text-center text-white relative z-10 shadow-3xl">
               <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">
                 Shaping the Future <br /> of Solar Energy
               </h2>
               <p className="text-slate-400 max-w-2xl mx-auto text-lg mb-12">
                 Join our network of **recognized clients** and shift your residential or industrial 
                 load to a reliable, clean energy plant.
               </p>
               <Link href={'/contact'}>
               <button className="bg-emerald-500 hover:bg-emerald-400 text-white px-12 py-7 rounded-2xl font-black text-lg shadow-xl shadow-emerald-500/20 transition-transform hover:scale-105 active:scale-95">
                 Contact Business Development
               </button>
               </Link>
            </div>
         </div>
         {/* Background Decoration */}
         <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full translate-x-1/2 -translate-y-1/2 blur-3xl" />
      </section>
    </main>
  )
}

export default AboutPageMain