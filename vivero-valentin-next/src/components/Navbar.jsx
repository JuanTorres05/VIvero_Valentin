"use client";

import React, { useState, useEffect } from 'react';
import { useCart } from '@/context/CartContext';

export default function Navbar() {
    const { setIsCartOpen, cartCount, bumpCart } = useCart();
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('inicio');

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);

            // Active section observer
            const sections = ['inicio', 'catalogo', 'clasificador', 'cuidados', 'testimonios'];
            let current = 'inicio';
            
            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    // If section occupies upper area of viewport
                    if (rect.top <= 120 && rect.bottom >= 120) {
                        current = section;
                        break;
                    }
                }
            }
            setActiveSection(current);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (e, id) => {
        e.preventDefault();
        setMobileOpen(false);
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
        <>
            {/* Header Navbar */}
            <header className={`fixed top-0 left-0 w-full z-[1000] border-b border-primary/5 transition-all duration-300 ${
                scrolled ? 'py-2 bg-cream/95 shadow-sm' : 'py-4 bg-cream/80 backdrop-blur-md'
            }`}>
                <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
                    {/* Brand Logo */}
                    <a href="#inicio" onClick={(e) => scrollToSection(e, 'inicio')} className="flex items-center gap-3 text-primary-dark group">
                        <svg className="text-primary group-hover:rotate-12 group-hover:scale-105 group-hover:text-terracotta transition-all duration-300" viewBox="0 0 100 100" width="38" height="38">
                            <path d="M50 90 C50 90 50 60 50 10 M50 10 C35 25 15 45 15 65 C15 78 25 88 45 90 M50 10 C65 25 85 45 85 65 C85 78 75 88 55 90" stroke="currentColor" strokeWidth="3" stroke-linecap="round" fill="none" />
                            <path d="M50 28 C40 30 28 27 20 21" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none"/>
                            <path d="M50 40 C38 43 23 43 14 38" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none"/>
                            <path d="M50 53 C36 58 20 60 12 59" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none"/>
                            <path d="M50 67 C38 74 25 79 16 77" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none"/>
                            <path d="M50 28 C60 30 72 27 80 21" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none"/>
                            <path d="M50 40 C62 43 77 43 86 38" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none"/>
                            <path d="M50 53 C64 58 80 60 88 59" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none"/>
                            <path d="M50 67 C62 74 75 79 84 77" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none"/>
                        </svg>
                        <div className="flex flex-col">
                            <span className="font-heading text-lg font-bold tracking-tight leading-none text-primary-dark">Vivero Valentín</span>
                            <span className="text-[10px] uppercase tracking-[1.5px] font-semibold text-charcoal-light">Estética Botánica</span>
                        </div>
                    </a>

                    {/* Navigation Menu (Desktop) */}
                    <nav className="hidden lg:flex items-center gap-8">
                        {['inicio', 'catalogo', 'clasificador', 'cuidados', 'testimonios'].map((section) => (
                            <a
                                key={section}
                                href={`#${section}`}
                                onClick={(e) => scrollToSection(e, section)}
                                className={`text-sm font-medium relative py-2 capitalize transition-colors duration-200 ${
                                    activeSection === section 
                                        ? 'text-primary-dark font-semibold after:w-full' 
                                        : 'text-charcoal-light hover:text-primary-dark after:w-0'
                                } after:content-[""] after:absolute after:bottom-0 after:left-0 after:height-[2px] after:h-[2px] after:bg-primary hover:after:w-full after:transition-all after:duration-200`}
                            >
                                {section === 'catalogo' ? 'catálogo' : section === 'clasificador' ? 'clasificador' : section === 'cuidados' ? 'cuidados' : section === 'testimonios' ? 'comunidad' : section}
                            </a>
                        ))}
                    </nav>

                    {/* Actions Menu */}
                    <div className="flex items-center gap-5">
                        {/* Cart Trigger */}
                        <button 
                            onClick={() => setIsCartOpen(true)} 
                            className="relative text-xl text-charcoal hover:text-primary hover:scale-105 transition-all p-2"
                            aria-label="Ver carrito"
                        >
                            <i className="fa-solid fa-bag-shopping"></i>
                            {cartCount > 0 && (
                                <span className={`absolute top-0 right-0 bg-terracotta text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center border-2 border-cream ${bumpCart ? 'bump' : ''}`}>
                                    {cartCount}
                                </span>
                            )}
                        </button>

                        <a 
                            href="#contacto" 
                            onClick={(e) => scrollToSection(e, 'contacto')} 
                            className="hidden md:inline-flex bg-primary text-white text-xs font-semibold px-5 py-2.5 rounded-full hover:bg-primary-dark shadow-sm hover:shadow transition-all duration-300"
                        >
                            Contacto
                        </a>

                        {/* Hamburger Button */}
                        <button 
                            onClick={() => setMobileOpen(!mobileOpen)} 
                            className="flex lg:hidden flex-col justify-between w-6 h-4 group"
                            aria-label="Toggle menu"
                        >
                            <span className={`w-full h-[2px] bg-charcoal rounded transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-[7px]' : ''}`}></span>
                            <span className={`w-full h-[2px] bg-charcoal rounded transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`}></span>
                            <span className={`w-full h-[2px] bg-charcoal rounded transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-[7px]' : ''}`}></span>
                        </button>
                    </div>
                </div>
            </header>

            {/* Mobile Drawer Navigation */}
            <div className={`fixed top-0 right-0 w-[280px] h-screen bg-cream shadow-lg z-[1100] p-8 flex flex-col transition-transform duration-300 ease-out transform ${
                mobileOpen ? 'translate-x-0' : 'translate-x-full'
            }`}>
                <div className="flex items-center justify-between mb-10">
                    <span className="font-heading text-lg font-bold text-primary-dark">Vivero Valentín</span>
                    <button onClick={() => setMobileOpen(false)} className="text-2xl text-charcoal-light hover:text-charcoal">&times;</button>
                </div>
                <nav className="flex flex-col gap-6">
                    {['inicio', 'catalogo', 'clasificador', 'cuidados', 'testimonios'].map((section) => (
                        <a
                            key={section}
                            href={`#${section}`}
                            onClick={(e) => scrollToSection(e, section)}
                            className="text-base font-medium text-charcoal hover:text-primary transition-all hover:pl-2"
                        >
                            {section === 'catalogo' ? 'Catálogo' : section === 'clasificador' ? 'Clasificador' : section === 'cuidados' ? 'Consejos de Cuidado' : section === 'testimonios' ? 'Comunidad' : 'Inicio'}
                        </a>
                    ))}
                    <a 
                        href="#contacto" 
                        onClick={(e) => scrollToSection(e, 'contacto')} 
                        className="mt-6 text-center bg-primary text-white font-semibold py-3 rounded-full hover:bg-primary-dark transition-all"
                    >
                        Contacto
                    </a>
                </nav>
            </div>

            {/* Back Blur Overlay */}
            <div 
                onClick={() => setMobileOpen(false)} 
                className={`fixed top-0 left-0 w-screen h-screen bg-charcoal/40 backdrop-blur-sm z-[1050] transition-opacity duration-300 ${
                    mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                }`}
            ></div>
        </>
    );
}
