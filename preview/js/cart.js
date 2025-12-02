// Système de panier pour preview local
// Sur Shopify, ce sera remplacé par l'API Shopify

class CartManager {
  constructor() {
    this.storageKey = 'cbd_relax_cart';
    this.cart = this.loadCart();
    this.updateCartUI();
  }

  // Charger le panier depuis localStorage
  loadCart() {
    try {
      const saved = localStorage.getItem(this.storageKey);
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error('Erreur chargement panier:', e);
      return [];
    }
  }

  // Sauvegarder le panier dans localStorage
  saveCart() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.cart));
      this.updateCartUI();
    } catch (e) {
      console.error('Erreur sauvegarde panier:', e);
    }
  }

  // Ajouter un produit au panier
  addToCart(product, variant = null, quantity = 1) {
    const cartItem = {
      id: variant ? `${product.id}-${variant.qty}` : product.id,
      productId: product.id,
      title: product.title,
      price: variant ? variant.price : product.price / 100,
      image: product.image,
      quantity: quantity,
      variant: variant ? `${variant.qty}G` : null,
      slug: product.slug
    };

    // Vérifier si le produit existe déjà dans le panier
    const existingItem = this.cart.find(item => item.id === cartItem.id);
    
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      this.cart.push(cartItem);
    }

    this.saveCart();
    this.showAddToCartNotification(product.title);
    return this.cart;
  }

  // Retirer un produit du panier
  removeFromCart(itemId) {
    this.cart = this.cart.filter(item => item.id !== itemId);
    this.saveCart();
  }

  // Mettre à jour la quantité d'un produit
  updateQuantity(itemId, quantity) {
    const item = this.cart.find(i => i.id === itemId);
    if (item) {
      if (quantity <= 0) {
        this.removeFromCart(itemId);
      } else {
        item.quantity = quantity;
        this.saveCart();
      }
    }
  }

  // Obtenir le nombre total d'articles
  getTotalItems() {
    return this.cart.reduce((sum, item) => sum + item.quantity, 0);
  }

  // Obtenir le sous-total
  getSubtotal() {
    return this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }

  // Obtenir tous les articles
  getItems() {
    return this.cart;
  }

  // Vider le panier
  clearCart() {
    this.cart = [];
    this.saveCart();
  }

  // Mettre à jour l'UI du panier (badge, compteur)
  updateCartUI() {
    const totalItems = this.getTotalItems();
    
    // Mettre à jour tous les compteurs de panier
    document.querySelectorAll('#cart-count, #header-cart-count, .cart-count').forEach(el => {
      if (el) {
        el.textContent = totalItems;
        el.style.display = totalItems > 0 ? 'flex' : 'none';
      }
    });

    // Si on est sur la page panier, mettre à jour le contenu
    if (document.getElementById('cart-items')) {
      this.renderCartPage();
    }
  }

  // Afficher une notification d'ajout au panier
  showAddToCartNotification(productTitle) {
    // Créer une notification toast
    const notification = document.createElement('div');
    notification.className = 'fixed top-24 right-4 bg-gradient-to-r from-lightgreen to-sage text-white px-6 py-4 rounded-xl shadow-2xl z-50 transform transition-all duration-300 translate-x-full';
    notification.id = 'cart-notification';
    notification.innerHTML = `
      <div class="flex items-center gap-3">
        <i class="fas fa-check-circle text-2xl"></i>
        <div>
          <p class="font-bold">Ajouté au panier !</p>
          <p class="text-sm opacity-90">${productTitle}</p>
        </div>
      </div>
    `;
    
    document.body.appendChild(notification);
    
    // Animation d'entrée
    setTimeout(() => {
      notification.classList.remove('translate-x-full');
    }, 100);
    
    // Animation de sortie après 3 secondes
    setTimeout(() => {
      notification.classList.add('translate-x-full');
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  }

  // Rendre la page panier
  renderCartPage() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartEmpty = document.getElementById('cart-empty');
    const cartContent = document.getElementById('cart-content');
    const subtotalEl = document.getElementById('subtotal');
    const totalEl = document.getElementById('total');
    const shippingEl = document.getElementById('shipping');
    const freeShippingMessage = document.getElementById('free-shipping-message');
    const missingAmountEl = document.getElementById('missing-amount');

    if (!cartItemsContainer) return;

    if (this.cart.length === 0) {
      cartEmpty.classList.remove('hidden');
      cartContent.classList.add('hidden');
      return;
    }

    cartEmpty.classList.add('hidden');
    cartContent.classList.remove('hidden');

    // Afficher les articles
    cartItemsContainer.innerHTML = this.cart.map(item => {
      const productUrl = item.slug ? `/products/${item.slug}` : '#';
      return `
      <div class="bg-white rounded-2xl p-6 shadow-md flex items-center gap-6">
        <a href="${productUrl}" class="flex-shrink-0">
          <img src="${item.image}" alt="${item.title}" class="w-24 h-24 object-cover rounded-lg hover:opacity-80 transition cursor-pointer">
        </a>
        <div class="flex-1">
          <a href="${productUrl}" class="block hover:text-sage transition">
            <h3 class="font-heading text-lg font-bold text-darkgreen mb-1">${item.title}</h3>
          </a>
          ${item.variant ? `<p class="text-sm text-gray-600 mb-2">Quantité: ${item.variant}</p>` : ''}
          <p class="font-heading text-xl font-bold text-darkgreen">${item.price.toFixed(2)}€</p>
        </div>
        <div class="flex items-center gap-3">
          <button onclick="cartManager.updateQuantity('${item.id}', ${item.quantity - 1})" class="w-8 h-8 rounded-full border-2 border-gray-300 hover:border-sage flex items-center justify-center transition">
            <i class="fas fa-minus text-xs"></i>
          </button>
          <span class="font-bold w-8 text-center">${item.quantity}</span>
          <button onclick="cartManager.updateQuantity('${item.id}', ${item.quantity + 1})" class="w-8 h-8 rounded-full border-2 border-gray-300 hover:border-sage flex items-center justify-center transition">
            <i class="fas fa-plus text-xs"></i>
          </button>
        </div>
        <button onclick="cartManager.removeFromCart('${item.id}')" class="text-red-500 hover:text-red-700 transition ml-4">
          <i class="fas fa-trash text-xl"></i>
        </button>
      </div>
    `;
    }).join('');

    // Calculer les totaux
    const subtotal = this.getSubtotal();
    const freeShippingThreshold = 60;
    const shippingCost = subtotal >= freeShippingThreshold ? 0 : 5.90;
    const total = subtotal + shippingCost;

    if (subtotalEl) subtotalEl.textContent = `${subtotal.toFixed(2)}€`;
    if (totalEl) totalEl.textContent = `${total.toFixed(2)}€`;
    
    if (shippingEl) {
      shippingEl.textContent = shippingCost === 0 ? 'Gratuite' : `${shippingCost.toFixed(2)}€`;
      shippingEl.className = shippingCost === 0 ? 'text-sage font-semibold' : 'text-gray-700 font-semibold';
    }

    // Message livraison gratuite
    if (freeShippingMessage && subtotal < freeShippingThreshold) {
      const missing = (freeShippingThreshold - subtotal).toFixed(2);
      missingAmountEl.textContent = `${missing}€`;
      freeShippingMessage.classList.remove('hidden');
    } else if (freeShippingMessage) {
      freeShippingMessage.classList.add('hidden');
    }
  }
}

// Initialiser le gestionnaire de panier global
const cartManager = new CartManager();

// Exposer globalement pour les boutons onclick
window.cartManager = cartManager;

