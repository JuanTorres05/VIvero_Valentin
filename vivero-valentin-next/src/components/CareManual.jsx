"use client";

import React, { useState } from 'react';

export default function CareManual() {
    const [activeTab, setActiveTab] = useState('riego');

    const tabs = [
        { id: 'riego', label: 'El Arte del Riego', icon: 'fa-droplet' },
        { id: 'iluminacion', label: 'Iluminación Justa', icon: 'fa-sun' },
        { id: 'humedad', label: 'Humedad y Aire', icon: 'fa-cloud-showers-water' },
        { id: 'tierra', label: 'Sustrato y Nutrientes', icon: 'fa-mound' }
    ];

    return (
        <section id="cuidados" className="py-24 bg-cream">
            <div className="max-w-[1200px] mx-auto px-6">
                
                {/* Header */}
                <div className="max-w-[650px] mx-auto text-center mb-12 fade-in-on-scroll appear">
                    <span className="text-xs font-bold uppercase tracking-[2px] text-terracotta mb-3 inline-block">Aprende con Nosotros</span>
                    <h2 className="font-heading text-3xl sm:text-4xl font-bold text-primary-dark mb-4">Manual Básico de Supervivencia Vegetal</h2>
                    <p className="text-charcoal-light">Aprende las claves fundamentales para mantener tus plantas sanas y felices. El bienestar de tu hogar se alimenta de sus cuidados cotidianos.</p>
                </div>

                {/* Tabs Wrapper */}
                <div className="bg-white rounded-lg shadow-md overflow-hidden border border-primary/5 fade-in-on-scroll appear">
                    
                    {/* Headers */}
                    <div className="flex flex-col md:flex-row bg-sage-ultra border-b border-primary/5">
                        {tabs.map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex-1 py-6 px-6 font-semibold transition-all duration-200 flex items-center justify-center gap-2 border-b-2 md:border-b-[3px] ${
                                    activeTab === tab.id
                                        ? 'bg-white text-primary-dark border-primary'
                                        : 'text-charcoal-light border-transparent hover:text-primary hover:bg-primary/2'
                                }`}
                            >
                                <i className={`fa-solid ${tab.icon} text-lg ${activeTab === tab.id ? 'text-terracotta' : ''}`}></i>
                                <span>{tab.label}</span>
                            </button>
                        ))}
                    </div>

                    {/* Content panels */}
                    <div className="p-8 sm:p-12">
                        
                        {activeTab === 'riego' && (
                            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center animate-fadeIn">
                                <div className="md:col-span-7">
                                    <h3 className="text-xl sm:text-2xl font-heading font-bold text-primary-dark mb-5">No ahogues su respiración: La Regla del Palillo</h3>
                                    <p className="text-charcoal-light mb-6">El error más común con las plantas de interior es el exceso de agua. Las raíces necesitan aire para respirar; si la tierra está permanentemente encharcada, las raíces se pudren rápidamente.</p>
                                    <ul className="flex flex-col gap-4 mb-6">
                                        <li className="flex items-start gap-3 text-sm text-charcoal">
                                            <i className="fa-solid fa-circle-check text-primary mt-1"></i>
                                            <span><strong>Prueba del dedo:</strong> Introduce el dedo 2-3 cm en el sustrato. Riega solo si está completamente seco.</span>
                                        </li>
                                        <li className="flex items-start gap-3 text-sm text-charcoal">
                                            <i className="fa-solid fa-circle-check text-primary mt-1"></i>
                                            <span><strong>Maceta con drenaje:</strong> Asegúrate de que tu maceta tenga agujeros inferiores. Retira siempre el agua sobrante del plato después de 15 minutos.</span>
                                        </li>
                                        <li className="flex items-start gap-3 text-sm text-charcoal">
                                            <i className="fa-solid fa-circle-check text-primary mt-1"></i>
                                            <span><strong>Riego profundo:</strong> Es mejor regar a fondo y espaciado que echar pequeñas gotas todos los días.</span>
                                        </li>
                                    </ul>
                                    <div className="border-l-4 border-terracotta pl-5 text-primary-dark italic">
                                        "Ante la duda, es mil veces más fácil recuperar una planta seca que una planta ahogada."
                                    </div>
                                </div>
                                <div className="md:col-span-5">
                                    <img 
                                        src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=600&auto=format&fit=crop" 
                                        alt="Regar plantas con regadera" 
                                        className="rounded-md shadow-md w-full aspect-square md:aspect-[1.1] object-cover" 
                                    />
                                </div>
                            </div>
                        )}

                        {activeTab === 'iluminacion' && (
                            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center animate-fadeIn">
                                <div className="md:col-span-7">
                                    <h3 className="text-xl sm:text-2xl font-heading font-bold text-primary-dark mb-5">Entiende el idioma de las hojas</h3>
                                    <p className="text-charcoal-light mb-6">La luz es el alimento de las plantas. Sin ella, no pueden realizar la fotosíntesis. Sin embargo, el exceso de sol directo en variedades tropicales puede causar quemaduras irreversibles.</p>
                                    <ul className="flex flex-col gap-4 mb-6">
                                        <li className="flex items-start gap-3 text-sm text-charcoal">
                                            <i className="fa-solid fa-circle-check text-primary mt-1"></i>
                                            <span><strong>Luz filtrada / tamizada:</strong> Una cortina blanca fina es la mejor aliada para simular el dosel forestal de donde provienen las plantas de interior.</span>
                                        </li>
                                        <li className="flex items-start gap-3 text-sm text-charcoal">
                                            <i className="fa-solid fa-circle-check text-primary mt-1"></i>
                                            <span><strong>Rotación trimestral:</strong> Gira la maceta 90 grados cada cierto tiempo para que toda la planta reciba luz homogénea y crezca recta.</span>
                                        </li>
                                        <li className="flex items-start gap-3 text-sm text-charcoal">
                                            <i className="fa-solid fa-circle-check text-primary mt-1"></i>
                                            <span><strong>Hojas amarillas vs. estiradas:</strong> Hojas que pierden color indican exceso de luz; tallos muy delgados y distantes (etiolación) buscan desesperadamente más luz.</span>
                                        </li>
                                    </ul>
                                </div>
                                <div className="md:col-span-5">
                                    <img 
                                        src="https://images.unsplash.com/photo-1545241047-6083a3684587?q=80&w=600&auto=format&fit=crop" 
                                        alt="Plantas cerca de una ventana iluminada" 
                                        className="rounded-md shadow-md w-full aspect-square md:aspect-[1.1] object-cover" 
                                    />
                                </div>
                            </div>
                        )}

                        {activeTab === 'humedad' && (
                            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center animate-fadeIn">
                                <div className="md:col-span-7">
                                    <h3 className="text-xl sm:text-2xl font-heading font-bold text-primary-dark mb-5">Recrea el sotobosque tropical</h3>
                                    <p className="text-charcoal-light mb-6">Nuestros hogares suelen ser muy secos, especialmente en invierno con la calefacción o en verano con el aire acondicionado. Las plantas tropicales aman una humedad relativa superior al 50%.</p>
                                    <ul className="flex flex-col gap-4 mb-6">
                                        <li className="flex items-start gap-3 text-sm text-charcoal">
                                            <i className="fa-solid fa-circle-check text-primary mt-1"></i>
                                            <span><strong>El truco de las piedrecitas:</strong> Coloca la maceta sobre un plato con guijarros y agua. El agua al evaporarse rodeará la planta sin tocar las raíces.</span>
                                        </li>
                                        <li className="flex items-start gap-3 text-sm text-charcoal">
                                            <i className="fa-solid fa-circle-check text-primary mt-1"></i>
                                            <span><strong>Agrupación inteligente:</strong> Agrupar varias plantas crea un microclima natural donde transpiran juntas, reteniendo la humedad local.</span>
                                        </li>
                                        <li className="flex items-start gap-3 text-sm text-charcoal">
                                            <i className="fa-solid fa-circle-check text-primary mt-1"></i>
                                            <span><strong>Pulverización:</strong> Si rocías agua en las hojas, que sea muy fina y a primera hora del día para evitar hongos foliares.</span>
                                        </li>
                                    </ul>
                                </div>
                                <div className="md:col-span-5">
                                    <img 
                                        src="https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?q=80&w=600&auto=format&fit=crop" 
                                        alt="Hojas mojadas por spray de agua" 
                                        className="rounded-md shadow-md w-full aspect-square md:aspect-[1.1] object-cover" 
                                    />
                                </div>
                            </div>
                        )}

                        {activeTab === 'tierra' && (
                            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center animate-fadeIn">
                                <div className="md:col-span-7">
                                    <h3 className="text-xl sm:text-2xl font-heading font-bold text-primary-dark mb-5">La base de todo: Un suelo esponjoso y vivo</h3>
                                    <p className="text-charcoal-light mb-6">Un sustrato genérico apelmazado asfixia a la planta. Un buen sustrato botánico debe retener la humedad pero drenar con total soltura.</p>
                                    <ul className="flex flex-col gap-4 mb-6">
                                        <li className="flex items-start gap-3 text-sm text-charcoal">
                                            <i className="fa-solid fa-circle-check text-primary mt-1"></i>
                                            <span><strong>Ingredientes clave:</strong> Fibra de coco (da estructura), perlita (airea y drena) y humus de lombriz (nutre orgánicamente).</span>
                                        </li>
                                        <li className="flex items-start gap-3 text-sm text-charcoal">
                                            <i className="fa-solid fa-circle-check text-primary mt-1"></i>
                                            <span><strong>El momento del trasplante:</strong> Hazlo solo en primavera u otoño, y únicamente si las raíces asoman por debajo o si la planta ha detenido su crecimiento por falta de espacio.</span>
                                        </li>
                                        <li className="flex items-start gap-3 text-sm text-charcoal">
                                            <i className="fa-solid fa-circle-check text-primary mt-1"></i>
                                            <span><strong>Nutrición periódica:</strong> Durante primavera y verano, añade abono orgánico líquido cada 15-30 días para impulsar hojas nuevas.</span>
                                        </li>
                                    </ul>
                                </div>
                                <div className="md:col-span-5">
                                    <img 
                                        src="https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?q=80&w=600&auto=format&fit=crop" 
                                        alt="Manos trabajando en tierra fértil" 
                                        className="rounded-md shadow-md w-full aspect-square md:aspect-[1.1] object-cover" 
                                    />
                                </div>
                            </div>
                        )}

                    </div>
                </div>

            </div>
        </section>
    );
}
