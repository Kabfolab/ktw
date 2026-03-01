/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { 
  BookOpen, 
  Shield, 
  Users, 
  Award, 
  Globe, 
  CheckCircle2, 
  MapPin, 
  Phone, 
  MessageCircle,
  ChevronRight,
  Star,
  GraduationCap,
  Heart,
  BookMarked,
  Languages
} from "lucide-react";

const SectionHeading = ({ title, subtitle, light = false }: { title: string, subtitle?: string, light?: boolean }) => (
  <div className="text-center mb-16">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`text-4xl md:text-5xl font-serif mb-4 ${light ? 'text-white' : 'text-emerald-900'}`}
    >
      {title}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className={`max-w-2xl mx-auto text-lg ${light ? 'text-emerald-100' : 'text-emerald-700'}`}
      >
        {subtitle}
      </motion.p>
    )}
    <div className={`section-divider ${light ? 'bg-gold-500' : ''}`} />
  </div>
);

const Card = ({ children, className = "" }: { children: React.ReactNode, className?: string, key?: React.Key }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className={`bg-white p-8 rounded-2xl shadow-sm border border-emerald-50 hover:shadow-md transition-shadow ${className}`}
  >
    {children}
  </motion.div>
);

export default function App() {
  const whatsappUrl = "https://wa.me/2348135451872";

  return (
    <div className="min-h-screen font-sans">
      {/* Sticky Apply Now for Mobile */}
      <div className="md:hidden fixed bottom-6 right-6 z-50">
        <a 
          href={whatsappUrl}
          className="bg-emerald-700 text-white p-4 rounded-full shadow-lg flex items-center justify-center hover:bg-emerald-800 transition-colors"
        >
          <MessageCircle className="w-6 h-6" />
        </a>
      </div>

      {/* Hero Section */}
      <header className="relative min-h-screen flex flex-col">
        <nav className="absolute top-0 w-full z-20 px-6 py-8 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gold-500 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-emerald-900 font-bold text-xl">KTW</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-white font-serif text-lg leading-tight">Kulliyyatu Tahfeedhil Wahyain</h1>
              <p className="text-gold-500 text-xs tracking-widest uppercase">Nigeria</p>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <a href="#mission" className="text-white hover:text-gold-500 transition-colors hidden md:block">Our Mission</a>
            <a href="#programmes" className="text-white hover:text-gold-500 transition-colors hidden md:block">Programmes</a>
            <a 
              href={whatsappUrl}
              className="bg-gold-500 text-emerald-900 px-6 py-2 rounded-full font-semibold hover:bg-white transition-all shadow-lg"
            >
              Apply Now
            </a>
          </div>
        </nav>

        <div className="relative flex-grow flex items-center justify-center overflow-hidden">
          {/* Background Image with Overlay */}
          <div className="absolute inset-0 z-0">
            <img 
              src="https://picsum.photos/seed/islamic-edu/1920/1080?blur=2" 
              alt="Islamic Architecture" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-emerald-900/80 backdrop-blur-[2px]" />
          </div>

          <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-gold-500 font-mono tracking-[0.3em] uppercase mb-6 text-sm md:text-base">
                Knowledge Before Action
              </p>
              <h2 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-8 leading-tight">
                Shaping Scholars. <br />
                <span className="italic text-gold-500">Preserving Revelation.</span>
              </h2>
              <p className="text-emerald-100 text-lg md:text-xl max-w-3xl mx-auto mb-12 leading-relaxed">
                Welcome to Kulliyyatu Tahfeedhil Wahyain Nigeria, a distinguished center of learning in Ede, Osun State, dedicated to producing upright, knowledgeable, and globally competent Muslims.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href={whatsappUrl}
                  className="bg-gold-500 text-emerald-900 px-10 py-4 rounded-full text-lg font-bold hover:bg-white transition-all flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  Apply via WhatsApp
                </a>
                <a 
                  href="#mission"
                  className="border border-white/30 text-white px-10 py-4 rounded-full text-lg font-semibold hover:bg-white/10 transition-all"
                >
                  Explore Our Mission
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </header>

      {/* Vision & Mission Section */}
      <section id="mission" className="py-24 bg-emerald-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-gold-600 font-semibold tracking-widest uppercase text-sm">Our Foundation</span>
              <h2 className="text-4xl md:text-5xl font-serif text-emerald-900 mt-4 mb-8">Vision & Mission</h2>
              <p className="text-emerald-800 text-lg mb-8 leading-relaxed italic border-l-4 border-gold-500 pl-6">
                "To be a globally recognized center of excellence in Islamic education, producing graduates capable of addressing contemporary challenges while firmly upholding core Islamic teachings."
              </p>
              <div className="space-y-6">
                {[
                  "Complete mastery of Ṣaḥīḥ al-Bukhārī & Ṣaḥīḥ Muslim",
                  "Dual Islamic and Western certifications",
                  "Bridging traditional scholarship with global education",
                  "Cultivating a new generation of authentic Islamic scholars"
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="mt-1 bg-emerald-100 p-1 rounded-full">
                      <CheckCircle2 className="w-5 h-5 text-emerald-700" />
                    </div>
                    <p className="text-emerald-900 font-medium">{item}</p>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://picsum.photos/seed/ktw-vision/800/800" 
                  alt="Students learning" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-white p-8 rounded-2xl shadow-xl max-w-xs hidden md:block border border-emerald-50">
                <p className="text-emerald-900 font-serif text-xl mb-2">Knowledge Before Action</p>
                <p className="text-emerald-600 text-sm">Our motto drives every academic and spiritual pursuit at KTW Nigeria.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* The KTW Distinction Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading 
            title="The KTW Distinction" 
            subtitle="What sets our institution apart as a premier center for Islamic and Western excellence."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Globe, title: "Integrated Studies", desc: "Dual Islamic & Western excellence across all levels." },
              { icon: Shield, title: "Total Segregation", desc: "Separate hostels and learning spaces for males and females." },
              { icon: Heart, title: "Serene Environment", desc: "Clean, secure, and spiritually uplifting boarding facilities." },
              { icon: Users, title: "Structured Discipline", desc: "Routines that nurture spirituality and academic rigor." },
              { icon: Award, title: "Authentic Qur’an Ijāzah", desc: "Awarded upon verification by qualified scholars." },
              { icon: Star, title: "International Certification", desc: "Recognized by Huffadhul Wahyain (Saudi Arabia)." },
              { icon: BookMarked, title: "Itqān Hifẓ Programme", desc: "Advanced track including verse and page numbers." },
              { icon: GraduationCap, title: "Complete Pathway", desc: "Primary through Senior Secondary in both systems." },
              { icon: Languages, title: "Technical Skills", desc: "Programming and modern professional courses integrated." }
            ].map((item, i) => (
              <Card key={i} className="group">
                <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-emerald-700 transition-colors">
                  <item.icon className="w-7 h-7 text-emerald-700 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-serif text-emerald-900 mb-3">{item.title}</h3>
                <p className="text-emerald-700 leading-relaxed">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Scholarly Model Section */}
      <section className="py-24 bg-emerald-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5"/>
            </pattern>
            <rect width="100" height="100" fill="url(#grid)" />
          </svg>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <SectionHeading 
            title="Our Scholarly Model" 
            subtitle="Bridging traditional Islamic scholarship with modern global education through a structured academic framework."
            light
          />
          
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10">
                <h3 className="text-2xl font-serif text-gold-500 mb-6 flex items-center gap-3">
                  <BookOpen className="w-6 h-6" />
                  Qur’an & Hadith Mastery
                </h3>
                <ul className="space-y-4 text-emerald-100">
                  <li className="flex items-start gap-3">
                    <div className="mt-1.5 w-1.5 h-1.5 bg-gold-500 rounded-full shrink-0" />
                    <span>Memorization with <strong className="text-white">Itqān (precision)</strong> and understanding.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="mt-1.5 w-1.5 h-1.5 bg-gold-500 rounded-full shrink-0" />
                    <span>Advanced Track: Verse and page-number memorization.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="mt-1.5 w-1.5 h-1.5 bg-gold-500 rounded-full shrink-0" />
                    <span>Complete memorization of <strong className="text-white">Ṣaḥīḥ al-Bukhārī</strong> and <strong className="text-white">Ṣaḥīḥ Muslim</strong>.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="mt-1.5 w-1.5 h-1.5 bg-gold-500 rounded-full shrink-0" />
                    <span>Study of essential texts like Hisn al-Muslim and major mutūn.</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10">
                <h3 className="text-2xl font-serif text-gold-500 mb-6 flex items-center gap-3">
                  <Languages className="w-6 h-6" />
                  Language & Modern Skills
                </h3>
                <ul className="space-y-4 text-emerald-100">
                  <li className="flex items-start gap-3">
                    <div className="mt-1.5 w-1.5 h-1.5 bg-gold-500 rounded-full shrink-0" />
                    <span><strong className="text-white">Arabic:</strong> Comprehensive Grammar & Morphology.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="mt-1.5 w-1.5 h-1.5 bg-gold-500 rounded-full shrink-0" />
                    <span><strong className="text-white">English:</strong> International Standard Proficiency.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="mt-1.5 w-1.5 h-1.5 bg-gold-500 rounded-full shrink-0" />
                    <span>Programming and Western-aligned technical courses.</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex flex-col justify-center">
              <div className="relative p-1 bg-gradient-to-br from-gold-500 to-emerald-700 rounded-3xl">
                <div className="bg-emerald-900 rounded-[calc(1.5rem-1px)] p-10">
                  <h4 className="text-3xl font-serif text-white mb-6">The Golden Bridge</h4>
                  <p className="text-emerald-100 text-lg leading-relaxed mb-8">
                    Our model ensures that revelation is not just memorized, but preserved and practiced. We prepare students to be leaders who can navigate the modern world without losing their spiritual compass.
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-white/5 rounded-xl">
                      <p className="text-gold-500 text-3xl font-serif mb-1">100%</p>
                      <p className="text-xs uppercase tracking-widest">Integrated</p>
                    </div>
                    <div className="text-center p-4 bg-white/5 rounded-xl">
                      <p className="text-gold-500 text-3xl font-serif mb-1">Dual</p>
                      <p className="text-xs uppercase tracking-widest">Certification</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programmes Section */}
      <section id="programmes" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading 
            title="Specialized Programmes" 
            subtitle="Tailored educational paths designed for different stages of growth and scholarly pursuit."
          />
          
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Pious Wife Programme */}
            <Card className="flex flex-col h-full border-t-4 border-t-gold-500">
              <div className="mb-6">
                <span className="bg-emerald-50 text-emerald-700 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Women's Specialization</span>
              </div>
              <h3 className="text-2xl font-serif text-emerald-900 mb-4">Pious Wife Programme</h3>
              <p className="text-emerald-700 mb-8 text-sm">Nurturing women with strong faith, practical knowledge, and essential life skills.</p>
              
              <div className="space-y-6 flex-grow">
                <div>
                  <h4 className="text-emerald-900 font-bold text-sm uppercase tracking-widest mb-3">Focus Areas</h4>
                  <ul className="space-y-2 text-sm text-emerald-800">
                    <li className="flex items-center gap-2"><div className="w-1 h-1 bg-gold-500 rounded-full" /> Qur’an Memorization & Revision</li>
                    <li className="flex items-center gap-2"><div className="w-1 h-1 bg-gold-500 rounded-full" /> Tajwīd & Qirā’āt Mastery</li>
                    <li className="flex items-center gap-2"><div className="w-1 h-1 bg-gold-500 rounded-full" /> Tawḥīd, Fiqh & Akhlāq</li>
                    <li className="flex items-center gap-2"><div className="w-1 h-1 bg-gold-500 rounded-full" /> Family Leadership Skills</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-emerald-900 font-bold text-sm uppercase tracking-widest mb-3">Outcome</h4>
                  <p className="text-sm text-emerald-700 italic">Empowered women equipped to lead families and contribute positively to society.</p>
                </div>
              </div>
              <a href={whatsappUrl} className="mt-8 text-emerald-700 font-bold flex items-center gap-2 hover:text-gold-600 transition-colors">
                Inquire Now <ChevronRight className="w-4 h-4" />
              </a>
            </Card>

            {/* Little Scholars Programme */}
            <Card className="flex flex-col h-full border-t-4 border-t-emerald-700">
              <div className="mb-6">
                <span className="bg-emerald-50 text-emerald-700 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Primary Level</span>
              </div>
              <h3 className="text-2xl font-serif text-emerald-900 mb-4">Little Scholars</h3>
              <p className="text-emerald-700 mb-8 text-sm">For children aged 7+ years. A 3-year foundation in both systems.</p>
              
              <div className="space-y-6 flex-grow">
                <div>
                  <h4 className="text-emerald-900 font-bold text-sm uppercase tracking-widest mb-3">Features</h4>
                  <ul className="space-y-2 text-sm text-emerald-800">
                    <li className="flex items-center gap-2"><div className="w-1 h-1 bg-gold-500 rounded-full" /> Hifẓ with Tajwīd</li>
                    <li className="flex items-center gap-2"><div className="w-1 h-1 bg-gold-500 rounded-full" /> Selected Ahādīth & Adhkār</li>
                    <li className="flex items-center gap-2"><div className="w-1 h-1 bg-gold-500 rounded-full" /> Moral & Character Training</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-emerald-900 font-bold text-sm uppercase tracking-widest mb-3">Certifications</h4>
                  <ul className="space-y-2 text-sm text-emerald-800">
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Western Primary Certificate</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Islamic Ibtidā’ī Certificate</li>
                  </ul>
                </div>
              </div>
              <a href={whatsappUrl} className="mt-8 text-emerald-700 font-bold flex items-center gap-2 hover:text-gold-600 transition-colors">
                Inquire Now <ChevronRight className="w-4 h-4" />
              </a>
            </Card>

            {/* Future Scholars Programme */}
            <Card className="flex flex-col h-full border-t-4 border-t-emerald-900">
              <div className="mb-6">
                <span className="bg-emerald-50 text-emerald-700 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Secondary & Beyond</span>
              </div>
              <h3 className="text-2xl font-serif text-emerald-900 mb-4">Future Scholars</h3>
              <p className="text-emerald-700 mb-8 text-sm">For secondary students and graduates preparing for university.</p>
              
              <div className="space-y-6 flex-grow">
                <div>
                  <h4 className="text-emerald-900 font-bold text-sm uppercase tracking-widest mb-3">Features</h4>
                  <ul className="space-y-2 text-sm text-emerald-800">
                    <li className="flex items-center gap-2"><div className="w-1 h-1 bg-gold-500 rounded-full" /> Complete Qur’an Hifẓ</li>
                    <li className="flex items-center gap-2"><div className="w-1 h-1 bg-gold-500 rounded-full" /> Full Ṣaḥīḥayn Memorization</li>
                    <li className="flex items-center gap-2"><div className="w-1 h-1 bg-gold-500 rounded-full" /> Advanced Mutūn Study</li>
                    <li className="flex items-center gap-2"><div className="w-1 h-1 bg-gold-500 rounded-full" /> Award of Qur’an Ijāzah</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-emerald-900 font-bold text-sm uppercase tracking-widest mb-3">Certifications</h4>
                  <ul className="space-y-2 text-sm text-emerald-800">
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Islamic I‘dādī Certificate</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Islamic Thanāwiyyah Certificate</li>
                  </ul>
                </div>
              </div>
              <a href={whatsappUrl} className="mt-8 text-emerald-700 font-bold flex items-center gap-2 hover:text-gold-600 transition-colors">
                Inquire Now <ChevronRight className="w-4 h-4" />
              </a>
            </Card>
          </div>
        </div>
      </section>

      {/* Global Recognition Section */}
      <section className="py-24 bg-emerald-50">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <SectionHeading 
            title="Global Recognition" 
            subtitle="Our certifications are globally recognized, opening doors to prestigious institutions worldwide."
          />
          <div className="max-w-4xl mx-auto">
            <div className="bg-white p-12 rounded-3xl shadow-xl border border-gold-500/20">
              <div className="flex justify-center mb-8">
                <Award className="w-20 h-20 text-gold-500" />
              </div>
              <h3 className="text-3xl font-serif text-emerald-900 mb-6">International Certificate</h3>
              <p className="text-xl text-emerald-700 mb-10 leading-relaxed">
                Upon successful completion, students receive an International Certificate from <strong className="text-emerald-900">Huffadhul Wahyain (Saudi Arabia)</strong>, a globally recognized credential in Islamic studies.
              </p>
              <div className="grid sm:grid-cols-2 gap-6 text-left">
                <div className="p-6 bg-emerald-50 rounded-2xl">
                  <h4 className="font-bold text-emerald-900 mb-3">Western Stream</h4>
                  <ul className="text-sm text-emerald-700 space-y-2">
                    <li>• Primary School Certificate</li>
                    <li>• Junior Secondary Certificate</li>
                    <li>• Senior Secondary Certificate</li>
                  </ul>
                </div>
                <div className="p-6 bg-emerald-50 rounded-2xl">
                  <h4 className="font-bold text-emerald-900 mb-3">Islamic Stream</h4>
                  <ul className="text-sm text-emerald-700 space-y-2">
                    <li>• Ibtidā’ī Certificate</li>
                    <li>• I‘dādī Certificate</li>
                    <li>• Thanāwiyyah Certificate</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Admissions & Contact Footer */}
      <footer className="bg-emerald-900 text-white pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-16 mb-20">
            {/* Eligibility */}
            <div>
              <h3 className="text-2xl font-serif text-gold-500 mb-8">Eligibility</h3>
              <ul className="space-y-4 text-emerald-100">
                <li className="flex items-center gap-3">
                  <Users className="w-5 h-5 text-gold-500" />
                  <span>Male and Female Students</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-gold-500" />
                  <span>Minimum Age: 7 Years</span>
                </li>
                <li className="flex items-center gap-3">
                  <BookOpen className="w-5 h-5 text-gold-500" />
                  <span>Ability to read and write Arabic</span>
                </li>
              </ul>
            </div>

            {/* Application & Payment */}
            <div>
              <h3 className="text-2xl font-serif text-gold-500 mb-8">How to Apply</h3>
              <p className="text-emerald-100 mb-6">Contact us via WhatsApp for inquiries and application forms.</p>
              <div className="bg-white/5 p-6 rounded-2xl border border-white/10 space-y-4">
                <div className="flex items-center gap-3">
                  <MessageCircle className="w-5 h-5 text-gold-500" />
                  <span className="font-mono">08135451872</span>
                </div>
                <div className="pt-4 border-t border-white/10">
                  <p className="text-xs uppercase tracking-widest text-emerald-400 mb-2">Payment Details</p>
                  <p className="text-sm font-bold">Jaiz Bank</p>
                  <p className="text-sm">Kulliyyatu Tahfeedhil Wahyain</p>
                  <p className="text-lg font-mono text-gold-500">0010026922</p>
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-2xl font-serif text-gold-500 mb-8">Contact Us</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-gold-500 shrink-0" />
                  <p className="text-emerald-100">Ede, Osun State, Nigeria</p>
                </div>
                <div className="flex items-center gap-4">
                  <Phone className="w-6 h-6 text-gold-500 shrink-0" />
                  <p className="text-emerald-100">08135451872</p>
                </div>
                <a 
                  href={whatsappUrl}
                  className="inline-flex items-center gap-2 bg-gold-500 text-emerald-900 px-8 py-3 rounded-full font-bold hover:bg-white transition-all"
                >
                  Message on WhatsApp
                </a>
              </div>
            </div>
          </div>

          <div className="pt-12 border-t border-white/10 text-center">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gold-500 rounded-full flex items-center justify-center">
                <span className="text-emerald-900 font-bold">KTW</span>
              </div>
              <p className="font-serif text-xl">Kulliyyatu Tahfeedhil Wahyain Nigeria</p>
            </div>
            <p className="text-emerald-400 text-sm mb-2">Knowledge Before Action</p>
            <p className="text-emerald-500 text-xs">
              &copy; {new Date().getFullYear()} Kulliyyatu Tahfeedhil Wahyain Nigeria. Shaping Scholars. Preserving Revelation. Preparing Global Leaders.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
