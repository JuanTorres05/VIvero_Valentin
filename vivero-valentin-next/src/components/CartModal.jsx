"use client";

import React from 'react';
import { useCart } from '@/context/CartContext';

export default function CartModal() {
    const { 
        cart, 
        isCartOpen, 
        setIsCartOpen, 
        removeFromCart, 
        cartSubtotal, 
        clearCart 
    } = useCart();

    const handleCheckout = () => {
        alert("¡Muchas gracias por tu visita virtual! Esta es una simulación de checkout para Vivero Valentín. Tus plantas ideales están seguras con nosotros.");
        clearCart();
        setIsCartOpen(false);
    };

    return (
        <>
            {/* Sliding Sidebar */}
            <div className={`fixed top-0 right-0 w-full sm:w-[380px] h-screen bg-cream shadow-lg z-[1200] p-8 flex flex-col transition-transform duration-300 ease-out transform ${
                isCartOpen ? 'translate-x-0' : 'translate-x-full'
            }`}>
                <div className="flex items-center justify-between border-b border-primary/8 pb-5 mb-6">
                    <h3 className="text-lg font-bold text-primary-dark font-heading flex items-center gap-2">
                        <i className="fa-solid fa-bag-shopping text-primary"></i> Tu Carrito de Compra
                    </h3>
                    <button 
                        onClick={() => setIsCartOpen(false)} 
                        className="text-2xl text-charcoal-light hover:text-charcoal"
                    >
                        &times;
                    </button>
                </div>

                {/* Items container */}
                <div className="flex-grow overflow-y-auto pr-1 flex flex-col gap-4 mb-6 scrollbar-thin">
                    {cart.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-center text-charcoal-light">
                            <div className="text-[3.5rem] text-sage-light mb-4">
                                <i className="fa-solid fa-seedling"></i>
                            </div>
                            <p className="mb-6 text-sm">Tu carrito está vacío.</p>
                            <button 
                                onClick={() => setIsCartOpen(false)}
                                className="bg-primary text-white text-xs font-semibold px-6 py-2.5 rounded-full hover:bg-primary-dark shadow-sm transition-all"
                            >
                                Explorar Catálogo
                            </button>
                        </div>
                    ) : (
                        cart.map(item => (
                            <div key={item.id} className="bg-white rounded-md p-3.5 shadow-sm border border-primary/5 flex gap-3.5">
                                <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded bg-sage-ultra" />
                                <div className="flex-grow flex flex-col justify-between">
                                    <span className="text-xs font-bold text-primary-dark leading-tight line-clamp-1">{item.name}</span>
                                    <div className="flex justify-between items-center mt-1">
                                        <span className="text-xs font-semibold text-charcoal">{item.quantity} x ${item.price.toFixed(2)}</span>
                                        <button 
                                            onClick={() => removeFromCart(item.id)}
                                            className="text-[10px] text-alert-red font-bold hover:underline"
                                        >
                                            Eliminar
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Summary */}
                {cart.length > 0 && (
                    <div className="border-t border-primary/8 pt-5 bg-cream flex flex-col gap-3">
                        <div className="flex justify-between text-sm text-charcoal">
                            <span>Subtotal:</span>
                            <span className="font-semibold">${cartSubtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-sm text-charcoal">
                            <span>Envío:</span>
                            <span className="text-primary font-bold">¡Gratis! (Apertura)</span>
                        </div>
                        <hr className="border-primary/8 my-1" />
                        <div className="flex justify-between items-center text-lg font-heading font-bold text-charcoal mb-4">
                            <span>Total:</span>
                            <span>${cartSubtotal.toFixed(2)}</span>
                        </div>
                        <button 
                            onClick={handleCheckout}
                            className="bg-primary text-white font-semibold py-3.5 rounded-full hover:bg-primary-dark w-full shadow-sm hover:shadow transition-all duration-300 text-sm"
                        >
                            Proceder al Pago
                        </button>
                    </div>
                )}
            </div>

            {/* Back Overlay */}
            <div 
                onClick={() => setIsCartOpen(false)} 
                className={`fixed top-0 left-0 w-screen h-screen bg-charcoal/40 backdrop-blur-sm z-[1050] transition-opacity duration-300 ${
                    isCartOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                }`}
            ></div>
        </>
    );
}
