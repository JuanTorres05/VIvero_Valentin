"use client";

import React, { useEffect } from 'react';
import { useCart } from '@/context/CartContext';

export default function ProductModal() {
    const { activeDetailProduct, setActiveDetailProduct, addToCart } = useCart();

    // Close on Escape key press
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                setActiveDetailProduct(null);
            }
        };

        if (activeDetailProduct) {
            document.body.style.overflow = 'hidden';
            window.addEventListener('keydown', handleKeyDown);
        } else {
            document.body.style.overflow = '';
        }

        return () => {
            document.body.style.overflow = '';
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [activeDetailProduct, setActiveDetailProduct]);

    if (!activeDetailProduct) return null;

    const product = activeDetailProduct;
    const isPlant = product.category === 'interior' || product.category === 'exterior';
    const categoryLabel = 
        product.category === 'interior' ? 'Planta de Interior' : 
        product.category === 'exterior' ? 'Planta de Exterior' : 
        product.category === 'insumos' ? 'Insumos & Tierra' : 'Accesorio de Diseño';


    return (
        <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/40 backdrop-blur-sm animate-fadeIn"
            onClick={() => setActiveDetailProduct(null)}
        >
            {/* Modal Box */}
            <div 
                className="relative w-full max-w-[850px] bg-white rounded-md shadow-lg overflow-hidden flex flex-col md:flex-row max-h-[90vh] md:max-h-none"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Close Button */}
                <button 
                    onClick={() => setActiveDetailProduct(null)}
                    className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/80 hover:bg-white text-charcoal hover:scale-105 shadow-sm hover:shadow transition-all duration-200 flex items-center justify-center text-lg"
                    aria-label="Cerrar modal"
                >
                    <i className="fa-solid fa-xmark"></i>
                </button>

                {/* Left Side: Image */}
                <div className="w-full md:w-1/2 relative bg-sage-ultra h-[300px] md:h-auto min-h-[250px] md:min-h-[450px]">
                    <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-4 left-4">
                        <span className="text-[10px] font-bold uppercase tracking-wider bg-white/90 text-charcoal px-3 py-1.5 rounded shadow-sm">
                            {categoryLabel}
                        </span>
                    </div>
                </div>

                {/* Right Side: Content */}
                <div className="w-full md:w-1/2 p-8 md:p-10 flex flex-col overflow-y-auto max-h-[calc(90vh-300px)] md:max-h-[550px] justify-between">
                    <div>
                        <span className="text-xs font-bold uppercase text-terracotta tracking-[2px] mb-2 block">
                            {product.spanishName}
                        </span>
                        <h2 className="font-heading text-2xl md:text-3xl font-bold text-primary-dark mb-4">
                            {product.name}
                        </h2>
                        
                        <div className="text-2xl font-bold text-charcoal mb-6">
                            ${product.price.toFixed(2)}
                        </div>
                        
                        <p className="text-charcoal-light text-sm leading-relaxed mb-6">
                            {product.description}
                        </p>

                        {/* Specs */}
                        <div className="space-y-3.5 border-t border-primary/5 pt-5 mb-8">
                            {product.light !== 'N/A' && (
                                <div className="flex items-center gap-3 text-sm text-charcoal-light">
                                    <span className="w-8 h-8 rounded-full bg-sage-ultra flex items-center justify-center text-primary text-xs">
                                        <i className="fa-solid fa-sun"></i>
                                    </span>
                                    <span>Luz requerida: <strong className="text-charcoal font-semibold">{product.light}</strong></span>
                                </div>
                            )}
                            
                            {product.careLevel !== 'Ninguno' && (
                                <div className="flex items-center gap-3 text-sm text-charcoal-light">
                                    <span className="w-8 h-8 rounded-full bg-sage-ultra flex items-center justify-center text-primary text-xs">
                                        <i className="fa-solid fa-hand-holding-heart"></i>
                                    </span>
                                    <span>Cuidados: <strong className="text-charcoal font-semibold">{product.careLevel}</strong></span>
                                </div>
                            )}

                            {isPlant && (
                                <div className="flex items-center gap-3 text-sm">
                                    {product.petSafe ? (
                                        <>
                                            <span className="w-8 h-8 rounded-full bg-sage-light flex items-center justify-center text-primary-dark text-xs">
                                                <i className="fa-solid fa-shield-dog"></i>
                                            </span>
                                            <span className="text-primary-dark font-medium">Apta para convivir con mascotas (No tóxica)</span>
                                        </>
                                    ) : (
                                        <>
                                            <span className="w-8 h-8 rounded-full bg-terracotta-light flex items-center justify-center text-terracotta text-xs">
                                                <i className="fa-solid fa-triangle-exclamation"></i>
                                            </span>
                                            <span className="text-terracotta font-medium">Tóxica para mascotas. Mantener fuera de su alcance</span>
                                        </>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Add to Cart Button */}
                    <div className="pt-4 border-t border-primary/5">
                        <button 
                            onClick={() => {
                                addToCart(product);
                                setActiveDetailProduct(null);
                            }}
                            className="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-3 px-6 rounded-md hover:scale-[1.02] shadow-sm hover:shadow transition-all duration-200 flex items-center justify-center gap-2"
                        >
                            <i className="fa-solid fa-bag-shopping"></i>
                            Añadir al Carrito
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
