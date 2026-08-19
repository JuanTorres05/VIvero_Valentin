"use client";

import React, { useState, useEffect } from 'react';
import { useCart } from '@/context/CartContext';

export default function Catalog() {
    const { addToCart, setActiveDetailProduct } = useCart();
    const [productList, setProductList] = useState([]);
    const [activeFilter, setActiveFilter] = useState('all');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/api/products')
            .then(res => res.json())
            .then(data => {
                if (Array.isArray(data)) {
                    setProductList(data);
                }
                setLoading(false);
            })
            .catch(err => {
                console.error("Error fetching products:", err);
                setLoading(false);
            });
    }, []);

    const filteredProducts = activeFilter === 'all' 
        ? productList 
        : productList.filter(p => p.category === activeFilter);

    const categories = [
        { id: 'all', label: 'Todas' },
        { id: 'interior', label: 'Plantas de Interior' },
        { id: 'exterior', label: 'Plantas de Exterior' },
        { id: 'accesorios', label: 'Macetas & Herramientas' },
        { id: 'insumos', label: 'Tierra, Semillas & Cuidado' }
    ];

    return (
        <section id="catalogo" className="py-24 bg-cream">
            <div className="max-w-[1200px] mx-auto px-6">
                
                {/* Header */}
                <div className="max-w-[650px] mx-auto text-center mb-12 fade-in-on-scroll appear">
                    <span className="text-xs font-bold uppercase tracking-[2px] text-terracotta mb-3 inline-block">Colección Curada</span>
                    <h2 className="font-heading text-3xl sm:text-4xl font-bold text-primary-dark mb-4">Nuestras Plantas y Accesorios</h2>
                    <p className="text-charcoal-light">Explora nuestra colección selecta de plantas saludables y accesorios de diseño listos para transformar tu espacio.</p>
                </div>

                {/* Filters */}
                <div className="flex justify-center gap-3 mb-12 flex-wrap fade-in-on-scroll appear">
                    {categories.map(cat => (
                        <button
                            key={cat.id}
                            onClick={() => setActiveFilter(cat.id)}
                            className={`px-6 py-2.5 rounded-full text-sm font-semibold border shadow-sm transition-all duration-200 ${
                                activeFilter === cat.id
                                    ? 'bg-primary text-white border-primary shadow-md scale-105'
                                    : 'bg-white text-charcoal-light border-primary/10 hover:bg-sage-ultra hover:text-primary'
                            }`}
                        >
                            {cat.label}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                {loading ? (
                    <div className="flex justify-center items-center py-24">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {filteredProducts.map(product => {
                            const isPlant = product.category === 'interior' || product.category === 'exterior';
                            const categoryLabel = 
                                product.category === 'interior' ? 'Interior' : 
                                product.category === 'exterior' ? 'Exterior' : 
                                product.category === 'insumos' ? 'Insumos' : 'Accesorio';

                            
                            return (
                                <div 
                                    key={product.id} 
                                    className="bg-white rounded-md shadow-sm border border-primary/5 hover:border-primary/10 hover:-translate-y-2 hover:shadow-md transition-all duration-300 flex flex-col overflow-hidden group fade-in-on-scroll appear"
                                >
                                    {/* Image */}
                                    <div className="relative aspect-square overflow-hidden bg-sage-ultra">
                                        <img 
                                            src={product.image} 
                                            alt={product.name} 
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 cursor-pointer"
                                            onClick={() => setActiveDetailProduct(product)}
                                        />
                                        <div className="absolute top-4 left-4 right-4 flex justify-between pointer-events-none">
                                            <span className="text-[10px] font-bold uppercase tracking-wide bg-white/90 text-charcoal px-2 py-1 rounded shadow-sm">
                                                {categoryLabel}
                                            </span>
                                            {isPlant && (
                                                product.petSafe ? (
                                                    <span className="text-[10px] font-bold uppercase tracking-wide bg-sage-light text-primary-dark px-2 py-1 rounded shadow-sm inline-flex items-center gap-1">
                                                        <i className="fa-solid fa-shield-dog"></i> Apta Mascotas
                                                    </span>
                                                ) : (
                                                    <span className="text-[10px] font-bold uppercase tracking-wide bg-terracotta-light text-terracotta px-2 py-1 rounded shadow-sm inline-flex items-center gap-1">
                                                        <i className="fa-solid fa-triangle-exclamation"></i> Tóxica
                                                    </span>
                                                )
                                            )}
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="p-6 flex flex-col flex-grow">
                                        <span className="text-[11px] font-bold uppercase text-terracotta tracking-wider mb-1.5">{product.spanishName}</span>
                                        <h3 
                                            className="text-lg font-bold text-primary-dark mb-2 hover:text-primary transition-colors cursor-pointer line-clamp-1"
                                            onClick={() => setActiveDetailProduct(product)}
                                        >
                                            {product.name}
                                        </h3>
                                        
                                        <div className="flex gap-4 text-[11px] text-charcoal-light mb-4">
                                            {product.light !== 'N/A' && (
                                                <div className="flex items-center gap-1">
                                                    <i className="fa-solid fa-sun text-sage"></i>
                                                    <span>Luz: {product.light}</span>
                                                </div>
                                            )}
                                            {product.careLevel !== 'Ninguno' && (
                                                <div className="flex items-center gap-1">
                                                    <i className="fa-solid fa-hand-holding-heart text-sage"></i>
                                                    <span>Cuidados: {product.careLevel}</span>
                                                </div>
                                            )}
                                        </div>

                                        {/* Action row */}
                                        <div className="flex items-center justify-between mt-auto pt-4 border-t border-primary/5">
                                            <span className="font-heading text-xl font-bold text-charcoal">${product.price.toFixed(2)}</span>
                                            <button 
                                                onClick={() => addToCart(product)}
                                                className="w-9 h-9 rounded-full bg-sage-ultra text-primary hover:bg-primary hover:text-white hover:scale-105 transition-all duration-200 flex items-center justify-center text-sm"
                                                aria-label="Añadir al carrito"
                                            >
                                                <i className="fa-solid fa-plus"></i>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}

            </div>
        </section>
    );
}
