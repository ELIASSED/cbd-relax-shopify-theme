// Scripts communs pour les pages preview

// Carrousel des bannières promotionnelles
let currentPromo = 0;
const promoCarousel = document.getElementById('promo-carousel');
if (promoCarousel) {
    const promos = promoCarousel.querySelectorAll('div');
    function rotatePromos() {
        currentPromo = (currentPromo + 1) % promos.length;
        promoCarousel.style.transform = `translateX(-${currentPromo * 100}%)`;
    }
    setInterval(rotatePromos, 4000);
}

// Fonction helper pour créer une carte produit avec poids et prix
function createProductCard(product, showDiscount = true) {
    const discount = product.compare_at_price ? Math.round((1 - product.price/product.compare_at_price) * 100) : 0;
    const quantityOptions = product.quantityOptions || [];
    const firstOption = quantityOptions[0] || { qty: 1, price: product.price, unit: 'unité' };
    
    let pricePerUnit;
    if (firstOption.pricePerGram) {
        pricePerUnit = firstOption.pricePerGram / 100;
    } else if (firstOption.pricePerUnit) {
        pricePerUnit = firstOption.pricePerUnit / 100;
    } else {
        pricePerUnit = (firstOption.price / firstOption.qty) / 100;
    }
    
    const unit = firstOption.unit || 'g';
    const typeBadge = product.tags && product.tags.find(t => ['INDOOR', 'GREENHOUSE', 'OUTDOOR'].includes(t)) || 'INDOOR';
    const cbdBadge = product.cbd ? `${product.cbd}%` : '';
    
    const card = document.createElement('div');
    card.className = 'bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 border-2 border-transparent hover:border-sage transform hover:-translate-y-2';
    card.innerHTML = `
        <div class="relative">
            <img src="${product.image}" alt="${product.title}" class="w-full h-64 object-cover">
            <div class="absolute top-4 left-4 flex flex-col gap-2">
                ${typeBadge ? `<span class="bg-black text-white text-xs font-bold px-3 py-1 rounded-full">${typeBadge}</span>` : ''}
                ${cbdBadge ? `<span class="bg-black text-white text-xs font-bold px-3 py-1 rounded-full">${cbdBadge}</span>` : ''}
            </div>
            ${showDiscount && discount > 0 ? `<span class="absolute top-4 right-4 bg-purple-600 text-white text-xs font-bold px-4 py-2 rounded-lg shadow-lg">-${discount}%</span>` : ''}
            <span class="absolute bottom-4 right-4 bg-gradient-to-r from-darkgreen to-sage text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">THC < 0,3%</span>
        </div>
        <div class="p-6 bg-white">
            <h3 class="font-heading text-xl font-bold text-darkgreen mb-2">${product.title}</h3>
            <p class="text-gray-700 text-sm mb-2 font-medium">${product.type || 'Produit premium'}</p>
            <p class="text-sm font-semibold text-darkgreen mb-3">À partir de ${(pricePerUnit || 0).toFixed(2)}€/${unit === 'G' ? 'g' : unit === 'unité' ? 'unité' : unit}</p>
            
            ${quantityOptions.length > 0 ? `
                <select class="w-full mb-4 px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-sage focus:outline-none text-sm font-medium" id="qty-select-${product.id}" onchange="updateProductPriceFromSelect(${product.id})">
                    ${quantityOptions.map((opt, idx) => {
                        const optPrice = opt.price / 100;
                        let optPricePerUnit;
                        if (opt.pricePerGram) {
                            optPricePerUnit = opt.pricePerGram / 100;
                        } else if (opt.pricePerUnit) {
                            optPricePerUnit = opt.pricePerUnit / 100;
                        } else {
                            optPricePerUnit = (opt.price / opt.qty) / 100;
                        }
                        const unitLabel = opt.unit === 'G' ? 'g' : opt.unit === 'unité' ? 'unité' : opt.unit;
                        const qtyLabel = opt.qty + (opt.unit === 'G' ? 'g' : opt.unit === 'unité' ? '' : ' ' + opt.unit);
                        return `<option value="${idx}" data-price="${opt.price}" data-original-price="${opt.originalPrice || opt.price}" data-qty="${opt.qty}">${qtyLabel} (${optPricePerUnit.toFixed(2)}€/${unitLabel})</option>`;
                    }).join('')}
                </select>
            ` : ''}
            
            <div class="flex items-center justify-between mb-4">
                ${firstOption.originalPrice && firstOption.originalPrice > firstOption.price ? `<span class="text-purple-600 line-through text-sm" id="original-price-${product.id}">${(firstOption.originalPrice/100).toFixed(2)}€</span>` : product.compare_at_price ? `<span class="text-purple-600 line-through text-sm" id="original-price-${product.id}">${(product.compare_at_price/100).toFixed(2)}€</span>` : ''}
                <span class="font-heading text-2xl font-bold text-darkgreen" id="price-${product.id}">${(firstOption.price/100).toFixed(2)}€</span>
            </div>
            <button onclick="event.preventDefault(); addProductToCart(${product.id}, '${(product.slug || product.id).replace(/'/g, "\\'")}')" class="w-full bg-black hover:bg-gray-800 text-white font-bold px-6 py-3 rounded-lg transition duration-300 shadow-lg transform hover:scale-105">
                AJOUTER AU PANIER - <span id="cart-price-${product.id}">${(firstOption.price/100).toFixed(2)}€</span>
            </button>
        </div>
    `;
    return card;
}

