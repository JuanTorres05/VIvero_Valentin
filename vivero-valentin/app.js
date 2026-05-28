// Product Dataset
const products = [
    {
        id: 1,
        name: "Monstera Deliciosa",
        spanishName: "Costilla de Adán",
        category: "interior",
        price: 45.00,
        careLevel: "Medio",
        careLevelCode: "moderado",
        light: "Indirecta",
        lightCode: "indirecta",
        petSafe: false,
        image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?q=80&w=600&auto=format&fit=crop",
        description: "La reina indiscutible de las plantas de interior. Sus hojas monumentales y recortadas añaden un toque de elegancia tropical único a cualquier espacio. Crece vigorosamente con buena luz indirecta y soporte para trepar."
    },
    {
        id: 2,
        name: "Calathea Orbifolia",
        spanishName: "Calatea de Hoja Redonda",
        category: "interior",
        price: 38.00,
        careLevel: "Alto",
        careLevelCode: "mucho",
        light: "Indirecta",
        lightCode: "indirecta",
        petSafe: true,
        image: "https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?q=80&w=600&auto=format&fit=crop",
        description: "Con hojas redondas y patrones rayados plateados que parecen pintados a mano, la Calathea es una joya decorativa. Purifica el aire y es completamente inofensiva para tus mascotas curiosas."
    },
    {
        id: 3,
        name: "Sansevieria Laurentii",
        spanishName: "Lengua de Suegra / Planta Serpiente",
        category: "interior",
        price: 29.00,
        careLevel: "Bajo",
        careLevelCode: "poco",
        light: "Poca / Todo tipo",
        lightCode: "poca",
        petSafe: false,
        image: "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?q=80&w=600&auto=format&fit=crop",
        description: "La planta indestructible ideal para principiantes o espacios de oficina. Sus hojas verticales y rígidas purifican el aire liberando oxígeno incluso de noche. Tolera la sequedad y la falta de luz extrema."
    },
    {
        id: 4,
        name: "Helecho Boston",
        spanishName: "Helecho de Espada",
        category: "interior",
        price: 24.00,
        careLevel: "Medio",
        careLevelCode: "moderado",
        light: "Indirecta",
        lightCode: "indirecta",
        petSafe: true,
        image: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?q=80&w=600&auto=format&fit=crop",
        description: "Su follaje frondoso, plumoso y colgante aporta una frescura silvestre espectacular. Ideal para baños o cocinas con iluminación filtrada debido a su alta preferencia por la humedad ambiental."
    },
    {
        id: 5,
        name: "Lavanda Angustifolia",
        spanishName: "Lavanda Medicinal",
        category: "exterior",
        price: 18.00,
        careLevel: "Bajo",
        careLevelCode: "poco",
        light: "Mucha",
        lightCode: "mucha",
        petSafe: true,
        image: "https://images.unsplash.com/photo-1528826064082-8a9947937746?q=80&w=600&auto=format&fit=crop",
        description: "Famosa por sus espigas de flores púrpuras y su aroma calmante que reduce la ansiedad y el estrés. Excelente para balcones soleados o jardines al aire libre. Altamente resistente a la sequía."
    },
    {
        id: 6,
        name: "Ficus Lyrata",
        spanishName: "Ficus Pandurata",
        category: "interior",
        price: 55.00,
        careLevel: "Medio",
        careLevelCode: "moderado",
        light: "Mucha",
        lightCode: "mucha",
        petSafe: false,
        image: "https://images.unsplash.com/photo-1597055181300-e3633a207518?q=80&w=600&auto=format&fit=crop",
        description: "Con sus grandes hojas brillantes en forma de violín, es la favorita absoluta de la decoración contemporánea. Ofrece una altura escultural imponente que da vida e importancia a cualquier rincón soleado."
    },
    {
        id: 7,
        name: "Olivo Joven",
        spanishName: "Olivo en Maceta",
        category: "exterior",
        price: 75.00,
        careLevel: "Bajo",
        careLevelCode: "poco",
        light: "Mucha",
        lightCode: "mucha",
        petSafe: true,
        image: "https://images.unsplash.com/photo-1471193945509-9ad0617afabf?q=80&w=600&auto=format&fit=crop",
        description: "Símbolo de paz, longevidad y sabiduría. Este pequeño olivo en maceta aporta un aire rústico y mediterráneo sumamente elegante a terrazas, patios y balcones con exposición solar directa."
    },
    {
        id: 8,
        name: "Macetas de Arcilla",
        spanishName: "Set de Macetas Terracota",
        category: "accesorios",
        price: 22.00,
        careLevel: "Ninguno",
        careLevelCode: "poco",
        light: "N/A",
        lightCode: "all",
        petSafe: true,
        image: "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?q=80&w=600&auto=format&fit=crop",
        description: "Set de tres macetas minimalistas de arcilla natural porosa. Ayuda a transpirar a las raíces de tus plantas, eliminando el exceso de humedad de forma natural y aportando un color tierra orgánico."
    },
    {
        id: 9,
        name: "Regadera de Cobre",
        spanishName: "Regadera de Diseño Satín",
        category: "accesorios",
        price: 34.00,
        careLevel: "Ninguno",
        careLevelCode: "poco",
        light: "N/A",
        lightCode: "all",
        petSafe: true,
        image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=600&auto=format&fit=crop",
        description: "Regadera metálica con acabado en cobre cepillado y cuello extralargo de precisión. Te permite regar con suavidad y directamente el sustrato, evitando salpicaduras y daños a las hojas."
    },
    {
        id: 10,
        name: "Sustrato Orgánico",
        spanishName: "Mezcla Premium 5L",
        category: "accesorios",
        price: 14.00,
        careLevel: "Ninguno",
        careLevelCode: "poco",
        light: "N/A",
        lightCode: "all",
        petSafe: true,
        image: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?q=80&w=600&auto=format&fit=crop",
        description: "Mezcla formulada por expertos a base de fibra de coco, perlita volcánica y humus de lombriz. Garantiza una óptima retención de humedad combinada con una excelente aireación y nutrientes orgánicos."
    }
];

