"use client"

import React from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ShieldCheck, Zap, Users, Target, Award, Globe } from 'lucide-react'
import Link from 'next/link'

const AboutPage = () => {
  const stats = [
    { label: "Years Experience", value: "10+", icon: Award },
    { label: "DC Work Completed", value: "100MW+", icon: Zap },
    { label: "Module Mounting", value: "150MW+", icon: ShieldCheck },
    { label: "Nationwide Service", icon: Globe }
  ];

  return (
    <main className="w-full bg-white">
      {/* Section 1: Hero Header */}
      <section className="relative py-20 bg-[#022c22] overflow-hidden">
        <div className="container mx-auto px-6 lg:px-12 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black text-white mb-6"
          >
            Engineering Global <br />
            <span className="text-emerald-400">Solar Excellence</span>
          </motion.h1>
          <p className="text-emerald-100/80 max-w-2xl mx-auto text-lg font-medium">
            Archtronic Systems, established in 2017, is a professionally managed company 
            dedicated to innovative solar power plant commissioning across India.
          </p>
        </div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-emerald-500 via-transparent to-transparent" />
        </div>
      </section>

      {/* Section 2: Core Philosophy */}
      <section className="py-20">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 border-l-4 border-emerald-600 pl-6">
                Our Story & Expertise
              </h2>
              <p className="text-slate-600 leading-relaxed text-lg">
                Having professional engineers who have been working in the solar sector for more than 10 years, 
                Archtronic Systems provides highly innovative services in design, erection, supervision, 
                and project management.
              </p>
              <div className="grid grid-cols-2 gap-6 pt-4">
                {stats.map((stat, i) => (
                  <div key={i} className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
                    <stat.icon className="w-6 h-6 text-emerald-600 mb-2" />
                    <p className="text-2xl font-black text-slate-900">{stat.value || "24/7"}</p>
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl border-8 border-emerald-50">
                <Image 
                  src="/img/about-main.png" 
                  alt="Commercial Solar Project" 
                  width={600} 
                  height={500}
                  className="w-full h-[450px] object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 hidden md:block">
                <p className="text-sm font-bold text-emerald-600 uppercase">Commercial Solutions</p>
                <p className="text-slate-500 text-xs">Global Engineering Standards</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Vision & Values (Green Cards) */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-all">
              <Target className="w-12 h-12 text-emerald-600 mb-6" />
              <h4 className="text-xl font-black text-slate-900 mb-4">Our Vision</h4>
              <p className="text-slate-500 text-sm leading-relaxed">
                To be pioneers in India for all new solar ventures and create a company that stands 
                for professional integrity and respectability.
              </p>
            </div>
            <div className="bg-[#022c22] p-10 rounded-3xl shadow-xl text-white">
              <Users className="w-12 h-12 text-emerald-400 mb-6" />
              <h4 className="text-xl font-black mb-4">Archtronic Culture</h4>
              <ul className="text-emerald-50/70 text-sm space-y-3">
                <li className="flex items-center gap-2">• Participative Management</li>
                <li className="flex items-center gap-2">• Team work & Kaizen</li>
                <li className="flex items-center gap-2">• 24/7 Communication sharing</li>
              </ul>
            </div>
            <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-all">
              <Zap className="w-12 h-12 text-emerald-600 mb-6" />
              <h4 className="text-xl font-black text-slate-900 mb-4">Our Objectives</h4>
              <p className="text-slate-500 text-sm leading-relaxed">
                To solve unsolved problems innovatively and preserve and improve human life 
                through clean, sustainable energy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Housing Solutions Section */}
      <section className="py-20">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 rounded-3xl overflow-hidden shadow-2xl relative">
              <Image 
                src="/img/residential.png" 
                alt="Housing Solar Solution" 
                width={600} 
                height={500}
                className="w-full h-[450px] object-cover"
              />
              <div className="absolute inset-0 bg-emerald-900/10 hover:bg-transparent transition-all" />
            </div>
            <div className="order-1 lg:order-2 space-y-6">
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 leading-tight">
                Residential & Captive <br />
                <span className="text-emerald-600">Solar Plants</span>
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Archtronic has been a pioneer in growing solar industrial solutions, helping factories and 
                homeowners move away from captive diesel plants to reliable solar power plants.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-emerald-100 rounded-lg"><ShieldCheck className="w-5 h-5 text-emerald-700" /></div>
                  <p className="text-sm font-bold text-slate-700">Highest Degree of Customer Satisfaction</p>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-emerald-100 rounded-lg"><Zap className="w-5 h-5 text-emerald-700" /></div>
                  <p className="text-sm font-bold text-slate-700">Nationwide Reliable Service Network</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Call to Action */}
      <section className="py-20 bg-emerald-600 text-center">
        <div className="container mx-auto px-6 lg:px-12">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-8">
            Ready for the Solar Revolution?
          </h2>
          <Link href={'/contact'}>
          <button className="bg-[#022c22] text-white px-10 py-5 rounded-2xl font-bold text-lg hover:scale-105 transition-transform shadow-2xl">
            Contact Head Business Development
          </button>
          </Link>
        </div>
      </section>
    </main>
  )
}

export default AboutPage;