function updateProductPriceFromSelect(productId) {
    const select = document.getElementById(`qty-select-${productId}`);
    if (!select) return;
    
    const selectedOption = select.options[select.selectedIndex];
    const price = parseFloat(selectedOption.dataset.price) / 100;
    const originalPrice = selectedOption.dataset.originalPrice ? parseFloat(selectedOption.dataset.originalPrice) / 100 : null;
    
    const priceEl = document.getElementById(`price-${productId}`);
    const cartPriceEl = document.getElementById(`cart-price-${productId}`);
    
    if (priceEl) priceEl.textContent = `${price.toFixed(2)}€`;
    if (cartPriceEl) cartPriceEl.textContent = `${price.toFixed(2)}€`;
    
    const originalPriceEl = document.getElementById(`original-price-${productId}`);
    if (originalPriceEl) {
        if (originalPrice && originalPrice > price) {
            originalPriceEl.textContent = `${originalPrice.toFixed(2)}€`;
            originalPriceEl.style.display = 'inline';
        } else {
            originalPriceEl.style.display = 'none';
        }
    }
}

function addProductToCart(productId, slug) {
    const select = document.getElementById(`qty-select-${productId}`);
    let quantity = 1;
    let variant = null;
    
    if (select) {
        const selectedIndex = select.value;
        const product = window.currentProducts?.find(p => p.id === productId);
        if (product && product.quantityOptions) {
            variant = product.quantityOptions[selectedIndex];
            quantity = variant.qty;
        }
    }
    
    addToCart(productId, variant, quantity);
}

async function addToCart(productId, variant = null, quantity = 1) {
    try {
        const response = await fetch(`/api/products`);
        const products = await response.json();
        const product = products.find(p => p.id === productId);
        
        if (product && typeof cartManager !== 'undefined') {
            const selectedVariant = variant || (product.quantityOptions ? product.quantityOptions[0] : null);
            cartManager.addToCart(product, selectedVariant, quantity);
        } else {
            const cartCount = document.getElementById('cart-count');
            let count = parseInt(cartCount.textContent) || 0;
            cartCount.textContent = count + quantity;
            cartCount.style.display = 'flex';
        }
    } catch (error) {
        console.error('Erreur ajout au panier:', error);
    }
}

async function loadPromoProducts() {
    try {
        const response = await fetch('/api/products');
        const products = await response.json();
        const promoGrid = document.getElementById('promo-products-grid');
        if (!promoGrid) return;
        const promoProducts = products.filter(p => p.compare_at_price && p.compare_at_price > p.price).slice(0, 4);
        
        if (!window.currentProducts) window.currentProducts = [];
        window.currentProducts.push(...promoProducts);
        
        promoProducts.forEach(product => {
            const card = createProductCard(product, true);
            promoGrid.appendChild(card);
        });
    } catch (error) {
        console.error('Erreur:', error);
    }
}

async function loadFleurs() {
    try {
        const response = await fetch('/api/categories/fleurs');
        const products = await response.json();
        const grid = document.getElementById('fleurs-grid');
        if (!grid) return;
        const fleurs = products.slice(0, 4);
        
        if (!window.currentProducts) window.currentProducts = [];
        window.currentProducts.push(...fleurs);
        
        fleurs.forEach(product => {
            const card = createProductCard(product, true);
            grid.appendChild(card);
        });
    } catch (error) {
        console.error('Erreur:', error);
    }
}

async function loadResines() {
    try {
        const response = await fetch('/api/categories/resines');
        const products = await response.json();
        const grid = document.getElementById('resines-grid');
        if (!grid) return;
        const resines = products.slice(0, 4);
        
        if (!window.currentProducts) window.currentProducts = [];
        window.currentProducts.push(...resines);
        
        resines.forEach(product => {
            const card = createProductCard(product, true);
            grid.appendChild(card);
        });
    } catch (error) {
        console.error('Erreur:', error);
    }
}

// Newsletter form
const newsletterForm = document.getElementById('newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Merci pour votre inscription !');
    });
}

