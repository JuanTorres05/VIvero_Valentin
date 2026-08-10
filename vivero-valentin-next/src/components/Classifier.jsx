"use client";

import React, { useState, useEffect } from 'react';
import { useCart } from '@/context/CartContext';

export default function Classifier() {
    const { addToCart, setActiveDetailProduct } = useCart();
    
    // State
    const [step, setStep] = useState(1);
    const [light, setLight] = useState('mucha');
    const [care, setCare] = useState('poco');
    const [pets, setPets] = useState('si');
    const [recommendations, setRecommendations] = useState([]);
    const [showResults, setShowResults] = useState(false);
    const [productList, setProductList] = useState([]);

    useEffect(() => {
        fetch('/api/products')
            .then(res => res.json())
            .then(data => {
                if (Array.isArray(data)) {
                    setProductList(data);
                }
            })
            .catch(err => console.error("Error fetching products in Classifier:", err));
    }, []);

    const handleNext = () => {
        if (step < 3) {
            setStep(prev => prev + 1);
        } else {
            calculateRecommendations();
        }
    };

    const handlePrev = () => {
        if (step > 1) {
            setStep(prev => prev - 1);
        }
    };

    const calculateRecommendations = () => {
        let candidates = productList.filter(p => p.category === 'interior' || p.category === 'exterior');

        // Light filters
        candidates = candidates.filter(p => {
            if (light === 'mucha') return p.lightCode === 'mucha';
            if (light === 'indirecta') return p.lightCode === 'indirecta' || p.lightCode === 'mucha';
            if (light === 'poca') return p.lightCode === 'poca' || p.lightCode === 'indirecta';
            return true;
        });

        // Care availability filters
        candidates = candidates.filter(p => {
            if (care === 'poco') return p.careLevelCode === 'poco';
            if (care === 'moderado') return p.careLevelCode === 'poco' || p.careLevelCode === 'moderado';
            return true; // mucho matches all
        });

        // If no candidate matches, fallback to general highly resistant ones
        if (candidates.length === 0) {
            candidates = productList.filter(p => p.id === 3 || p.id === 5); // Sansevieria and Lavanda
        }

        // Sort: if user has pets ("si"), put pet-safe plants first
        if (pets === 'si') {
            candidates = [...candidates].sort((a, b) => (b.petSafe ? 1 : 0) - (a.petSafe ? 1 : 0));
        }

        setRecommendations(candidates);
        setShowResults(true);
    };

    const handleRestart = () => {
        setStep(1);
        setLight('mucha');
        setCare('poco');
        setPets('si');
        setRecommendations([]);
        setShowResults(false);
    };

    const progressPercent = (step / 3) * 100;

    return (
        <section id="clasificador" className="relative py-24 bg-primary-dark text-white overflow-hidden">
            {/* Background Details */}
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_80%_20%,rgba(143,188,143,0.15)_0%,transparent_50%)] z-1 pointer-events-none"></div>

            <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">
                
                {/* Intro */}
                <div className="lg:col-span-4 flex flex-col fade-in-on-scroll appear">
                    <span className="text-xs font-bold uppercase tracking-[2px] text-sage mb-3">Asistente Botánico Inteligente</span>
                    <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white mb-4">Encuentra tu compañera verde perfecta</h2>
                    <p className="text-white/80 leading-relaxed">Responde tres sencillas preguntas sobre las condiciones de tu hogar y tus hábitos, y nuestro algoritmo te recomendará la planta ideal que prosperará contigo.</p>
                    <div className="text-white/3 text-[5.5rem] mt-8 self-start animate-sway pointer-events-none">
                        <i className="fa-solid fa-leaf"></i>
                    </div>
                </div>

                {/* Wizard Box */}
                <div className="lg:col-span-8 bg-white text-charcoal rounded-lg p-6 sm:p-12 shadow-lg border border-white/20 fade-in-on-scroll appear">
                    
                    {!showResults ? (
                        <>
                            {/* Progress bar */}
                            <div className="h-1 bg-cream rounded-full mb-10 overflow-hidden">
                                <div className="h-full bg-primary rounded-full transition-all duration-300" style={{ width: `${progressPercent}%` }}></div>
                            </div>

                            {/* Step 1: Light */}
                            {step === 1 && (
                                <div className="animate-fadeIn">
                                    <span className="block text-[11px] font-bold uppercase tracking-wider text-terracotta mb-2">Paso 1 de 3</span>
                                    <h3 className="text-xl sm:text-2xl font-heading font-bold text-primary-dark mb-7">¿Cuánta luz natural recibirá la planta en su nuevo espacio?</h3>
                                    
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                                        {[
                                            { val: 'mucha', title: 'Mucha luz directa', desc: 'Cerca de ventanas grandes, balcones o terrazas soleadas.', icon: 'fa-sun' },
                                            { val: 'indirecta', title: 'Luz indirecta', desc: 'Ambientes iluminados pero sin sol directo quemando las hojas.', icon: 'fa-cloud-sun' },
                                            { val: 'poca', title: 'Poca luz', desc: 'Habitaciones interiores, oficinas con ventanas pequeñas o pasillos.', icon: 'fa-cloud' }
                                        ].map(opt => (
                                            <label key={opt.val} className="cursor-pointer">
                                                <input type="radio" name="light-level" value={opt.val} checked={light === opt.val} onChange={() => setLight(opt.val)} className="absolute opacity-0 w-0 h-0" />
                                                <div className={`p-6 rounded-md text-center flex flex-col items-center h-full border-2 transition-all duration-300 ${
                                                    light === opt.val
                                                        ? 'bg-white border-primary shadow-md'
                                                        : 'bg-cream border-transparent hover:bg-white hover:border-primary/15 hover:shadow-sm'
                                                }`}>
                                                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-lg mb-4 shadow-sm transition-all duration-300 ${
                                                        light === opt.val ? 'bg-primary text-white' : 'bg-white text-primary'
                                                    }`}>
                                                        <i className={`fa-solid ${opt.icon}`}></i>
                                                    </div>
                                                    <span className="text-sm font-bold text-primary-dark mb-2">{opt.title}</span>
                                                    <span className="text-[11px] text-charcoal-light leading-relaxed">{opt.desc}</span>
                                                </div>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Step 2: Care / Time */}
                            {step === 2 && (
                                <div className="animate-fadeIn">
                                    <span className="block text-[11px] font-bold uppercase tracking-wider text-terracotta mb-2">Paso 2 de 3</span>
                                    <h3 className="text-xl sm:text-2xl font-heading font-bold text-primary-dark mb-7">¿De cuánto tiempo dispones para el cuidado y riego?</h3>
                                    
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                                        {[
                                            { val: 'poco', title: 'Poco tiempo', desc: 'Suelo viajar o soy olvidadizo. Prefiero plantas super resistentes.', icon: 'fa-battery-quarter' },
                                            { val: 'moderado', title: 'Tiempo moderado', desc: 'Puedo regar una o dos veces por semana y revisar su estado.', icon: 'fa-battery-half' },
                                            { val: 'mucho', title: 'Mucho tiempo', desc: 'Disfruto mimarlas, limpiar sus hojas y pulverizar agua a diario.', icon: 'fa-battery-full' }
                                        ].map(opt => (
                                            <label key={opt.val} className="cursor-pointer">
                                                <input type="radio" name="care-time" value={opt.val} checked={care === opt.val} onChange={() => setCare(opt.val)} className="absolute opacity-0 w-0 h-0" />
                                                <div className={`p-6 rounded-md text-center flex flex-col items-center h-full border-2 transition-all duration-300 ${
                                                    care === opt.val
                                                        ? 'bg-white border-primary shadow-md'
                                                        : 'bg-cream border-transparent hover:bg-white hover:border-primary/15 hover:shadow-sm'
                                                }`}>
                                                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-lg mb-4 shadow-sm transition-all duration-300 ${
                                                        care === opt.val ? 'bg-primary text-white' : 'bg-white text-primary'
                                                    }`}>
                                                        <i className={`fa-solid ${opt.icon}`}></i>
                                                    </div>
                                                    <span className="text-sm font-bold text-primary-dark mb-2">{opt.title}</span>
                                                    <span className="text-[11px] text-charcoal-light leading-relaxed">{opt.desc}</span>
                                                </div>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Step 3: Pets */}
                            {step === 3 && (
                                <div className="animate-fadeIn">
                                    <span className="block text-[11px] font-bold uppercase tracking-wider text-terracotta mb-2">Paso 3 de 3</span>
                                    <h3 className="text-xl sm:text-2xl font-heading font-bold text-primary-dark mb-7">¿Convives con mascotas curiosas (perros o gatos)?</h3>
                                    
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                                        {[
                                            { val: 'si', title: 'Sí, tengo mascotas', desc: 'Necesito plantas 100% seguras y no tóxicas para ellos.', icon: 'fa-dog' },
                                            { val: 'no', title: 'No tengo mascotas', desc: 'Puedo elegir cualquier variedad sin restricción de toxicidad.', icon: 'fa-shield-halved' }
                                        ].map(opt => (
                                            <label key={opt.val} className="cursor-pointer">
                                                <input type="radio" name="pets-friendly" value={opt.val} checked={pets === opt.val} onChange={() => setPets(opt.val)} className="absolute opacity-0 w-0 h-0" />
                                                <div className={`p-6 rounded-md text-center flex flex-col items-center h-full border-2 transition-all duration-300 ${
                                                    pets === opt.val
                                                        ? 'bg-white border-primary shadow-md'
                                                        : 'bg-cream border-transparent hover:bg-white hover:border-primary/15 hover:shadow-sm'
                                                }`}>
                                                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-lg mb-4 shadow-sm transition-all duration-300 ${
                                                        pets === opt.val ? 'bg-primary text-white' : 'bg-white text-primary'
                                                    }`}>
                                                        {opt.val === 'si' ? (
                                                            <span className="flex gap-1"><i className="fa-solid fa-dog"></i><i className="fa-solid fa-cat"></i></span>
                                                        ) : (
                                                            <i className={`fa-solid ${opt.icon}`}></i>
                                                        )}
                                                    </div>
                                                    <span className="text-sm font-bold text-primary-dark mb-2">{opt.title}</span>
                                                    <span className="text-[11px] text-charcoal-light leading-relaxed">{opt.desc}</span>
                                                </div>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Footer wizard navigation */}
                            <div className="flex justify-between border-t border-primary/5 pt-6 mt-8">
                                <button
                                    onClick={handlePrev}
                                    disabled={step === 1}
                                    className="px-6 py-2.5 rounded-full text-xs font-semibold bg-cream text-primary border border-primary/5 hover:bg-sage-ultra disabled:opacity-40 disabled:pointer-events-none transition-all duration-200"
                                >
                                    Atrás
                                </button>
                                <button
                                    onClick={handleNext}
                                    className="bg-primary text-white text-xs font-semibold px-6 py-2.5 rounded-full hover:bg-primary-dark shadow-sm hover:shadow hover:-translate-y-0.5 transition-all duration-200 flex items-center gap-1.5"
                                >
                                    {step === 3 ? (
                                        <>
                                            <i className="fa-solid fa-wand-magic-sparkles text-sage-light"></i> Ver Recomendaciones
                                        </>
                                    ) : (
                                        'Siguiente'
                                    )}
                                </button>
                            </div>
                        </>
                    ) : (
                        /* Results Display */
                        <div className="animate-fadeIn">
                            <h3 className="text-2xl font-heading font-bold text-primary-dark mb-3 flex items-center gap-2">
                                <i className="fa-solid fa-circle-check text-primary"></i> Recomendaciones para ti
                            </h3>
                            <p className="text-sm text-charcoal-light mb-8">
                                {pets === 'si' 
                                    ? "Hemos seleccionado las variedades ideales para tus condiciones de luz y tiempo. Dado que tienes mascotas, priorizamos las plantas seguras e incluimos advertencias para que protejas a tus compañeros peludos:"
                                    : "¡Perfecto! De acuerdo a tus respuestas, estas son las plantas ideales que encajarán maravillosamente en tu vida y en las condiciones de tu hogar:"
                                }
                            </p>

                            {/* Recommendations Grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                                {recommendations.map(plant => (
                                    <div 
                                        key={plant.id} 
                                        className="bg-cream rounded-md border border-primary/5 overflow-hidden flex flex-col group"
                                    >
                                        <div className="relative aspect-[1.1] overflow-hidden bg-sage-ultra">
                                            <img 
                                                src={plant.image} 
                                                alt={plant.name} 
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 cursor-pointer"
                                                onClick={() => setActiveDetailProduct(plant)}
                                            />
                                            <div className="absolute top-3 left-3 pointer-events-none">
                                                <span className="text-[9px] font-bold uppercase tracking-wide bg-white/95 text-charcoal px-2 py-0.5 rounded shadow-xs">
                                                    {plant.category === 'interior' ? 'Interior' : 'Exterior'}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="p-4 flex flex-col flex-grow">
                                            <span className="text-[10px] font-bold uppercase text-terracotta tracking-wider mb-1">{plant.spanishName}</span>
                                            <h4 
                                                className="text-base font-bold text-primary-dark mb-1.5 hover:text-primary transition-colors cursor-pointer line-clamp-1"
                                                onClick={() => setActiveDetailProduct(plant)}
                                            >
                                                {plant.name}
                                            </h4>
                                            
                                            <div className="flex gap-3 text-[10px] text-charcoal-light mb-3">
                                                <span>Luz: {plant.light}</span>
                                                <span>•</span>
                                                <span>Cuidados: {plant.careLevel}</span>
                                            </div>

                                            {pets === 'si' && (
                                                plant.petSafe ? (
                                                    <div className="mt-1.5 mb-3 p-2 bg-sage-ultra text-primary text-[10px] rounded flex items-center gap-1.5 font-semibold">
                                                        <i className="fa-solid fa-circle-check"></i> Seguro para mascotas
                                                    </div>
                                                ) : (
                                                    <div className="mt-1.5 mb-3 p-2 bg-alert-redlight text-alert-red text-[10px] rounded flex items-center gap-1.5 font-semibold">
                                                        <i className="fa-solid fa-triangle-exclamation"></i> Tóxica para mascotas
                                                    </div>
                                                )
                                            )}

                                            <div className="flex items-center justify-between mt-auto pt-3 border-t border-primary/5">
                                                <span className="font-heading text-base font-bold text-charcoal">${plant.price.toFixed(2)}</span>
                                                <button 
                                                    onClick={() => addToCart(plant)}
                                                    className="w-8 h-8 rounded-full bg-white text-primary hover:bg-primary hover:text-white hover:scale-105 transition-all duration-200 flex items-center justify-center text-xs"
                                                    aria-label="Añadir al carrito"
                                                >
                                                    <i className="fa-solid fa-plus"></i>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Action Row */}
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <button 
                                    onClick={handleRestart}
                                    className="bg-cream text-primary border border-primary/5 font-semibold px-6 py-2.5 rounded-full hover:bg-sage-ultra transition-all flex items-center justify-center gap-2 text-xs"
                                >
                                    <i className="fa-solid fa-rotate-left"></i> Volver a empezar
                                </button>
                                <a 
                                    href="#catalogo" 
                                    className="bg-primary text-white font-semibold px-6 py-2.5 rounded-full hover:bg-primary-dark shadow-xs text-xs text-center inline-block"
                                >
                                    Ver todo el catálogo
                                </a>
                            </div>
                        </div>
                    )}

                </div>

            </div>
        </section>
    );
}