// App State
let cart = [];
let currentStep = 1;
let activeTestimonialIndex = 0;

// Elements DOM
const catalogGrid = document.getElementById("catalog-grid");
const filterBtns = document.querySelectorAll(".filter-btn");
const cartBtn = document.getElementById("cart-btn");
const cartCount = document.getElementById("cart-count");
const cartModal = document.getElementById("cart-modal");
const cartModalClose = document.getElementById("cart-modal-close-btn");
const cartItemsContainer = document.getElementById("cart-items-container");
const cartEmptyMsg = document.getElementById("cart-empty-msg");
const cartSummary = document.getElementById("cart-summary");
const cartSubtotal = document.getElementById("cart-subtotal");
const cartTotal = document.getElementById("cart-total");
const checkoutBtn = document.getElementById("btn-checkout");
const cartBackToShop = document.getElementById("cart-back-to-shop");
const overlay = document.getElementById("overlay");
const mobileToggle = document.getElementById("mobile-toggle-btn");
const mobileDrawer = document.getElementById("mobile-drawer");
const drawerClose = document.getElementById("drawer-close-btn");
const drawerLinks = document.querySelectorAll(".drawer-link");

// Classifier elements
const classifierWizard = document.getElementById("classifier-wizard");
const wizardSteps = document.querySelectorAll(".wizard-step");
const btnPrev = document.getElementById("btn-prev");
const btnNext = document.getElementById("btn-next");
const progressBar = document.getElementById("classifier-progress-bar");
const classifierResults = document.getElementById("classifier-results");
const resultsGrid = document.getElementById("results-grid");
const resultsIntro = document.getElementById("results-intro");
const btnRestartClassifier = document.getElementById("btn-restart-classifier");

