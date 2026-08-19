"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminPage() {
    const router = useRouter();
    const [isAuthorized, setIsAuthorized] = useState(false);
    const [password, setPassword] = useState('');
    const [loginError, setLoginError] = useState('');
    
    // Products State
    const [products, setProducts] = useState([]);
    const [loadingProducts, setLoadingProducts] = useState(true);
    
    // View state: 'list' | 'create' | 'edit'
    const [view, setView] = useState('list');
    const [activeProductId, setActiveProductId] = useState(null);
    
    // Image Upload State
    const [uploadingImage, setUploadingImage] = useState(false);
    const [imagePreview, setImagePreview] = useState('');
    
    // Form state
    const [formData, setFormData] = useState({
        name: '',
        spanishName: '',
        category: 'interior',
        price: '',
        description: '',
        careLevel: 'Bajo',
        careLevelCode: 'poco',
        light: 'Indirecta',
        lightCode: 'indirecta',
        petSafe: true,
        image: ''
    });

    const [formError, setFormError] = useState('');
    const [formSuccess, setFormSuccess] = useState('');
    const [saving, setSaving] = useState(false);

    // Authentication Check on Mount
    useEffect(() => {
        const auth = sessionStorage.getItem('admin_authenticated');
        if (auth === 'true') {
            setIsAuthorized(true);
            fetchProducts();
        }
    }, []);

    const fetchProducts = async () => {
        setLoadingProducts(true);
        try {
            const res = await fetch('/api/products');
            if (res.ok) {
                const data = await res.json();
                setProducts(data);
            }
        } catch (error) {
            console.error("Error cargando productos:", error);
        } finally {
            setLoadingProducts(false);
        }
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoginError('');
        try {
            const res = await fetch('/api/admin/verify', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ password })
            });

            if (res.ok) {
                setIsAuthorized(true);
                sessionStorage.setItem('admin_authenticated', 'true');
                fetchProducts();
            } else {
                const errData = await res.json();
                setLoginError(errData.error || 'Contraseña incorrecta');
            }
        } catch (err) {
            setLoginError('Error de red al intentar ingresar.');
        }
    };

    const handleLogout = () => {
        sessionStorage.removeItem('admin_authenticated');
        setIsAuthorized(false);
        setPassword('');
    };

    // Auto-update values depending on selections
    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        const val = type === 'checkbox' ? checked : value;
        
        setFormData(prev => {
            const next = { ...prev, [name]: val };
            
            // Sync careLevel and careLevelCode
            if (name === 'careLevel') {
                if (value === 'Bajo') next.careLevelCode = 'poco';
                else if (value === 'Medio') next.careLevelCode = 'moderado';
                else if (value === 'Alto') next.careLevelCode = 'mucho';
            }
            // Sync light and lightCode
            if (name === 'light') {
                if (value === 'Mucha / Sol directo') next.lightCode = 'mucha';
                else if (value === 'Indirecta') next.lightCode = 'indirecta';
                else if (value === 'Poca / Sombra') next.lightCode = 'poca';
                else if (value === 'N/A') next.lightCode = 'N/A';
            }
            
            return next;
        });
    };

    // Image upload handler
    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setUploadingImage(true);
        setFormError('');

        const uploadData = new FormData();
        uploadData.append('file', file);

        try {
            const res = await fetch('/api/upload', {
                method: 'POST',
                body: uploadData
            });

            if (res.ok) {
                const data = await res.json();
                setFormData(prev => ({ ...prev, image: data.imageUrl }));
                setImagePreview(data.imageUrl);
            } else {
                setFormError("Error al subir la imagen.");
            }
        } catch (err) {
            setFormError("Error de conexión al subir la imagen.");
        } finally {
            setUploadingImage(false);
        }
    };

    const resetForm = () => {
        setFormData({
            name: '',
            spanishName: '',
            category: 'interior',
            price: '',
            description: '',
            careLevel: 'Bajo',
            careLevelCode: 'poco',
            light: 'Indirecta',
            lightCode: 'indirecta',
            petSafe: true,
            image: ''
        });
        setImagePreview('');
        setFormError('');
        setFormSuccess('');
    };

    const handleCreateView = () => {
        resetForm();
        setActiveProductId(null);
        setView('create');
    };

    const handleEditView = (product) => {
        setFormData({
            name: product.name,
            spanishName: product.spanishName || '',
            category: product.category,
            price: product.price.toString(),
            description: product.description || '',
            careLevel: product.careLevel || 'Bajo',
            careLevelCode: product.careLevelCode || 'poco',
            light: product.light || 'Indirecta',
            lightCode: product.lightCode || 'indirecta',
            petSafe: product.petSafe,
            image: product.image || ''
        });
        setImagePreview(product.image || '');
        setActiveProductId(product.id);
        setView('edit');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFormError('');
        setFormSuccess('');

        if (!formData.name || !formData.price || !formData.image) {
            setFormError("Los campos Nombre Científico, Precio e Imagen son obligatorios.");
            return;
        }

        const isPlant = formData.category === 'interior' || formData.category === 'exterior';
        const submissionData = { ...formData };
        if (!isPlant) {
            submissionData.light = 'N/A';
            submissionData.lightCode = 'N/A';
            submissionData.careLevel = 'Ninguno';
            submissionData.careLevelCode = 'ninguno';
            submissionData.petSafe = false;
        }

        setSaving(true);
        const url = view === 'edit' ? `/api/products/${activeProductId}` : '/api/products';
        const method = view === 'edit' ? 'PUT' : 'POST';

        try {
            const res = await fetch(url, {
                method: method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(submissionData)
            });


            if (res.ok) {
                setFormSuccess(view === 'edit' ? "Producto actualizado correctamente." : "Producto creado correctamente.");
                fetchProducts();
                setTimeout(() => {
                    setView('list');
                    resetForm();
                }, 1500);
            } else {
                const errData = await res.json();
                setFormError(errData.error || "Ocurrió un error al guardar el producto.");
            }
        } catch (err) {
            setFormError("Error de conexión con el servidor.");
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (id) => {
        if (!confirm("¿Estás seguro de que deseas eliminar este producto? Esta acción no se puede deshacer.")) {
            return;
        }

        try {
            const res = await fetch(`/api/products/${id}`, {
                method: 'DELETE'
            });

            if (res.ok) {
                setProducts(prev => prev.filter(p => p.id !== id));
            } else {
                alert("Error al eliminar el producto.");
            }
        } catch (error) {
            console.error("Error al borrar:", error);
            alert("Error de conexión al intentar borrar.");
        }
    };

    // Render Login
    if (!isAuthorized) {
        return (
            <div className="min-h-screen bg-cream flex items-center justify-center px-6 py-12">
                <div className="max-w-[420px] w-full bg-white rounded-md border border-primary/10 shadow-md p-8 sm:p-10 text-center">
                    <div className="flex justify-center text-primary text-4xl mb-4">
                        <i className="fa-solid fa-leaf animate-bounce"></i>
                    </div>
                    <h1 className="font-heading text-2xl font-bold text-primary-dark mb-2">Vivero Valentín</h1>
                    <p className="text-xs text-charcoal-light mb-8">Panel de Administración de Catálogo</p>
                    
                    <form onSubmit={handleLogin} className="space-y-5">
                        {loginError && (
                            <div className="p-3 rounded-md bg-alert-redlight border border-alert-red/20 text-alert-red text-xs text-left flex items-center gap-2">
                                <i className="fa-solid fa-circle-exclamation shrink-0"></i>
                                <span>{loginError}</span>
                            </div>
                        )}
                        <div className="text-left">
                            <label className="block text-xs font-bold text-primary-dark mb-1.5">Contraseña del Sistema</label>
                            <input 
                                type="password" 
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Ingresa la clave de acceso"
                                className="w-full px-4 py-3 bg-cream/30 border border-primary/20 rounded-md text-xs text-charcoal focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                                required
                            />
                        </div>
                        <button 
                            type="submit"
                            className="w-full bg-primary text-white font-semibold py-3 px-6 rounded-full hover:bg-primary-dark shadow-sm hover:shadow transition-all duration-200 text-xs"
                        >
                            Ingresar al Panel
                        </button>
                    </form>
                    
                    <div className="mt-8 pt-6 border-t border-primary/5">
                        <a href="/" className="text-xs text-charcoal-light hover:text-primary transition-all">
                            <i className="fa-solid fa-arrow-left text-[10px] mr-1"></i> Volver a la Tienda
                        </a>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-cream pb-24 text-charcoal">
            {/* Header */}
            <header className="sticky top-0 bg-white/95 backdrop-blur-md shadow-sm border-b border-primary/10 z-50">
                <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <span className="text-primary text-2xl"><i className="fa-solid fa-seedling"></i></span>
                        <div className="flex flex-col">
                            <span className="font-heading text-base font-bold text-primary-dark">Vivero Valentín</span>
                            <span className="text-[9px] uppercase tracking-wider text-charcoal-light font-semibold">Panel de Control</span>
                        </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                        <a href="/" target="_blank" className="hidden sm:inline-flex text-xs font-bold text-primary hover:text-primary-dark transition-all items-center gap-1">
                            <i className="fa-solid fa-arrow-up-right-from-square"></i> Ver Tienda
                        </a>
                        <button 
                            onClick={handleLogout}
                            className="bg-cream border border-primary/10 text-charcoal-light hover:text-charcoal hover:bg-sage-ultra px-4 py-2 rounded-full text-xs font-semibold transition-all"
                        >
                            Salir
                        </button>
                    </div>
                </div>
            </header>

            <main className="max-w-[1200px] mx-auto px-6 mt-10">
                {/* Intro Title */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                    <div>
                        <h1 className="font-heading text-2xl sm:text-3xl font-bold text-primary-dark">Catálogo de Productos</h1>
                        <p className="text-xs text-charcoal-light mt-1">Agrega, actualiza o elimina plantas y accesorios de la tienda.</p>
                    </div>
                    {view === 'list' && (
                        <button 
                            onClick={handleCreateView}
                            className="bg-primary hover:bg-primary-dark text-white font-semibold px-5 py-2.5 rounded-full text-xs shadow-sm hover:shadow transition-all duration-200 flex items-center gap-1.5"
                        >
                            <i className="fa-solid fa-plus"></i> Nuevo Producto
                        </button>
                    )}
                </div>

                {/* VIEW 1: PRODUCTS LIST TABLE */}
                {view === 'list' && (
                    <div className="bg-white rounded-md shadow-sm border border-primary/5 overflow-hidden">
                        {loadingProducts ? (
                            <div className="flex justify-center items-center py-20">
                                <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-primary"></div>
                            </div>
                        ) : products.length === 0 ? (
                            <div className="text-center py-16">
                                <i className="fa-solid fa-leaf text-4xl text-primary/20 mb-3 block"></i>
                                <p className="text-sm font-semibold text-charcoal-light">No hay productos registrados en el catálogo.</p>
                                <button 
                                    onClick={handleCreateView} 
                                    className="mt-4 bg-primary text-white text-xs font-semibold px-5 py-2.5 rounded-full hover:bg-primary-dark"
                                >
                                    Agregar Primer Producto
                                </button>
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse text-xs">
                                    <thead>
                                        <tr className="bg-sage-ultra/50 border-b border-primary/5 text-primary-dark font-bold">
                                            <th className="p-4 w-20">Imagen</th>
                                            <th className="p-4">Nombre Comercial / Científico</th>
                                            <th className="p-4 w-32">Categoría</th>
                                            <th className="p-4 w-24">Precio</th>
                                            <th className="p-4 w-32">Luz / Cuidado</th>
                                            <th className="p-4 w-24">Mascotas</th>
                                            <th className="p-4 text-center w-28">Acciones</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-primary/5">
                                        {products.map(product => {
                                            const categoryLabel = 
                                                product.category === 'interior' ? 'Interior' : 
                                                product.category === 'exterior' ? 'Exterior' : 
                                                product.category === 'insumos' ? 'Insumos' : 'Accesorio';

                                            
                                            return (
                                                <tr key={product.id} className="hover:bg-cream/10 transition-colors">
                                                    <td className="p-4">
                                                        <img 
                                                            src={product.image} 
                                                            alt={product.name} 
                                                            className="w-11 h-11 object-cover rounded-md bg-sage-ultra shadow-sm"
                                                            onError={(e) => { e.target.src = '/plants/plant-default.png' }}
                                                        />
                                                    </td>
                                                    <td className="p-4">
                                                        <div className="font-bold text-primary-dark">{product.spanishName || product.name}</div>
                                                        <div className="text-[10px] text-charcoal-light italic font-mono mt-0.5">{product.name}</div>
                                                    </td>
                                                    <td className="p-4">
                                                        <span className="px-2.5 py-1 rounded bg-cream border border-primary/5 font-semibold text-[10px]">
                                                            {categoryLabel}
                                                        </span>
                                                    </td>
                                                    <td className="p-4 font-bold text-charcoal">
                                                        ${product.price.toFixed(2)}
                                                    </td>
                                                    <td className="p-4 space-y-0.5 text-charcoal-light">
                                                        <div className="flex items-center gap-1">
                                                            <i className="fa-solid fa-sun text-[10px] text-sage"></i>
                                                            <span>{product.light}</span>
                                                        </div>
                                                        <div className="flex items-center gap-1">
                                                            <i className="fa-solid fa-hand-holding-heart text-[10px] text-sage"></i>
                                                            <span>Cuidados: {product.careLevel}</span>
                                                        </div>
                                                    </td>
                                                    <td className="p-4">
                                                        {product.category !== 'accesorios' ? (
                                                            product.petSafe ? (
                                                                <span className="text-[10px] font-bold text-primary inline-flex items-center gap-1">
                                                                    <i className="fa-solid fa-circle-check"></i> Apta
                                                                </span>
                                                            ) : (
                                                                <span className="text-[10px] font-bold text-terracotta inline-flex items-center gap-1">
                                                                    <i className="fa-solid fa-triangle-exclamation"></i> Tóxica
                                                                </span>
                                                            )
                                                        ) : (
                                                            <span className="text-charcoal-light/40">-</span>
                                                        )}
                                                    </td>
                                                    <td className="p-4">
                                                        <div className="flex justify-center gap-2">
                                                            <button 
                                                                onClick={() => handleEditView(product)}
                                                                className="w-8 h-8 rounded-full bg-cream text-primary hover:bg-primary hover:text-white transition-all flex items-center justify-center"
                                                                title="Editar"
                                                            >
                                                                <i className="fa-solid fa-pen"></i>
                                                            </button>
                                                            <button 
                                                                onClick={() => handleDelete(product.id)}
                                                                className="w-8 h-8 rounded-full bg-cream text-alert-red hover:bg-alert-red hover:text-white transition-all flex items-center justify-center"
                                                                title="Eliminar"
                                                            >
                                                                <i className="fa-solid fa-trash-can"></i>
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                )}

                {/* VIEW 2: FORM (CREATE OR EDIT) */}
                {(view === 'create' || view === 'edit') && (
                    <div className="bg-white rounded-md shadow-sm border border-primary/5 p-6 sm:p-10 max-w-[800px] mx-auto">
                        <div className="flex justify-between items-center border-b border-primary/5 pb-4 mb-8">
                            <h2 className="text-lg font-bold text-primary-dark font-heading flex items-center gap-2">
                                <i className="fa-solid fa-seedling text-primary"></i>
                                {view === 'create' ? 'Agregar Nuevo Producto' : `Editar: ${formData.name}`}
                            </h2>
                            <button 
                                onClick={() => setView('list')}
                                className="text-xs text-charcoal-light hover:text-charcoal flex items-center gap-1"
                            >
                                <i className="fa-solid fa-xmark"></i> Cancelar
                            </button>
                        </div>

                        {formError && (
                            <div className="p-4 rounded-md bg-alert-redlight border border-alert-red/20 text-alert-red text-xs mb-6 flex items-center gap-2 animate-fadeIn">
                                <i className="fa-solid fa-circle-exclamation shrink-0"></i>
                                <span>{formError}</span>
                            </div>
                        )}

                        {formSuccess && (
                            <div className="p-4 rounded-md bg-sage-light/20 border border-primary/20 text-primary-dark text-xs mb-6 flex items-center gap-2 animate-fadeIn font-semibold">
                                <i className="fa-solid fa-circle-check shrink-0 text-primary"></i>
                                <span>{formSuccess}</span>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Nombres */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-xs font-bold text-primary-dark mb-1.5">Nombre Científico (Botánico) <span className="text-alert-red">*</span></label>
                                    <input 
                                        type="text" 
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        placeholder="Ej. Spathiphyllum"
                                        className="w-full px-3 py-2.5 bg-cream/10 border border-primary/20 rounded text-xs focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-primary-dark mb-1.5">Nombre Común / en Español</label>
                                    <input 
                                        type="text" 
                                        name="spanishName"
                                        value={formData.spanishName}
                                        onChange={handleInputChange}
                                        placeholder="Ej. Cuna de Moisés"
                                        className="w-full px-3 py-2.5 bg-cream/10 border border-primary/20 rounded text-xs focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                                    />
                                </div>
                            </div>

                            {/* Categoría y Precio */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-xs font-bold text-primary-dark mb-1.5">Categoría <span className="text-alert-red">*</span></label>
                                    <select 
                                        name="category"
                                        value={formData.category}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2.5 bg-white border border-primary/20 rounded text-xs focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary cursor-pointer"
                                        required
                                    >
                                        <option value="interior">Interior (Plantas)</option>
                                        <option value="exterior">Exterior (Plantas)</option>
                                        <option value="accesorios">Accesorios (Macetas y Herramientas)</option>
                                        <option value="insumos">Tierra, Semillas y Fertilizantes</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-primary-dark mb-1.5">Precio ($ COP / USD) <span className="text-alert-red">*</span></label>
                                    <input 
                                        type="number" 
                                        name="price"
                                        value={formData.price}
                                        onChange={handleInputChange}
                                        placeholder="Ej. 25000.00"
                                        step="0.01"
                                        min="0"
                                        className="w-full px-3 py-2.5 bg-cream/10 border border-primary/20 rounded text-xs focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary font-mono"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Fila de Planta específica (Sólo si es Planta) */}
                            {(formData.category === 'interior' || formData.category === 'exterior') && (
                                <>
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 border-t border-primary/5 pt-5">
                                        <div>
                                            <label className="block text-xs font-bold text-primary-dark mb-1.5">Luz requerida</label>
                                            <select 
                                                name="light"
                                                value={formData.light}
                                                onChange={handleInputChange}
                                                className="w-full px-3 py-2.5 bg-white border border-primary/20 rounded text-xs focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary cursor-pointer"
                                            >
                                                <option value="Mucha / Sol directo">Mucha / Sol directo</option>
                                                <option value="Indirecta">Luz Indirecta</option>
                                                <option value="Poca / Sombra">Poca / Sombra</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold text-primary-dark mb-1.5">Nivel de cuidado</label>
                                            <select 
                                                name="careLevel"
                                                value={formData.careLevel}
                                                onChange={handleInputChange}
                                                className="w-full px-3 py-2.5 bg-white border border-primary/20 rounded text-xs focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary cursor-pointer"
                                            >
                                                <option value="Bajo">Bajo</option>
                                                <option value="Medio">Medio</option>
                                                <option value="Alto">Alto</option>
                                            </select>
                                        </div>
                                        <div className="flex items-center sm:pt-6">
                                            <label className="flex items-center gap-2 cursor-pointer py-2">
                                                <input 
                                                    type="checkbox" 
                                                    name="petSafe"
                                                    checked={formData.petSafe}
                                                    onChange={handleInputChange}
                                                    className="w-4 h-4 rounded text-primary focus:ring-primary border-primary/20"
                                                />
                                                <span className="text-xs font-semibold text-primary-dark select-none">
                                                    Apta para Mascotas (No tóxica)
                                                </span>
                                            </label>
                                        </div>
                                    </div>
                                </>
                            )}

                            {/* Subida de Imagen */}
                            <div className="border-t border-primary/5 pt-5 space-y-4">
                                <label className="block text-xs font-bold text-primary-dark">Foto del Producto <span className="text-alert-red">*</span></label>
                                
                                <div className="flex flex-col sm:flex-row gap-5 items-start">
                                    {/* Preview */}
                                    <div className="w-28 h-28 rounded-md bg-sage-ultra border border-primary/10 overflow-hidden shrink-0 flex items-center justify-center relative">
                                        {imagePreview ? (
                                            <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                                        ) : (
                                            <div className="text-center text-charcoal-light/30 text-xs p-2">
                                                <i className="fa-solid fa-image text-3xl mb-1.5 block"></i> Sin imagen
                                            </div>
                                        )}
                                        {uploadingImage && (
                                            <div className="absolute inset-0 bg-white/70 flex items-center justify-center">
                                                <i className="fa-solid fa-spinner animate-spin text-primary text-lg"></i>
                                            </div>
                                        )}
                                    </div>

                                    {/* Input Controls */}
                                    <div className="flex-grow space-y-3.5">
                                        <div className="text-xs text-charcoal-light leading-relaxed">
                                            Sube una foto clara de la planta o del accesorio. Se guardará de manera automática y local en el servidor web.
                                        </div>
                                        
                                        <div className="flex flex-col sm:flex-row gap-3">
                                            <label className="bg-cream hover:bg-sage-ultra text-primary border border-primary/20 px-4 py-2.5 rounded text-xs font-semibold cursor-pointer transition-all inline-flex items-center gap-1.5 self-start">
                                                <i className="fa-solid fa-upload"></i> Subir Archivo
                                                <input 
                                                    type="file" 
                                                    accept="image/*" 
                                                    onChange={handleImageUpload} 
                                                    className="hidden" 
                                                />
                                            </label>

                                            <div className="flex-grow">
                                                <input 
                                                    type="text" 
                                                    name="image"
                                                    value={formData.image}
                                                    onChange={handleInputChange}
                                                    placeholder="O ingresa la URL de la imagen directamente"
                                                    className="w-full px-3 py-2.5 bg-cream/10 border border-primary/20 rounded text-xs focus:outline-none focus:border-primary"
                                                    required
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Descripción */}
                            <div className="border-t border-primary/5 pt-5">
                                <label className="block text-xs font-bold text-primary-dark mb-1.5">Descripción del Producto</label>
                                <textarea 
                                    name="description"
                                    value={formData.description}
                                    onChange={handleInputChange}
                                    rows="4"
                                    placeholder="Agrega una linda descripción que motive la compra y dé recomendaciones breves."
                                    className="w-full px-3 py-2.5 bg-cream/10 border border-primary/20 rounded text-xs focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary resize-y"
                                ></textarea>
                            </div>

                            {/* Acciones de envío */}
                            <div className="border-t border-primary/10 pt-6 flex justify-end gap-3.5">
                                <button 
                                    type="button" 
                                    onClick={() => setView('list')}
                                    className="px-5 py-2.5 rounded-full text-xs font-semibold text-charcoal-light hover:text-charcoal hover:bg-cream border border-transparent transition-all"
                                    disabled={saving}
                                >
                                    Cancelar
                                </button>
                                <button 
                                    type="submit"
                                    className="bg-primary hover:bg-primary-dark text-white font-semibold px-6 py-2.5 rounded-full text-xs shadow-sm hover:shadow hover:-translate-y-0.5 transition-all duration-200 flex items-center gap-1.5 disabled:opacity-75 disabled:cursor-not-allowed"
                                    disabled={saving || uploadingImage}
                                >
                                    {saving ? (
                                        <>
                                            <i className="fa-solid fa-spinner animate-spin"></i> Guardando...
                                        </>
                                    ) : (
                                        <>
                                            <i className="fa-solid fa-floppy-disk"></i> Guardar Producto
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                )}
            </main>
        </div>
    );
}
