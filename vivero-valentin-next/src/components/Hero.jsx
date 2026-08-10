"use client";

import React from 'react';

export default function Hero() {
    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            const offset = 80;
            const bodyRect = document.body.getBoundingClientRect().top;
            const elementRect = element.getBoundingClientRect().top;
            const elementPosition = elementRect - bodyRect;
            const offsetPosition = elementPosition - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    };

    return (
        <section id="inicio" className="relative pt-40 pb-28 bg-gradient-to-br from-cream via-cream to-sage-ultra/30 overflow-hidden">
            {/* Background blur shape details */}
            <div className="absolute top-[-10%] right-[-5%] w-[400px] h-[400px] rounded-full bg-sage-light/40 blur-[80px] z-1 pointer-events-none"></div>
            <div className="absolute bottom-[-10%] left-[-10%] w-[350px] h-[350px] rounded-full bg-terracotta-light/40 blur-[80px] z-1 pointer-events-none"></div>

            <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">
                
                {/* Text Content */}
                <div className="lg:col-span-7 text-left flex flex-col items-start fade-in-on-scroll appear">
                    <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[2px] text-primary bg-primary/8 px-3.5 py-1.5 rounded-full mb-5">
                        <i className="fa-solid fa-leaf"></i> Conexión Natural
                    </span>
                    <h1 className="font-heading text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-primary-dark leading-[1.15] mb-6">
                        Trae la calma y frescura de la naturaleza a tu hogar
                    </h1>
                    <p className="text-base sm:text-lg text-charcoal-light mb-8 max-w-[580px]">
                        Cultivamos plantas de interior y exterior con amor y dedicación. Diseñamos espacios que transmiten paz, bienestar y elegancia botánica minimalista.
                    </p>
                    
                    {/* CTAs */}
                    <div className="flex flex-col sm:flex-row gap-4 mb-12 w-full sm:w-auto">
                        <button 
                            onClick={() => scrollToSection('catalogo')} 
                            className="bg-primary text-white font-semibold px-7 py-3.5 rounded-full hover:bg-primary-dark shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 text-center"
                        >
                            Explorar catálogo
                        </button>
                        <button 
                            onClick={() => scrollToSection('clasificador')} 
                            className="bg-white text-primary border border-primary/15 font-semibold px-7 py-3.5 rounded-full hover:bg-sage-ultra hover:border-primary shadow-sm hover:-translate-y-0.5 transition-all duration-300 text-center flex items-center justify-center gap-2"
                        >
                            <i className="fa-solid fa-wand-magic-sparkles text-terracotta"></i> Encontrar planta ideal
                        </button>
                    </div>

                    {/* Trust badges */}
                    <div className="flex flex-col sm:flex-row gap-6 sm:gap-8">
                        <div className="flex items-center gap-3">
                            <span className="text-lg text-terracotta"><i className="fa-solid fa-truck-fast"></i></span>
                            <span className="text-xs font-bold text-charcoal">Envío seguro y protegido</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="text-lg text-terracotta"><i className="fa-solid fa-hand-holding-heart"></i></span>
                            <span className="text-xs font-bold text-charcoal">Asesoría de por vida</span>
                        </div>
                    </div>
                </div>

                {/* Right Visual Image */}
                <div className="lg:col-span-5 flex justify-center fade-in-on-scroll appear">
                    <div className="relative w-full max-w-[460px] aspect-[0.85]">
                        <img 
                            src="https://images.unsplash.com/photo-1616046229478-9901c5536a45?q=80&w=1200&auto=format&fit=crop" 
                            alt="Interior botánico elegante con plantas de Vivero Valentín" 
                            className="w-full h-full object-cover rounded-lg shadow-lg border-8 border-white rotate-2 hover:rotate-0 hover:scale-[1.02] transition-all duration-500"
                        />
                        
                        {/* Floating glass badge 1 */}
                        <div className="absolute top-[15%] left-[-15%] xl:left-[-12%] flex items-center gap-3 px-5 py-4 bg-white/70 backdrop-blur-md border border-white/50 rounded-md shadow-glass animate-float">
                            <div className="w-9 h-9 bg-sage-light/60 text-primary rounded-full flex items-center justify-center text-sm">
                                <i className="fa-solid fa-wind"></i>
                            </div>
                            <div className="flex flex-col text-left">
                                <span className="text-xs font-bold text-primary-dark">Aire Puro</span>
                                <span className="text-[10px] text-charcoal-light">Filtra toxinas del hogar</span>
                            </div>
                        </div>

                        {/* Floating glass badge 2 */}
                        <div className="absolute bottom-[12%] right-[-10%] xl:right-[-8%] flex items-center gap-3 px-5 py-4 bg-white/70 backdrop-blur-md border border-white/50 rounded-md shadow-glass animate-float animation-delay-3000">
                            <div className="w-9 h-9 bg-sage-light/60 text-primary rounded-full flex items-center justify-center text-sm">
                                <i className="fa-solid fa-spa"></i>
                            </div>
                            <div className="flex flex-col text-left">
                                <span className="text-xs font-bold text-primary-dark">Paz Mental</span>
                                <span className="text-[10px] text-charcoal-light">Reduce el estrés diario</span>
                            </div>
                        </div>
                    </div>
                </div>

            </div>

            {/* Wave Divider SVG */}
            <div className="absolute bottom-[-1px] left-0 w-full overflow-hidden leading-[0]">
                <svg viewBox="0 0 1440 120" fill="none" preserveAspectRatio="none" className="relative block w-[calc(100%+1.3px)] h-[60px]">
                    <path d="M0,32L120,42.7C240,53,480,75,720,74.7C960,75,1200,53,1320,42.7L1440,32L1440,120L1320,120C1200,120,960,120,720,120C480,120,240,120,120,120L0,120Z" fill="hsl(35, 35%, 96%)"></path>
                </svg>
            </div>
        </section>
    );
}