// Testimonials elements
const testimonialsTrack = document.getElementById("testimonials-track");
const testimonialCards = document.querySelectorAll(".testimonial-card");
const sliderPrev = document.getElementById("slider-prev");
const sliderNext = document.getElementById("slider-next");
const sliderDotsContainer = document.getElementById("slider-dots");

// Product detail modal
const productModal = document.getElementById("product-modal");
const productModalClose = document.getElementById("product-modal-close-btn");
const productModalBody = document.getElementById("product-modal-body");

// Newsletter Form
const newsletterForm = document.getElementById("newsletter-form");
const newsletterEmail = document.getElementById("newsletter-email");
const newsletterStatus = document.getElementById("newsletter-status");

// Initialization
document.addEventListener("DOMContentLoaded", () => {
    renderCatalog("all");
    setupNavbarScroll();
    setupMobileNav();
    setupCartEvents();
    setupClassifierEvents();
    setupTestimonials();
    setupProductModalEvents();
    setupNewsletter();
    setupScrollAnimations();
    setupLogoLink();
});

// Logo Link Reset
function setupLogoLink() {
    document.getElementById("logo-link").addEventListener("click", (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
        // Set all nav links as inactive except first
        document.querySelectorAll(".nav-link").forEach(l => l.classList.remove("active"));
        document.querySelector('.nav-link[href="#inicio"]').classList.add("active");
    });
}

// Setup Scroll Animation using IntersectionObserver
function setupScrollAnimations() {
    const animElements = document.querySelectorAll(".fade-in-on-scroll");
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("appear");
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animElements.forEach(el => observer.observe(el));
}

