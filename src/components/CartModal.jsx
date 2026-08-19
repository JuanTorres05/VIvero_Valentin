"use client";

import React, { useState, useEffect } from 'react';
import { useCart } from '@/context/CartContext';

export default function CartModal() {
    const { 
        cart, 
        isCartOpen, 
        setIsCartOpen, 
        removeFromCart, 
        updateQuantity,
        cartSubtotal, 
        clearCart 
    } = useCart();

    const [step, setStep] = useState('cart'); // 'cart' | 'checkout'
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    // Form state
    const [formData, setFormData] = useState({
        customer: '',
        address: '',
        phone: '',
        paymentMethod: 'Efectivo al entregar',
        notes: ''
    });

    // Reset step & errors when cart modal opens/closes
    useEffect(() => {
        if (!isCartOpen) {
            setStep('cart');
            setErrorMessage('');
        }
    }, [isCartOpen]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errorMessage) setErrorMessage('');
    };

    const handleConfirmOrder = async (e) => {
        e.preventDefault();
        
        if (!formData.customer.trim()) {
            setErrorMessage('Por favor, ingresa tu nombre completo.');
            return;
        }
        if (!formData.address.trim()) {
            setErrorMessage('Por favor, ingresa la dirección de entrega.');
            return;
        }
        if (!formData.phone.trim()) {
            setErrorMessage('Por favor, ingresa un número de teléfono de contacto.');
            return;
        }

        setIsSubmitting(true);
        setErrorMessage('');

        try {
            // 1. Save order to backend database
            const response = await fetch('/api/orders', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    customer: formData.customer.trim(),
                    address: formData.address.trim(),
                    phone: formData.phone.trim(),
                    paymentMethod: formData.paymentMethod,
                    notes: formData.notes.trim(),
                    total: cartSubtotal,
                    items: cart.map(item => ({
                        id: item.id,
                        name: item.name,
                        price: item.price,
                        quantity: item.quantity
                    }))
                }),
            });

            let orderId = 'PENDIENTE';
            if (response.ok) {
                const newOrder = await response.json();
                orderId = newOrder.id;
            }

            // 2. Build WhatsApp formatted message
            const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "573025804630";
            const cleanPhone = whatsappNumber.replace(/[^0-9]/g, '');

            const itemsText = cart.map(item => 
                `• ${item.quantity}x ${item.name} - $${(item.price * item.quantity).toFixed(2)}`
            ).join('\n');

            const messageText = 
