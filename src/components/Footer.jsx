"use client";

import React, { useState } from 'react';

export default function Footer() {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState('');
    const [isSuccess, setIsSuccess] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (email.trim()) {
            setStatus('¡Bienvenido/a al Club! En breve recibirás tu dosis de inspiración botánica.');
            setIsSuccess(true);
            setEmail('');
            setTimeout(() => {
                setStatus('');
                setIsSuccess(false);
            }, 5000);
        }
    };

    return (
        <>
            {/* Newsletter & Contact */}
            <section id="contacto" className="py-24 bg-cream border-b border-primary/5">
                <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
                    
                    {/* Newsletter Box */}
                    <div className="bg-primary text-white rounded-lg p-6 sm:p-12 shadow-lg flex flex-col justify-center fade-in-on-scroll appear">
                        <span className="text-xs font-bold uppercase tracking-[2px] text-sage-light mb-3">Mantente Conectado</span>
                        <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-4">Únete a nuestro Club de Cultivo</h2>
                        <p className="text-white/85 text-sm sm:text-base mb-8">
                            Recibe consejos de bienestar botánico, guías exclusivas de cultivo y entérate de nuestras nuevas colecciones de plantas antes que nadie. Cero spam, solo frescura.
                        </p>
                        <form onSubmit={handleSubmit} className="w-full">
                            <div className="flex flex-col sm:flex-row gap-3 bg-white/10 p-1.5 rounded-full border border-white/15 sm:items-center">
                                <input 
                                    type="email" 
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Tu correo electrónico" 
                                    className="flex-grow bg-transparent border-none outline-none py-3 px-5 text-white placeholder-white/55 text-sm rounded-full sm:rounded-none" 
                                    required 
                                />
                                <button 
                                    type="submit" 
                                    className="bg-white text-primary-dark font-semibold px-6 py-3 rounded-full hover:bg-sage-light hover:text-primary-dark transition-all duration-200 text-sm"
                                >
                                    Unirme
                                </button>
                            </div>
                            {status && (
                                <p className={`text-xs mt-3 font-semibold ${isSuccess ? 'text-sage-light' : 'text-red-300'}`}>
                                    {status}
                                </p>
                            )}
                        </form>
                    </div>

                    {/* Contact Info */}
                    <div className="flex flex-col justify-center fade-in-on-scroll appear">
                        <h3 className="font-heading text-2xl font-bold text-primary-dark mb-4">Visítanos y respira paz</h3>
                        <p className="text-charcoal-light text-sm sm:text-base mb-8">
                            Ven a nuestro vivero físico y déjate envolver por la fragancia de la tierra húmeda y las hojas frescas. Estaremos felices de asesorarte en persona.
                        </p>
                        <ul className="flex flex-col gap-5 text-sm sm:text-base">
                            <li className="flex gap-4 items-start">
                                <div className="w-9 h-9 rounded-full bg-sage-light/60 text-primary-dark flex items-center justify-center text-sm shrink-0">
                                    <i className="fa-solid fa-location-dot"></i>
                                </div>
                                <span className="text-charcoal leading-relaxed pt-1">Calle del Bosque 45, Las Acacias, Bogotá, Colombia</span>
                            </li>
                            <li className="flex gap-4 items-start">
                                <div className="w-9 h-9 rounded-full bg-sage-light/60 text-primary-dark flex items-center justify-center text-sm shrink-0">
                                    <i className="fa-solid fa-clock"></i>
                                </div>
                                <span className="text-charcoal leading-relaxed pt-1">Lunes a Sábado: 9:00 AM - 6:00 PM • Domingo: 10:00 AM - 4:00 PM</span>
                            </li>
                            <li className="flex gap-4 items-start">
                                <div className="w-9 h-9 rounded-full bg-sage-light/60 text-primary-dark flex items-center justify-center text-sm shrink-0">
                                    <i className="fa-solid fa-envelope"></i>
                                </div>
                                <span className="text-charcoal leading-relaxed pt-1">hola@viverovalentin.com</span>
                            </li>
                            <li className="flex gap-4 items-start">
                                <div className="w-9 h-9 rounded-full bg-sage-light/60 text-primary-dark flex items-center justify-center text-sm shrink-0">
                                    <i className="fa-solid fa-phone"></i>
                                </div>
                                <span className="text-charcoal leading-relaxed pt-1">+57 (320) 123-4567</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* Footer Main */}
            <footer className="bg-primary-dark text-white pt-20 pb-8 text-sm">
                <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 mb-16">
                    
                    {/* Brand */}
                    <div className="lg:col-span-5 flex flex-col items-start">
                        <div className="flex items-center gap-3 text-white mb-6">
                            <svg className="text-white" viewBox="0 0 100 100" width="36" height="36">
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
                            <div className="flex flex-col text-left">
                                <span className="font-heading text-base font-bold tracking-tight">Vivero Valentín</span>
                                <span className="text-[9px] uppercase tracking-[1.5px] font-semibold text-white/60">Estética Botánica</span>
                            </div>
                        </div>
                        <p className="text-white/70 mb-6 max-w-[320px] leading-relaxed">
                            Creando refugios de paz y frescura en tu hogar con plantas de alta calidad y un diseño minimalista consciente.
                        </p>
                        <div className="flex gap-3">
                            {['instagram', 'pinterest', 'facebook'].map(social => (
                                <a 
                                    key={social}
                                    href={`https://${social}.com`} 
                                    target="_blank" 
                                    rel="noreferrer"
                                    className="w-9 h-9 rounded-full bg-white/8 flex items-center justify-center text-lg hover:bg-terracotta hover:-translate-y-0.5 transition-all duration-200"
                                    aria-label={`Seguir en ${social}`}
                                >
                                    <i className={`fa-brands fa-${social}`}></i>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Navigation */}
                    <div className="lg:col-span-2 flex flex-col gap-3.5">
                        <h4 className="text-xs uppercase tracking-[1px] font-bold text-sage mb-2.5">Navegación</h4>
                        {['inicio', 'catalogo', 'clasificador', 'cuidados'].map((lnk, idx) => (
                            <a key={idx} href={`#${lnk}`} className="text-white/70 hover:text-white hover:pl-1 transition-all">{lnk === 'catalogo' ? 'Catálogo' : lnk === 'clasificador' ? 'Clasificador' : lnk === 'cuidados' ? 'Consejos' : 'Inicio'}</a>
                        ))}
                    </div>

                    {/* Collections */}
                    <div className="lg:col-span-3 flex flex-col gap-3.5">
                        <h4 className="text-xs uppercase tracking-[1px] font-bold text-sage mb-2.5">Colecciones</h4>
                        <a href="#catalogo" className="text-white/70 hover:text-white hover:pl-1 transition-all">Plantas de Interior</a>
                        <a href="#catalogo" className="text-white/70 hover:text-white hover:pl-1 transition-all">Plantas de Exterior</a>
                        <a href="#catalogo" className="text-white/70 hover:text-white hover:pl-1 transition-all">Macetas y Diseños</a>
                    </div>

                    {/* Policies */}
                    <div className="lg:col-span-2 flex flex-col gap-3.5">
                        <h4 className="text-xs uppercase tracking-[1px] font-bold text-sage mb-2.5">Políticas</h4>
                        <a href="#" className="text-white/70 hover:text-white hover:pl-1 transition-all">Términos de Envío</a>
                        <a href="#" className="text-white/70 hover:text-white hover:pl-1 transition-all">Garantía Botánica</a>
                        <a href="#" className="text-white/70 hover:text-white hover:pl-1 transition-all">Privacidad</a>
                    </div>

                </div>

                {/* Bottom */}
                <div className="max-w-[1200px] mx-auto px-6 border-t border-white/8 pt-8 text-center text-white/50 text-xs">
                    <p>&copy; {new Date().getFullYear()} Vivero Valentín. Todos los derechos reservados. Cultivado con amor por la naturaleza.</p>
                </div>
            </footer>
        </>
    );
}
