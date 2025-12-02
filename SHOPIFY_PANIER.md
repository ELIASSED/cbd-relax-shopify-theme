# 🛒 Guide : Système de Panier - Local vs Shopify

## Comment ça fonctionne ?

### 🏠 En Local (Preview)

Le panier fonctionne via **localStorage** et JavaScript :

1. **Fichier** : `/preview/js/cart.js`
2. **Stockage** : `localStorage` (persiste entre les pages)
3. **Fonctionnalités** :
   - ✅ Ajouter au panier
   - ✅ Modifier les quantités
   - ✅ Retirer des produits
   - ✅ Calcul automatique des totaux
   - ✅ Livraison gratuite dès 60€
   - ✅ Notification d'ajout
   - ✅ Compteur de panier mis à jour

### 🛍️ Sur Shopify (Production)

Le panier est géré par **l'API Shopify** automatiquement :

1. **Routes Shopify** :
   - `{{ routes.cart_add_url }}` - Ajouter au panier
   - `{{ routes.cart_change_url }}` - Modifier quantité
   - `{{ routes.cart_update_url }}` - Mettre à jour
   - `{{ routes.cart_url }}` - URL du panier

2. **Dans les templates Liquid** :
```liquid
<form action="{{ routes.cart_add_url }}" method="post" enctype="multipart/form-data">
  <input type="hidden" name="id" value="{{ product.selected_or_first_available_variant.id }}">
  <input type="number" name="quantity" value="1" min="1">
  <button type="submit">Ajouter au panier</button>
</form>
```

3. **JavaScript Shopify** :
```javascript
// Shopify gère automatiquement le panier
fetch(window.routes.cart_add_url, {
  method: 'POST',
  body: formData
}).then(() => {
  // Redirection ou mise à jour du panier
  window.location.href = window.routes.cart_url;
});
```

## 🔄 Migration Local → Shopify

### Ce qui change :

#### 1. Ajout au panier

**Local (actuel)** :
```javascript
cartManager.addToCart(product, variant, quantity);
```

**Shopify** :
```liquid
<form action="{{ routes.cart_add_url }}" method="post">
  <input type="hidden" name="id" value="{{ variant.id }}">
  <input type="hidden" name="quantity" value="1">
  <button type="submit">Ajouter au panier</button>
</form>
```

#### 2. Affichage du panier

**Local** :
```javascript
cartManager.renderCartPage();
```

**Shopify** :
```liquid
{% for item in cart.items %}
  {{ item.title }}
  {{ item.price | money }}
  {{ item.quantity }}
{% endfor %}
```

#### 3. Compteur de panier

**Local** :
```javascript
cartManager.getTotalItems();
```

**Shopify** :
```liquid
{{ cart.item_count }}
```

## 📝 Checklist : Adapter pour Shopify

### Dans `templates/product.liquid` :

1. ✅ Remplacer le JavaScript par un formulaire Liquid
2. ✅ Utiliser `{{ product.variants }}` pour les quantités
3. ✅ Utiliser `{{ routes.cart_add_url }}` pour l'action

### Dans `templates/cart.liquid` :

1. ✅ Utiliser `{% for item in cart.items %}` au lieu de JavaScript
2. ✅ Utiliser `{{ cart.total_price | money }}` pour le total
3. ✅ Utiliser `{{ routes.cart_change_url }}` pour modifier les quantités

### Dans `sections/header.liquid` :

1. ✅ Utiliser `{{ cart.item_count }}` pour le compteur
2. ✅ Utiliser `{{ routes.cart_url }}` pour le lien

## 💡 Avantages du système actuel

### En Local :
- ✅ Fonctionne sans Shopify
- ✅ Test complet de l'UX
- ✅ Persistance avec localStorage
- ✅ Notification visuelle

### Sur Shopify :
- ✅ Gestion automatique par Shopify
- ✅ Synchronisation serveur
- ✅ Sécurité garantie
- ✅ Intégration checkout

## 🎯 Résumé

**En local** : Le thème gère le panier via JavaScript et localStorage  
**Sur Shopify** : Shopify gère le panier via son API (automatique)

Le code actuel permet de **tester l'UX complète** en local, et sera **facilement adaptable** pour Shopify en remplaçant les appels JavaScript par du Liquid.

