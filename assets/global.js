// Scripts globaux pour le thème CBD Relax

// Mise à jour du compteur du panier
function updateCartCount() {
  fetch('/cart.js')
    .then(response => response.json())
    .then(cart => {
      const cartCount = document.getElementById('cart-count');
      if (cartCount) {
        if (cart.item_count > 0) {
          cartCount.textContent = cart.item_count;
          cartCount.style.display = 'flex';
        } else {
          cartCount.style.display = 'none';
        }
      }
    })
    .catch(error => console.error('Erreur lors de la mise à jour du panier:', error));
}

// Initialiser le compteur au chargement
document.addEventListener('DOMContentLoaded', function() {
  updateCartCount();
});

// Gestion du menu mobile
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navMenu = document.querySelector('.nav-menu');

if (mobileMenuToggle) {
  mobileMenuToggle.addEventListener('click', function() {
    navMenu.classList.toggle('active');
  });
}

// Lazy loading des images
if ('IntersectionObserver' in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersected) {
        const img = entry.target;
        if (img.dataset.src) {
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          observer.unobserve(img);
        }
      }
    });
  });

  document.querySelectorAll('img[data-src]').forEach(img => {
    imageObserver.observe(img);
  });
}

// Smooth scroll pour les ancres
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});


// Gestion de l'ajout au panier (AJAX)
document.addEventListener('DOMContentLoaded', function() {
  const forms = document.querySelectorAll('.product-card-form');
  
  forms.forEach(form => {
    form.addEventListener('submit', async function(e) {
      e.preventDefault();
      
      const button = form.querySelector('button[type="submit"]');
      const originalContent = button.innerHTML;
      
      // État de chargement
      button.disabled = true;
      button.innerHTML = '<span class="loading-spinner">...</span>';
      
      try {
        const formData = new FormData(form);
        const response = await fetch(window.routes.cart_add_url, {
          method: 'POST',
          body: formData
        });

        if (response.ok) {
          // Mettre à jour le compteur
          updateCartCount();

          // Feedback visuel
          button.innerHTML = '<span>✓ Ajouté</span>';
          button.classList.add('bg-success', 'text-white', 'border-success');
          
          setTimeout(() => {
            button.innerHTML = originalContent;
            button.disabled = false;
            button.classList.remove('bg-success', 'text-white', 'border-success');
          }, 2000);
        } else {
          throw new Error('Erreur lors de l\'ajout');
        }
      } catch (error) {
        console.error(error);
        button.innerHTML = '<span>Erreur</span>';
        setTimeout(() => {
          button.innerHTML = originalContent;
          button.disabled = false;
        }, 2000);
      }
    });
  });
});