`🌱 *¡Nuevo Pedido en Vivero Valentín!*
----------------------------------
🆔 *Pedido:* #${orderId}
👤 *Cliente:* ${formData.customer.trim()}
📍 *Dirección:* ${formData.address.trim()}
📞 *Teléfono:* ${formData.phone.trim()}
💳 *Pago:* ${formData.paymentMethod}
${formData.notes.trim() ? `📝 *Nota:* ${formData.notes.trim()}\n` : ''}
🛒 *Detalle del Pedido:*
${itemsText}

----------------------------------
💰 *Total a Pagar:* $${cartSubtotal.toFixed(2)}
🚚 *Envío:* ¡Gratis! (Promoción Apertura)

¡Hola! Me gustaría confirmar este pedido para coordinar la entrega.`;

            const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(messageText)}`;
            
            // 3. Open WhatsApp Web/App
            window.open(whatsappUrl, '_blank');

            // 4. Clean up state
            clearCart();
            setIsCartOpen(false);
            setStep('cart');
            setFormData({
                customer: '',
                address: '',
                phone: '',
                paymentMethod: 'Efectivo al entregar',
                notes: ''
            });

        } catch (error) {
            console.error("Error processing order:", error);
            setErrorMessage("Ocurrió un error al registrar el pedido. Intenta nuevamente.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <>
            {/* Sliding Sidebar */}
            <div className={`fixed top-0 right-0 w-full sm:w-[420px] h-screen bg-cream shadow-lg z-[1200] p-6 sm:p-8 flex flex-col transition-transform duration-300 ease-out transform ${
                isCartOpen ? 'translate-x-0' : 'translate-x-full'
            }`}>
                
                {/* Header */}
                <div className="flex items-center justify-between border-b border-primary/10 pb-5 mb-5">
                    <div className="flex items-center gap-2">
                        {step === 'checkout' && (
                            <button 
                                onClick={() => setStep('cart')}
                                className="w-8 h-8 rounded-full bg-sage-ultra text-primary hover:bg-sage-light transition-colors flex items-center justify-center text-sm mr-1"
                                title="Volver al carrito"
                            >
                                <i className="fa-solid fa-arrow-left"></i>
                            </button>
                        )}
                        <h3 className="text-lg font-bold text-primary-dark font-heading flex items-center gap-2">
                            {step === 'cart' ? (
                                <>
                                    <i className="fa-solid fa-bag-shopping text-primary"></i> Tu Carrito
                                </>
                            ) : (
                                <>
                                    <i className="fa-solid fa-truck-ramp-box text-primary"></i> Datos de Entrega
                                </>
                            )}
                        </h3>
                    </div>

                    <button 
                        onClick={() => setIsCartOpen(false)} 
                        className="w-8 h-8 rounded-full hover:bg-sage-ultra text-charcoal-light hover:text-charcoal transition-colors flex items-center justify-center text-lg"
                        aria-label="Cerrar carrito"
                    >
                        &times;
                    </button>
                </div>

                {/* STEP 1: CART ITEMS */}
                {step === 'cart' && (
                    <>
                        <div className="flex-grow overflow-y-auto pr-1 flex flex-col gap-3.5 mb-5 scrollbar-thin">
                            {cart.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-full text-center text-charcoal-light my-auto">
                                    <div className="w-20 h-20 rounded-full bg-sage-ultra flex items-center justify-center text-[2.5rem] text-primary mb-4">
                                        <i className="fa-solid fa-seedling"></i>
                                    </div>
                                    <h4 className="font-heading text-lg font-bold text-primary-dark mb-1">Tu carrito está vacío</h4>
                                    <p className="mb-6 text-xs text-charcoal-light max-w-[220px]">
                                        Explora nuestro catálogo y dale vida verde a tus espacios.
                                    </p>
                                    <button 
                                        onClick={() => setIsCartOpen(false)}
                                        className="bg-primary text-white text-xs font-semibold px-6 py-3 rounded-full hover:bg-primary-dark shadow-sm hover:scale-[1.02] transition-all"
                                    >
                                        Explorar Catálogo
                                    </button>
                                </div>
                            ) : (
                                cart.map(item => (
                                    <div key={item.id} className="bg-white rounded-md p-3.5 shadow-sm border border-primary/5 flex gap-3.5 items-center">
                                        <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-md bg-sage-ultra flex-shrink-0" />
                                        
                                        <div className="flex-grow flex flex-col justify-between">
                                            <div className="flex justify-between items-start gap-2">
                                                <span className="text-xs font-bold text-primary-dark leading-tight line-clamp-1">{item.name}</span>
                                                <button 
                                                    onClick={() => removeFromCart(item.id)}
                                                    className="text-charcoal-light hover:text-alert-red transition-colors text-xs p-1"
                                                    title="Eliminar producto"
                                                >
                                                    <i className="fa-regular fa-trash-can"></i>
                                                </button>
                                            </div>

                                            <div className="flex justify-between items-center mt-2">
                                                <div className="flex items-center border border-primary/15 rounded-md bg-cream-dark/30">
                                                    <button 
                                                        onClick={() => updateQuantity(item.id, -1)}
                                                        className="w-6 h-6 flex items-center justify-center text-xs text-charcoal hover:bg-primary/10 rounded-l-md transition-colors"
                                                    >
                                                        -
                                                    </button>
                                                    <span className="w-7 text-center text-xs font-bold text-charcoal">{item.quantity}</span>
                                                    <button 
                                                        onClick={() => updateQuantity(item.id, 1)}
                                                        className="w-6 h-6 flex items-center justify-center text-xs text-charcoal hover:bg-primary/10 rounded-r-md transition-colors"
                                                    >
                                                        +
                                                    </button>
                                                </div>

                                                <span className="text-xs font-bold text-charcoal">
                                                    ${(item.price * item.quantity).toFixed(2)}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        {cart.length > 0 && (
                            <div className="border-t border-primary/10 pt-4 bg-cream flex flex-col gap-3">
                                <div className="flex justify-between text-xs text-charcoal">
                                    <span>Subtotal:</span>
                                    <span className="font-semibold">${cartSubtotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-xs text-charcoal">
                                    <span>Envío:</span>
                                    <span className="text-primary font-bold">¡Gratis! (Promoción)</span>
                                </div>
                                <hr className="border-primary/8 my-0.5" />
                                <div className="flex justify-between items-center text-base font-heading font-bold text-charcoal mb-2">
                                    <span>Total a Pagar:</span>
                                    <span className="text-primary-dark text-lg">${cartSubtotal.toFixed(2)}</span>
                                </div>
                                
                                <button 
                                    onClick={() => setStep('checkout')}
                                    className="bg-primary text-white font-semibold py-3 px-6 rounded-full hover:bg-primary-dark w-full shadow-sm hover:shadow transition-all duration-200 text-sm flex items-center justify-center gap-2 group"
                                >
                                    <span>Continuar a Datos de Envío</span>
                                    <i className="fa-solid fa-arrow-right text-xs group-hover:translate-x-1 transition-transform"></i>
                                </button>
                            </div>
                        )}
                    </>
                )}

                {/* STEP 2: CHECKOUT FORM */}
                {step === 'checkout' && (
                    <form onSubmit={handleConfirmOrder} className="flex-grow flex flex-col justify-between overflow-y-auto pr-1">
                        <div className="space-y-4">
                            <p className="text-xs text-charcoal-light">
                                Completa tus datos para enviarte la confirmación del pedido directamente a WhatsApp.
                            </p>

                            {errorMessage && (
                                <div className="bg-alert-redlight border border-alert-red/30 text-alert-red text-xs p-3 rounded-md flex items-center gap-2 animate-fadeIn">
                                    <i className="fa-solid fa-circle-exclamation flex-shrink-0"></i>
                                    <span>{errorMessage}</span>
                                </div>
                            )}

                            <div>
                                <label className="block text-xs font-bold text-primary-dark mb-1">
                                    Nombre Completo <span className="text-alert-red">*</span>
                                </label>
                                <input 
                                    type="text" 
                                    name="customer"
                                    value={formData.customer}
                                    onChange={handleInputChange}
                                    placeholder="Ej. María García"
                                    className="w-full px-3.5 py-2.5 bg-white border border-primary/20 rounded-md text-xs text-charcoal focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-charcoal-light/50"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-primary-dark mb-1">
                                    Dirección de Entrega <span className="text-alert-red">*</span>
                                </label>
                                <input 
                                    type="text" 
                                    name="address"
                                    value={formData.address}
                                    onChange={handleInputChange}
                                    placeholder="Ej. Calle Los Olivos 123, Depto 402"
                                    className="w-full px-3.5 py-2.5 bg-white border border-primary/20 rounded-md text-xs text-charcoal focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-charcoal-light/50"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-primary-dark mb-1">
                                    Teléfono / WhatsApp <span className="text-alert-red">*</span>
                                </label>
                                <input 
                                    type="tel" 
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleInputChange}
                                    placeholder="Ej. +54 9 11 1234-5678"
                                    className="w-full px-3.5 py-2.5 bg-white border border-primary/20 rounded-md text-xs text-charcoal focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-charcoal-light/50"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-primary-dark mb-1">
                                    Método de Pago Preferido
                                </label>
                                <select 
                                    name="paymentMethod"
                                    value={formData.paymentMethod}
                                    onChange={handleInputChange}
                                    className="w-full px-3.5 py-2.5 bg-white border border-primary/20 rounded-md text-xs text-charcoal focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all cursor-pointer"
                                >
                                    <option value="Efectivo al entregar">💵 Efectivo al entregar</option>
                                    <option value="Transferencia Bancaria">🏦 Transferencia Bancaria</option>
                                    <option value="Yape / Plin / Pago Móvil">📱 Yape / Plin / Pago Móvil</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-primary-dark mb-1">
                                    Notas Especiales (Opcional)
                                </label>
                                <textarea 
                                    name="notes"
                                    value={formData.notes}
                                    onChange={handleInputChange}
                                    rows="2"
                                    placeholder="Ej. Timbrar el timbre 'García' o dejar en recepción"
                                    className="w-full px-3.5 py-2 py-2 bg-white border border-primary/20 rounded-md text-xs text-charcoal focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-charcoal-light/50 resize-none"
                                ></textarea>
                            </div>
                        </div>

                        {/* Submit section */}
                        <div className="border-t border-primary/10 pt-4 mt-4 bg-cream flex flex-col gap-3">
                            <div className="flex justify-between items-center text-sm font-heading font-bold text-charcoal">
                                <span>Total del Pedido:</span>
                                <span className="text-primary-dark text-base">${cartSubtotal.toFixed(2)}</span>
                            </div>

                            <button 
                                type="submit"
                                disabled={isSubmitting}
                                className="bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold py-3.5 px-6 rounded-full w-full shadow-sm hover:shadow transition-all duration-200 text-sm flex items-center justify-center gap-2.5 disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? (
                                    <>
                                        <i className="fa-solid fa-spinner animate-spin"></i>
                                        <span>Procesando...</span>
                                    </>
                                ) : (
                                    <>
                                        <i className="fa-brands fa-whatsapp text-lg"></i>
                                        <span>Confirmar Pedido por WhatsApp</span>
                                    </>
                                )}
                            </button>

                            <button 
                                type="button"
                                onClick={() => setStep('cart')}
                                className="text-xs text-charcoal-light hover:text-charcoal py-1 transition-colors text-center font-medium"
                            >
                                Volver al Carrito
                            </button>
                        </div>
                    </form>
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

