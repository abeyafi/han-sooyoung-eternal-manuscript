/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { BookOpen, PenTool, Hash, ExternalLink, Menu, X, ChevronRight } from 'lucide-react';
import { SECTIONS, QUOTES } from './constants';

const GlassCard = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className={`glass p-8 md:p-12 ${className}`}
  >
    {children}
  </motion.div>
);

const SectionHeading = ({ title, subtitle }: { title: string, subtitle: string }) => (
  <div className="mb-12">
    <motion.span 
      initial={{ opacity: 0, x: -10 }}
      whileInView={{ opacity: 0.5, x: 0 }}
      className="text-[10px] uppercase kerning-wide font-mono block mb-2 text-lavender"
    >
      {subtitle}
    </motion.span>
    <h2 className="title-editorial text-5xl md:text-7xl text-silver text-glow">
      {title}
    </h2>
  </div>
);

export default function App() {
  const [activeSection, setActiveSection] = useState(0);
  const { scrollYProgress } = useScroll();
  
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <div className="relative min-h-screen selection:bg-violet/30">
      {/* Background Layer */}
      <div className="atmosphere-bg" />
      <div className="noise-overlay" />
      <div className="korean-glyph -left-10 -top-10">한수영</div>
      
      <motion.div 
        style={{ y: backgroundY }}
        className="fixed inset-0 z-[-1] opacity-10 pointer-events-none bg-[url('https://images.unsplash.com/photo-1514894780037-4c875368a88d?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center grayscale contrast-125"
      />

      {/* Persistent Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 p-6 md:p-8 flex justify-between items-center mix-blend-difference">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col"
        >
          <span className="text-[10px] kerning-wide uppercase opacity-60">Project Archive</span>
          <span className="font-serif text-lg italic mt-1 text-silver">Han Sooyoung</span>
        </motion.div>
        
        <div className="flex gap-4 md:gap-12 items-center">
          <div className="text-right hidden md:block">
            <span className="text-[10px] kerning-wide uppercase opacity-40 block mb-1">Access Level</span>
            <span className="text-xs text-lavender font-mono">PROPHET_01</span>
          </div>
          <button className="px-6 py-2 rounded-full border border-violet/30 text-[10px] uppercase kerning-wide font-bold text-violet hover:bg-violet hover:text-white transition-all duration-500">
            Manuscript Archive
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative h-screen flex flex-col lg:flex-row justify-center items-center px-6 text-center lg:text-left max-w-7xl mx-auto overflow-hidden">
        <div className="absolute -left-16 opacity-10 rotate-180 hidden lg:block">
          <span className="vertical-text text-[12vw] font-black font-serif text-silver">THE AUTHOR</span>
        </div>

        <div className="flex-1 z-10 flex flex-col items-center lg:items-start">
          <motion.div
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          >
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 0.6, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-[10px] uppercase kerning-wide mb-8 block font-bold text-lavender"
            >
              Episode: 1863 / Revised Version
            </motion.span>
            
            <h1 className="title-editorial text-[16vw] md:text-[12vw] lg:text-[10vw] mb-8 leading-none select-none pointer-events-none text-silver">
              Author <span className="italic relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-violet/30">01</span>
            </h1>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col items-center lg:items-start gap-8 mt-12"
            >
              <div className="flex items-center gap-6">
                <div className="w-12 h-px bg-violet"></div>
                <span className="text-lg font-serif italic text-silver opacity-80 max-w-sm">“There was only one reader who finished the novel.”</span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Animated Portrait Space */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="flex-1 relative w-full h-[50vh] lg:h-[70vh] group"
        >
          <div className="absolute inset-0 bg-violet/5 blur-[100px] rounded-full group-hover:bg-violet/10 transition-all duration-700" />
          <motion.div 
            animate={{ y: [0, -20, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            className="relative h-full w-full flex items-center justify-center"
          >
            <div className="relative w-4/5 h-4/5 border border-white/10 glass rounded-2xl overflow-hidden group">
              <img 
                src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjUD0bqHB32CzuO8-oejIQutjbeuV13fhaiOn8lcS7m3Q7ghDLHx_22mw7Um0DZVQK53Ew7ma0dNM3Kv8PhjFLAso8l3Glb-ZYu3LFTRVaUzpnJE6MgioUkL6oljVuSsOQppj4ikwldF5DMi-bQrG-McTAKrsRV5W2pMzajR4FMZ5LdACPcVpR0FY1WLf6b/s1600/Desain%20tanpa%20judul.png" 
                alt="Han Sooyoung Portrait Placeholder" 
                className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-[10px] uppercase kerning-wide text-violet font-bold bg-bg/60 backdrop-blur px-3 py-1 rounded">tls123</span>
              </div>
              <motion.div 
                animate={{ opacity: [0.1, 0.3, 0.1] }}
                transition={{ repeat: Infinity, duration: 4 }}
                className="absolute inset-0 bg-violet/20 mix-blend-overlay pointer-events-none"
              />
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-12 flex flex-col items-center gap-2 opacity-30"
        >
          <span className="text-[9px] uppercase tracking-[0.4em] vertical-text">Scroll to Read</span>
          <div className="w-[1px] h-12 bg-white" />
        </motion.div>
      </header>

      {/* Character Profile Section */}
      <section className="max-w-7xl mx-auto px-6 py-24 mb-24 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 flex flex-col space-y-8 order-2 lg:order-1">
            <SectionHeading title="Identity" subtitle="Character Analysis" />
            <GlassCard className="space-y-6 relative border-l-4 border-l-violet/50">
              <h3 className="text-xs kerning-wide uppercase text-lavender font-bold mb-6">Character Profile</h3>
              <div className="space-y-4">
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-[10px] opacity-50 uppercase tracking-wider">Modifier</span>
                  <span className="text-xs serif italic text-silver">Writer of the First Prophet</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-[10px] opacity-50 uppercase tracking-wider">Nebula</span>
                  <span className="text-xs serif text-silver">[Kim Dokja's Company]</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-[10px] opacity-50 uppercase tracking-wider">Avatar Count</span>
                  <span className="text-xs font-mono text-silver">∞ (Fragmented)</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-[10px] opacity-50 uppercase tracking-wider">Story Status</span>
                  <span className="text-xs text-violet font-bold">LEGENDARY</span>
                </div>
              </div>
              <div className="mt-8">
                <span className="text-[10px] kerning-wide uppercase opacity-30 block mb-3">Skill Tree</span>
                <div className="flex flex-wrap gap-2">
                  <span className="text-[9px] px-2 py-1 bg-violet/20 border border-violet/30 rounded text-silver">Predictive Plagiarism</span>
                  <span className="text-[9px] px-2 py-1 bg-white/5 border border-white/10 rounded text-silver">Avatar Formation</span>
                  <span className="text-[9px] px-2 py-1 bg-white/5 border border-white/10 rounded text-silver">Flame of the Void</span>
                </div>
              </div>
            </GlassCard>
          </div>

          <div className="lg:col-span-7 relative h-[60vh] order-1 lg:order-2">
            <motion.div 
               whileHover={{ scale: 1.02 }}
               className="h-full w-full relative p-4"
            >
              <div className="absolute inset-0 border border-violet/20 rounded-3xl" />
              <div className="absolute inset-2 border border-white/5 rounded-2xl overflow-hidden glass">
                <img 
                  src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgOhGysu8-lLAGCvwc7GdwyxrmaxBb-9Bt7nIUXg6ouZ1Za0_56bEI39uGNmEsKV4sRgFexfzR81sb5KPf6FDxiT-LwLND_uEkakkDcEOU-W8Kg2s5peQhyWk8Mqel69OXhDO1W986ilO-1LhgWQX0KaxGnZDFR6JZvyM6GhUbmxVI3WpZCFLp-Ti84RDEX/s1600/Han%20Sooyoung%20from%20Omniscient%20Readers%20Viewpoint.jpg" 
                  alt="Han Sooyoung Atmospheric Profile" 
                  className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-bg/40 to-transparent" />
                
                {/* Floating "Glitch" Elements */}
                <motion.div 
                  animate={{ 
                    x: [0, 5, -5, 0],
                    opacity: [0.3, 0.6, 0.3]
                  }}
                  transition={{ repeat: Infinity, duration: 0.2, repeatDelay: 5 }}
                  className="absolute top-1/4 left-1/4 w-12 h-[1px] bg-violet shadow-[0_0_10px_#6f4cff]"
                />
                <motion.div 
                   animate={{ 
                    x: [0, -8, 8, 0],
                    opacity: [0.2, 0.5, 0.2]
                  }}
                  transition={{ repeat: Infinity, duration: 0.3, repeatDelay: 7 }}
                  className="absolute bottom-1/3 right-1/4 w-24 h-[1px] bg-lavender/50 shadow-[0_0_10px_#b9a7ff]"
                />
              </div>
              
              {/* Vertical Text Accent */}
              <div className="absolute -right-8 top-1/2 -translate-y-1/2 opacity-20 pointer-events-none">
                <span className="vertical-text text-6xl font-serif text-silver italic font-black">LEGENDARY WRITER</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Narrative Body */}
      <main className="max-w-7xl mx-auto px-6 py-24 space-y-48 md:space-y-72">
        {SECTIONS.map((section, idx) => (
          <section key={section.id} className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center ${idx % 2 === 0 ? '' : 'lg:flex-row-reverse'}`}>
            <div className={`lg:col-span-12 max-w-4xl ${idx % 2 === 0 ? 'ml-0' : 'ml-auto text-right'}`}>
              <SectionHeading title={section.title} subtitle={section.subtitle} />
              
              <GlassCard className="relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                  {idx === 0 ? <PenTool size={120} /> : idx === 1 ? <Hash size={120} /> : <BookOpen size={120} />}
                </div>
                
                <p className="font-serif text-2xl md:text-4xl leading-relaxed font-light text-silver opacity-80">
                  {section.content}
                </p>
                
                <div className="mt-12 flex items-center gap-6">
                  <div className="h-[1px] flex-grow bg-white/5" />
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 text-[10px] uppercase kerning-wide font-bold text-violet opacity-60 hover:opacity-100 transition-opacity"
                  >
                    Examine Files <ChevronRight size={14} />
                  </motion.button>
                </div>
              </GlassCard>
            </div>
          </section>
        ))}

        {/* Quotes Scroller */}
        <section className="py-32 overflow-hidden border-y border-white/5">
          <motion.div 
            animate={{ x: ["0%", "-50%"] }}
            transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
            className="flex whitespace-nowrap gap-24 items-center"
          >
            {[...QUOTES, ...QUOTES].map((quote, i) => (
              <span key={i} className="text-[6vw] font-serif italic font-light opacity-10 select-none">
                {quote}
              </span>
            ))}
          </motion.div>
        </section>

        {/* Closing Signature */}
        <section className="py-48 text-center flex flex-col items-center">
          <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center mb-12 relative">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
              className="absolute inset-[-4px] border-t border-white/40 rounded-full"
            />
            <PenTool size={20} className="text-white/60" />
          </div>
          
          <h2 className="title-editorial text-6xl md:text-8xl mb-8">
            Fin.
          </h2>
          <p className="text-[10px] uppercase tracking-[0.5em] opacity-40 mb-12">
            The Eternal Manuscript Archive
          </p>
          
          <div className="flex gap-12 items-center opacity-30 hover:opacity-80 transition-opacity">
            <span className="text-[10px] tracking-widest cursor-pointer">@Apostle_Archive</span>
            <span className="text-[10px] tracking-widest cursor-pointer">Return to Episode 0</span>
          </div>
        </section>
      </main>

      {/* Footer Meta */}
      <footer className="mt-auto flex flex-col md:flex-row justify-between items-center md:items-end z-10 border-t border-white/5 p-12 gap-8">
        <div className="flex flex-col md:flex-row space-y-8 md:space-y-0 md:space-x-12 items-center md:items-end w-full md:w-auto">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <span className="text-[10px] kerning-wide uppercase opacity-40">Fable Progression</span>
            <div className="flex space-x-1 mt-2">
              <div className="w-1 h-3 bg-violet"></div>
              <div className="w-1 h-3 bg-violet"></div>
              <div className="w-1 h-3 bg-violet"></div>
              <div className="w-1 h-3 bg-violet"></div>
              <div className="w-1 h-3 bg-white/10"></div>
              <div className="w-1 h-3 bg-white/10"></div>
            </div>
          </div>
          <div className="text-[10px] kerning-wide uppercase opacity-40 text-center">Copyright © 1863 Star Stream Archive</div>
        </div>
        
        <div className="flex items-center space-x-6">
          <div className="flex flex-col text-right">
            <span className="text-[10px] kerning-wide uppercase opacity-40">System Time</span>
            <span className="text-xs font-mono text-lavender">23:59:59 [ERROR]</span>
          </div>
          <div className="w-12 h-12 rounded-full border border-violet/20 flex items-center justify-center p-2">
            <div className="w-2 h-2 bg-violet rounded-full"></div>
          </div>
        </div>
      </footer>
    </div>
  );
}
