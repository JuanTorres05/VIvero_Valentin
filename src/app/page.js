"use client";

import React, { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Catalog from '@/components/Catalog';
import Classifier from '@/components/Classifier';
import CareManual from '@/components/CareManual';
import Testimonials from '@/components/Testimonials';
import Footer from '@/components/Footer';
import CartModal from '@/components/CartModal';
import ProductModal from '@/components/ProductModal';

export default function Home() {
    // Setup Scroll Animation using IntersectionObserver on mount
    useEffect(() => {
        const animElements = document.querySelectorAll(".fade-in-on-scroll");
        
        const observerOptions = {
            threshold: 0.1,
            rootMargin: "0px 0px -50px 0px"
        };

        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("appear");
                    obs.unobserve(entry.target);
                }
            });
        }, observerOptions);

        animElements.forEach(el => observer.observe(el));

        return () => {
            observer.disconnect();
        };
    }, []);

    return (
        <>
            {/* Header/Navigation */}
            <Navbar />
            
            {/* Main Content Sections */}
            <main>
                <Hero />
                <Catalog />
                <Classifier />
                <CareManual />
                <Testimonials />
            </main>
            
            {/* Footer & Contacts */}
            <Footer />

            {/* Global Overlays & Modals */}
            <CartModal />
            <ProductModal />
        </>
    );
}
