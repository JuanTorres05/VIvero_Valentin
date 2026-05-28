"use client";

import React, { useState, useEffect, useRef } from 'react';

const testimonials = [
    {
        quote: "Compré mi Monstera Deliciosa y una Calathea hace tres meses. No solo llegaron impecables, sino que las guías de cuidado me dieron la confianza para mantenerlas hermosas. Mi sala ahora transmite una paz inmensa.",
        name: "Sofía Martín",
        detail: "Bogotá • Cliente Feliz",
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop",
        stars: 5
    },
    {
        quote: "El clasificador de plantas es una maravilla. Tengo dos gatos traviesos y siempre me preocupaba la toxicidad. Me recomendó la Calathea y un Helecho. Son hermosas, seguras para mis gatos y crecen rapidísimo.",
        name: "Carlos Mendoza",
        detail: "Medellín • Pet Lover",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop",
        stars: 5
    },
    {
        quote: "Como arquitecta, busco que mis espacios se sientan frescos y premium. La calidad de las macetas de terracota y el diseño de las plantas de Vivero Valentín cumplen con creces. El servicio al cliente es espectacular.",
        name: "Lucía Gómez",
        detail: "Cali • Arquitecta de Interiores",
        avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=150&auto=format&fit=crop",
        stars: 5
    }
];

export default function Testimonials() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isHovered, setIsHovered] = useState(false);
    const autoplayRef = useRef();

    const handleNext = () => {
        setActiveIndex(prev => (prev + 1) % testimonials.length);
    };

    const handlePrev = () => {
        setActiveIndex(prev => (prev - 1 + testimonials.length) % testimonials.length);
    };

    useEffect(() => {
        if (!isHovered) {
            autoplayRef.current = setInterval(() => {
                handleNext();
            }, 7000);
        }
        return () => {
            if (autoplayRef.current) clearInterval(autoplayRef.current);
        };
    }, [isHovered]);

    return (
        <section id="testimonios" className="py-24 bg-sage-ultra/50">
            <div className="max-w-[1200px] mx-auto px-6">
                
                {/* Header */}
                <div className="max-w-[650px] mx-auto text-center mb-12 fade-in-on-scroll appear">
                    <span className="text-xs font-bold uppercase tracking-[2px] text-terracotta mb-3 inline-block">Testimonios Reales</span>
                    <h2 className="font-heading text-3xl sm:text-4xl font-bold text-primary-dark mb-4">Rincones transformados por el verde</h2>
                    <p className="text-charcoal-light">Mira cómo algunos amantes del bienestar botánico han redefinido la energía de sus hogares gracias a Vivero Valentín.</p>
                </div>

                {/* Slider Container */}
                <div 
                    className="max-w-[800px] mx-auto relative overflow-hidden p-2 fade-in-on-scroll appear"
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                >
                    <div 
                        className="flex testimonials-track-transition"
                        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
                    >
                        {testimonials.map((t, idx) => (
                            <div 
                                key={idx} 
                                className="min-w-full w-full bg-white rounded-lg p-6 sm:p-12 shadow-md border border-primary/2 flex flex-col items-center text-center"
                            >
                                <div className="text-3xl text-sage-light mb-6"><i className="fa-solid fa-quote-left"></i></div>
                                <p className="font-heading text-base sm:text-xl italic leading-relaxed text-charcoal mb-8">"{t.quote}"</p>
                                
                                <div className="flex items-center gap-4 text-left mb-4">
                                    <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm" />
                                    <div className="flex flex-col">
                                        <span className="text-sm font-bold text-primary-dark">{t.name}</span>
                                        <span className="text-[10px] text-charcoal-light">{t.detail}</span>
                                    </div>
                                </div>

                                <div className="flex gap-1 text-xs text-terracotta">
                                    {[...Array(t.stars)].map((_, i) => (
                                        <i key={i} className="fa-solid fa-star"></i>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Controls */}
                    <div className="flex items-center justify-center gap-6 mt-8">
                        <button 
                            onClick={handlePrev}
                            className="w-11 h-11 rounded-full bg-white text-primary hover:bg-primary hover:text-white shadow-sm flex items-center justify-center transition-all duration-200"
                            aria-label="Anterior testimonio"
                        >
                            <i className="fa-solid fa-arrow-left"></i>
                        </button>
                        
                        {/* Dots */}
                        <div className="flex gap-2">
                            {testimonials.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setActiveIndex(i)}
                                    className={`h-2 rounded-full transition-all duration-200 ${
                                        activeIndex === i ? 'w-6 bg-primary' : 'w-2 bg-charcoal-light/30'
                                    }`}
                                    aria-label={`Ir al testimonio ${i + 1}`}
                                />
                            ))}
                        </div>

                        <button 
                            onClick={handleNext}
                            className="w-11 h-11 rounded-full bg-white text-primary hover:bg-primary hover:text-white shadow-sm flex items-center justify-center transition-all duration-200"
                            aria-label="Siguiente testimonio"
                        >
                            <i className="fa-solid fa-arrow-right"></i>
                        </button>
                    </div>
                </div>

            </div>
        </section>
    );
}