// Navbar Scroll Effect and Link active tracking
function setupNavbarScroll() {
    const navbar = document.querySelector(".navbar");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }

        // Active link tracking based on scroll
        const sections = document.querySelectorAll("section[id]");
        let currentSectionId = "inicio";
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute("id");
            }
        });

        document.querySelectorAll(".nav-link").forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${currentSectionId}`) {
                link.classList.add("active");
            }
        });
    });
}

// Mobile navigation drawer events
function setupMobileNav() {
    const openMenu = () => {
        mobileDrawer.classList.add("open");
        overlay.classList.add("active");
        document.body.style.overflow = "hidden";
    };

    const closeMenu = () => {
        mobileDrawer.classList.remove("open");
        overlay.classList.remove("active");
        document.body.style.overflow = "";
    };

    mobileToggle.addEventListener("click", openMenu);
    drawerClose.addEventListener("click", closeMenu);
    overlay.addEventListener("click", () => {
        closeMenu();
        closeCart();
    });

    drawerLinks.forEach(link => {
        link.addEventListener("click", () => {
            closeMenu();
        });
    });
}

// Render catalog items
function renderCatalog(filter = "all") {
    catalogGrid.innerHTML = "";
    
    const filteredProducts = filter === "all" 
        ? products 
        : products.filter(p => p.category === filter);

    filteredProducts.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card fade-in-on-scroll appear";
        
        // Build badges
        let petBadge = "";
        if (product.category === "interior" || product.category === "exterior") {
            petBadge = product.petSafe 
                ? `<span class="badge-tag pet-safe"><i class="fa-solid fa-shield-dog"></i> Apta Mascotas</span>`
                : `<span class="badge-tag pet-danger"><i class="fa-solid fa-triangle-exclamation"></i> Tóxica</span>`;
        }

        const categoryLabel = product.category === "interior" ? "Interior" : product.category === "exterior" ? "Exterior" : "Accesorio";

        card.innerHTML = `
            <div class="product-image-container">
                <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
                <div class="product-badges">
                    <span class="badge-tag">${categoryLabel}</span>
                    ${petBadge}
                </div>
            </div>
            <div class="product-details">
                <span class="product-category">${product.spanishName}</span>
                <h3 class="product-name" style="cursor: pointer;">${product.name}</h3>
                <div class="product-info-row">
                    ${product.light !== "N/A" ? `<div class="product-info-item"><i class="fa-solid fa-sun"></i> <span>${product.light}</span></div>` : ''}
                    ${product.careLevel !== "Ninguno" ? `<div class="product-info-item"><i class="fa-solid fa-hand-holding-heart"></i> <span>Care: ${product.careLevel}</span></div>` : ''}
                </div>
                <div class="product-price-action">
                    <span class="product-price">$${product.price.toFixed(2)}</span>
                    <button class="btn-add-cart" data-id="${product.id}" aria-label="Añadir al carrito">
                        <i class="fa-solid fa-plus"></i>
                    </button>
                </div>
            </div>
        `;

        // Event listener for opening detail modal
        const titleEl = card.querySelector(".product-name");
        const imgEl = card.querySelector(".product-image");
        [titleEl, imgEl].forEach(el => el.addEventListener("click", () => openProductDetail(product.id)));

        // Event listener for add to cart
        const addBtn = card.querySelector(".btn-add-cart");
        addBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            addToCart(product.id);
        });

        catalogGrid.appendChild(card);
    });
}

// Global Category Setter (useful for footer clicks)
window.setCategory = function(category) {
    renderCatalog(category);
    // Update active button state
    filterBtns.forEach(btn => {
        btn.classList.remove("active");
        if (btn.getAttribute("data-filter") === category) {
            btn.classList.add("active");
        }
    });
};

// Filter button events
filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        renderCatalog(btn.getAttribute("data-filter"));
    });
});

// E-commerce Cart Operations
function setupCartEvents() {
    const openCart = () => {
        cartModal.classList.add("open");
        overlay.classList.add("active");
        document.body.style.overflow = "hidden";
    };

    cartBtn.addEventListener("click", openCart);
    cartModalClose.addEventListener("click", closeCart);
    cartBackToShop.addEventListener("click", closeCart);

    checkoutBtn.addEventListener("click", () => {
        alert("¡Muchas gracias por tu visita virtual! Esta es una simulación de checkout para Vivero Valentín. Tus plantas ideales están seguras con nosotros.");
        cart = [];
        updateCartUI();
        closeCart();
    });
}

function closeCart() {
    cartModal.classList.remove("open");
    if (!mobileDrawer.classList.contains("open")) {
        overlay.classList.remove("active");
        document.body.style.overflow = "";
    }
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existing = cart.find(item => item.id === productId);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    // Micro-animation for cart count badge
    cartCount.classList.add("bump");
    setTimeout(() => cartCount.classList.remove("bump"), 300);

    updateCartUI();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

function updateCartUI() {
    // Update Count
    const totalCount = cart.reduce((acc, item) => acc + item.quantity, 0);
    cartCount.textContent = totalCount;

    if (cart.length === 0) {
        cartEmptyMsg.classList.remove("hidden");
        cartSummary.classList.add("hidden");
        cartItemsContainer.innerHTML = '';
        cartItemsContainer.appendChild(cartEmptyMsg);
    } else {
        cartEmptyMsg.classList.add("hidden");
        cartSummary.classList.remove("hidden");
        
        cartItemsContainer.innerHTML = '';
        
        let subtotal = 0;
        
        cart.forEach(item => {
            const itemEl = document.createElement("div");
            itemEl.className = "cart-item";
            
            const itemTotal = item.price * item.quantity;
            subtotal += itemTotal;

            itemEl.innerHTML = `
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-info">
                    <span class="cart-item-name">${item.name}</span>
                    <div class="cart-item-qty-price">
                        <span class="cart-item-price">${item.quantity} x $${item.price.toFixed(2)}</span>
                        <button class="cart-item-remove" onclick="removeGlobalCartItem(${item.id})">Eliminar</button>
                    </div>
                </div>
            `;
            cartItemsContainer.appendChild(itemEl);
        });

        cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
        cartTotal.textContent = `$${subtotal.toFixed(2)}`;
    }
}

// Global scope removal for easy inline onclick
window.removeGlobalCartItem = function(id) {
    removeFromCart(id);
};

// Product detail modal logic
function setupProductModalEvents() {
    const closeModal = () => {
        productModal.classList.remove("open");
        document.body.style.overflow = "";
    };
    productModalClose.addEventListener("click", closeModal);
    productModal.addEventListener("click", (e) => {
        if (e.target === productModal) closeModal();
    });
}

function openProductDetail(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    let petBadge = "";
    if (product.category !== "accesorios") {
        petBadge = product.petSafe
            ? `<div class="spec-item text-success"><i class="fa-solid fa-shield-dog"></i> <span>Apta para convivir con mascotas (No tóxica).</span></div>`
            : `<div class="spec-item text-danger"><i class="fa-solid fa-triangle-exclamation"></i> <span>Tóxica para perros/gatos. Mantener alejada.</span></div>`;
    }

    productModalBody.innerHTML = `
        <div class="modal-img-container">
            <img src="${product.image}" alt="${product.name}" class="modal-img">
        </div>
        <div class="modal-info">
            <span class="modal-category">${product.spanishName}</span>
            <h2 class="modal-title">${product.name}</h2>
            <span class="modal-price">$${product.price.toFixed(2)}</span>
            <p class="modal-desc">${product.description}</p>
            
            <div class="modal-specs">
                ${product.light !== "N/A" ? `<div class="spec-item"><i class="fa-solid fa-sun"></i> <span>Requerimiento de luz: <strong>${product.light}</strong></span></div>` : ''}
                ${product.careLevel !== "Ninguno" ? `<div class="spec-item"><i class="fa-solid fa-hand-holding-heart"></i> <span>Nivel de cuidados: <strong>${product.careLevel}</strong></span></div>` : ''}
                ${petBadge}
            </div>

            <div class="modal-action-row">
                <button class="btn btn-primary" id="modal-add-to-cart-btn"><i class="fa-solid fa-bag-shopping"></i> Añadir al Carrito</button>
            </div>
        </div>
    `;

    document.getElementById("modal-add-to-cart-btn").addEventListener("click", () => {
        addToCart(product.id);
        productModal.classList.remove("open");
        document.body.style.overflow = "";
    });

    productModal.classList.add("open");
    document.body.style.overflow = "hidden";
}

// Classifier Wizard logic
function setupClassifierEvents() {
    btnNext.addEventListener("click", () => {
        if (currentStep < 3) {
            goToStep(currentStep + 1);
        } else {
            calculateRecommendations();
        }
    });

    btnPrev.addEventListener("click", () => {
        if (currentStep > 1) {
            goToStep(currentStep - 1);
        }
    });

    btnRestartClassifier.addEventListener("click", () => {
        currentStep = 1;
        // reset radios
        document.querySelectorAll('input[name="light-level"]')[0].checked = true;
        document.querySelectorAll('input[name="care-time"]')[0].checked = true;
        document.querySelectorAll('input[name="pets-friendly"]')[0].checked = true;

        classifierResults.classList.add("hidden");
        classifierWizard.classList.remove("hidden");
        document.querySelector(".wizard-nav").style.display = "flex";
        document.querySelector(".classifier-progress").style.display = "block";
        goToStep(1);
    });
}

function goToStep(step) {
    wizardSteps.forEach(s => s.classList.remove("active"));
    document.querySelector(`.wizard-step[data-step="${step}"]`).classList.add("active");
    
    currentStep = step;
    
    // Update navigation buttons
    btnPrev.disabled = currentStep === 1;
    
    if (currentStep === 3) {
        btnNext.innerHTML = `<i class="fa-solid fa-wand-magic-sparkles"></i> Ver Recomendaciones`;
    } else {
        btnNext.textContent = "Siguiente";
    }

    // Update progress bar
    const progressPercent = (currentStep / 3) * 100;
    progressBar.style.width = `${progressPercent}%`;
}

function calculateRecommendations() {
    const lightSelected = document.querySelector('input[name="light-level"]:checked').value;
    const careSelected = document.querySelector('input[name="care-time"]:checked').value;
    const petsSelected = document.querySelector('input[name="pets-friendly"]:checked').value; // "si" or "no"

    // Filtering algorithm
    // 1. Filter out accessories
    let candidates = products.filter(p => p.category === "interior" || p.category === "exterior");

    // 2. Filter by light match
    // Mucha -> matches "mucha". Indirecta -> matches "indirecta", "mucha". Poca -> matches "poca", "indirecta"
    candidates = candidates.filter(p => {
        if (lightSelected === "mucha") return p.lightCode === "mucha";
        if (lightSelected === "indirecta") return p.lightCode === "indirecta" || p.lightCode === "mucha";
        if (lightSelected === "poca") return p.lightCode === "poca" || p.lightCode === "indirecta";
        return true;
    });

    // 3. Filter by care availability
    // Poco -> matches "poco". Moderado -> matches "poco", "moderado". Mucho -> matches all
    candidates = candidates.filter(p => {
        if (careSelected === "poco") return p.careLevelCode === "poco";
        if (careSelected === "moderado") return p.careLevelCode === "poco" || p.careLevelCode === "moderado";
        return true; // mucho matches all
    });

    // If no candidate matches perfectly, fallback to general highly resistant plants (Sansevieria or Lavanda)
    if (candidates.length === 0) {
        candidates = products.filter(p => p.id === 3 || p.id === 5); // Sansevieria and Lavanda
    }

    // Sort: if user has pets ("si"), put pet-safe plants first
    if (petsSelected === "si") {
        candidates.sort((a, b) => (b.petSafe ? 1 : 0) - (a.petSafe ? 1 : 0));
        resultsIntro.textContent = "Hemos seleccionado las variedades ideales para tus condiciones de luz y tiempo. Dado que tienes mascotas, priorizamos las plantas seguras e incluimos advertencias para que protejas a tus compañeros peludos:";
    } else {
        resultsIntro.textContent = "¡Perfecto! De acuerdo a tus respuestas, estas son las plantas ideales que encajarán maravillosamente en tu vida y en las condiciones de tu hogar:";
    }

    // Render results
    resultsGrid.innerHTML = "";
    candidates.forEach(plant => {
        const item = document.createElement("div");
        item.className = "product-card fade-in-on-scroll appear";

        const safetyBadge = plant.petSafe 
            ? `<div class="pet-safe-success"><i class="fa-solid fa-circle-check"></i> Seguro para mascotas</div>`
            : `<div class="toxicity-warning"><i class="fa-solid fa-triangle-exclamation"></i> Tóxica para mascotas</div>`;

        item.innerHTML = `
            <div class="product-image-container">
                <img src="${plant.image}" alt="${plant.name}" class="product-image" loading="lazy">
                <div class="product-badges">
                    <span class="badge-tag">${plant.category === "interior" ? "Interior" : "Exterior"}</span>
                </div>
            </div>
            <div class="product-details">
                <span class="product-category">${plant.spanishName}</span>
                <h3 class="product-name" style="cursor: pointer;">${plant.name}</h3>
                <div class="product-info-row">
                    <div class="product-info-item"><i class="fa-solid fa-sun"></i> <span>Luz: ${plant.light}</span></div>
                    <div class="product-info-item"><i class="fa-solid fa-hand-holding-heart"></i> <span>Care: ${plant.careLevel}</span></div>
                </div>
                ${petsSelected === "si" ? safetyBadge : ""}
                <div class="product-price-action">
                    <span class="product-price">$${plant.price.toFixed(2)}</span>
                    <button class="btn-add-cart" data-id="${plant.id}" aria-label="Añadir al carrito">
                        <i class="fa-solid fa-plus"></i>
                    </button>
                </div>
            </div>
        `;

        // Event handler for popup detail
        const titleEl = item.querySelector(".product-name");
        const imgEl = item.querySelector(".product-image");
        [titleEl, imgEl].forEach(el => el.addEventListener("click", () => openProductDetail(plant.id)));

        // Event handler for cart adding
        item.querySelector(".btn-add-cart").addEventListener("click", (e) => {
            e.stopPropagation();
            addToCart(plant.id);
        });

        resultsGrid.appendChild(item);
    });

    // Hide wizard and show results
    classifierWizard.classList.add("hidden");
    document.querySelector(".wizard-nav").style.display = "none";
    document.querySelector(".classifier-progress").style.display = "none";
    classifierResults.classList.remove("hidden");
}

// Tab component for Care Tips Section
const tabBtns = document.querySelectorAll(".tab-btn");
const tabPanels = document.querySelectorAll(".tab-panel");

tabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        tabBtns.forEach(b => b.classList.remove("active"));
        tabPanels.forEach(p => p.classList.remove("active"));
        
        btn.classList.add("active");
        const targetTab = btn.getAttribute("data-tab");
        document.getElementById(`tab-${targetTab}`).classList.add("active");
    });
});

// Testimonials Slider / Carousel
function setupTestimonials() {
    const slideCount = testimonialCards.length;
    
    // Create dots dynamically
    sliderDotsContainer.innerHTML = "";
    for (let i = 0; i < slideCount; i++) {
        const dot = document.createElement("div");
        dot.className = `slider-dot ${i === 0 ? 'active' : ''}`;
        dot.addEventListener("click", () => goToSlide(i));
        sliderDotsContainer.appendChild(dot);
    }

    const dots = document.querySelectorAll(".slider-dot");

    function goToSlide(index) {
        activeTestimonialIndex = index;
        testimonialsTrack.style.transform = `translateX(-${activeTestimonialIndex * 100}%)`;
        
        // update dots
        dots.forEach(dot => dot.classList.remove("active"));
        dots[activeTestimonialIndex].classList.add("active");
    }

    sliderNext.addEventListener("click", () => {
        let nextIndex = activeTestimonialIndex + 1;
        if (nextIndex >= slideCount) nextIndex = 0;
        goToSlide(nextIndex);
    });

    sliderPrev.addEventListener("click", () => {
        let prevIndex = activeTestimonialIndex - 1;
        if (prevIndex < 0) prevIndex = slideCount - 1;
        goToSlide(prevIndex);
    });

    // Autoplay interval
    let autoplay = setInterval(() => {
        let nextIndex = activeTestimonialIndex + 1;
        if (nextIndex >= slideCount) nextIndex = 0;
        goToSlide(nextIndex);
    }, 7000);

    // Pause autoplay on mouse hover
    const sliderContainer = document.querySelector(".testimonials-slider-container");
    sliderContainer.addEventListener("mouseenter", () => clearInterval(autoplay));
    sliderContainer.addEventListener("mouseleave", () => {
        autoplay = setInterval(() => {
            let nextIndex = activeTestimonialIndex + 1;
            if (nextIndex >= slideCount) nextIndex = 0;
            goToSlide(nextIndex);
        }, 7000);
    });
}

// Newsletter sign-up submit
function setupNewsletter() {
    newsletterForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const email = newsletterEmail.value.trim();
        if (email) {
            newsletterStatus.textContent = "¡Bienvenido/a al Club! En breve recibirás tu dosis de inspiración botánica.";
            newsletterStatus.className = "form-status success";
            newsletterEmail.value = "";
            setTimeout(() => {
                newsletterStatus.textContent = "";
                newsletterStatus.className = "form-status";
            }, 5000);
        }
    });
}
