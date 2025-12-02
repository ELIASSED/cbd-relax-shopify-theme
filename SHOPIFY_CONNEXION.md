# 🔗 Connexion des Pages avec les Produits Shopify

Ce guide explique comment connecter vos pages HTML preview avec les produits réels de Shopify.

## 📋 Vue d'ensemble

### Dans le Preview (Local)
- **Fichiers HTML** : `/preview/*.html`
- **Données mockées** : `/data/products.js` (JavaScript)
- **API locale** : `server.js` génère des produits fictifs

### Dans Shopify (Production)
- **Templates Liquid** : `/templates/*.liquid`
- **Sections Liquid** : `/sections/*.liquid`
- **Données Shopify** : Objets Liquid natifs (`product`, `collection`, etc.)

---

## 🔄 Étape 1 : Collections Shopify

### Créer les Collections dans Shopify Admin

1. Allez dans **Shopify Admin → Produits → Collections**
2. Créez ces collections :
   - **Fleurs CBD** (handle: `fleurs-cbd`)
   - **Fleurs CBD+** (handle: `fleurs-cbd-plus`)
   - **Toutes Nos Fleurs** (handle: `fleurs`)
   - **Résines CBD** (handle: `resines-cbd`)
   - **Résines CBD+** (handle: `resines-cbd-plus`)
   - **Tous nos Hash** (handle: `resines`)
   - **Huiles CBD** (handle: `huiles`)
   - **Concentrés CBD** (handle: `concentres`)
   - **Tisanes CBD** (handle: `tisanes`)
   - **Gummies CBD** (handle: `gummies`)
   - **Substituts de Tabac** (handle: `substituts-tabac`)
   - **Pré-Rolls** (handle: `pre-rolls`)
   - **Starter pack** (handle: `starter-pack`)
   - **Accessoires** (handle: `accessoires`)

### Structure des Handles

Le **handle** est l'identifiant URL de votre collection :
- Handle `fleurs-cbd` → URL: `/collections/fleurs-cbd`
- Handle `resines` → URL: `/collections/resines`

⚠️ **Important** : Les handles doivent correspondre aux routes dans `server.js` !

---

## 🔄 Étape 2 : Template Collection (Liquid)

### Fichier : `templates/collection.liquid`

```liquid
{% comment %}
  Template pour afficher une collection de produits
{% endcomment %}

{% paginate collection.products by 12 %}
  <div class="collection-page">
    <h1>{{ collection.title }}</h1>
    <p>{{ collection.description }}</p>

    <!-- Filtres -->
    <div class="collection-filters">
      {% for filter in collection.filters %}
        <div class="filter-group">
          <label>{{ filter.label }}</label>
          {% for filter_value in filter.values %}
            <input 
              type="checkbox" 
              value="{{ filter_value.value }}"
              {% if filter_value.active %}checked{% endif %}
            >
            {{ filter_value.label }}
          {% endfor %}
        </div>
      {% endfor %}
    </div>

    <!-- Produits -->
    <div class="product-grid">
      {% for product in collection.products %}
        {% render 'product-card', product: product %}
      {% endfor %}
    </div>

    <!-- Pagination -->
    {{ paginate | default_pagination }}
  </div>
{% endpaginate %}
```

---

## 🔄 Étape 3 : Snippet Product Card

### Fichier : `snippets/product-card.liquid`

```liquid
{% comment %}
  Carte produit réutilisable
{% endcomment %}

<a href="{{ product.url }}" class="product-card">
  <div class="product-image">
    <img 
      src="{{ product.featured_image | img_url: '500x' }}" 
      alt="{{ product.title }}"
      loading="lazy"
    >
    
    {% if product.compare_at_price > product.price %}
      {% assign discount = product.compare_at_price | minus: product.price | times: 100 | divided_by: product.compare_at_price %}
      <span class="discount-badge">-{{ discount }}%</span>
    {% endif %}
  </div>

  <div class="product-info">
    <h3>{{ product.title }}</h3>
    
    <div class="product-price">
      {% if product.compare_at_price > product.price %}
        <span class="original-price">{{ product.compare_at_price | money }}</span>
      {% endif %}
      <span class="current-price">{{ product.price | money }}</span>
    </div>

    <!-- Tags -->
    {% for tag in product.tags %}
      {% if tag contains 'INDOOR' or tag contains '%' or tag contains 'PREMIUM' %}
        <span class="product-tag">{{ tag }}</span>
      {% endif %}
    {% endfor %}
  </div>
</a>
```

---

## 🔄 Étape 4 : Template Product (Liquid)

### Fichier : `templates/product.liquid`

```liquid
{% comment %}
  Template pour afficher un produit individuel
{% endcomment %}

<div class="product-page">
  <!-- Titre -->
  <h1>{{ product.title }}</h1>
  
  <!-- Description -->
  <div class="product-description">
    {{ product.description }}
  </div>

  <!-- Variantes -->
  <form action="{{ routes.cart_add_url }}" method="post" id="product-form">
    {% unless product.has_only_default_variant %}
      <div class="product-variants">
        {% for option in product.options_with_values %}
          <label>{{ option.name }}</label>
          <select name="id" data-option-index="{{ forloop.index0 }}">
            {% for variant in product.variants %}
              <option 
                value="{{ variant.id }}"
                {% if variant == product.selected_or_first_available_variant %}selected{% endif %}
                data-price="{{ variant.price | money }}"
              >
                {{ variant.title }}
              </option>
            {% endfor %}
          </select>
        {% endfor %}
      </div>
    {% else %}
      <input type="hidden" name="id" value="{{ product.selected_or_first_available_variant.id }}">
    {% endunless %}

    <!-- Quantité -->
    <div class="product-quantity">
      <label>Quantité</label>
      <input type="number" name="quantity" value="1" min="1">
    </div>

    <!-- Prix -->
    <div class="product-price">
      <span class="current-price">{{ product.price | money }}</span>
      {% if product.compare_at_price > product.price %}
        <span class="original-price">{{ product.compare_at_price | money }}</span>
      {% endif %}
    </div>

    <!-- Bouton Ajouter au Panier -->
    <button type="submit" {% unless product.available %}disabled{% endunless %}>
      {% if product.available %}
        Ajouter au panier
      {% else %}
        Rupture de stock
      {% endif %}
    </button>
  </form>

  <!-- Images -->
  <div class="product-gallery">
    {% for image in product.images %}
      <img 
        src="{{ image | img_url: '800x' }}" 
        alt="{{ product.title }}"
        loading="lazy"
      >
    {% endfor %}
  </div>
</div>
```

---

## 🔄 Étape 5 : Métadonnées Produits (Metafields)

### Créer des Metafields dans Shopify

1. Allez dans **Paramètres → Métadonnées personnalisées → Produits**
2. Créez ces metafields :

#### Metafield : `cbd_percentage`
- **Nom** : Pourcentage CBD
- **Type** : Nombre décimal
- **Namespace** : `custom`
- **Clé** : `cbd_percentage`

#### Metafield : `thc_percentage`
- **Nom** : Pourcentage THC
- **Type** : Nombre décimal
- **Namespace** : `custom`
- **Clé** : `thc_percentage`

#### Metafield : `product_properties`
- **Nom** : Propriétés du produit
- **Type** : Liste de valeurs
- **Namespace** : `custom`
- **Clé** : `product_properties`
- **Valeurs** : CALMANT, RELAXANT, RAPIDE, DISCRET, PUISSANT, EFFICACE

### Utiliser les Metafields dans Liquid

```liquid
<!-- Pourcentage CBD -->
{% if product.metafields.custom.cbd_percentage %}
  <span class="cbd-badge">CBD {{ product.metafields.custom.cbd_percentage.value }}%</span>
{% endif %}

<!-- Propriétés -->
{% if product.metafields.custom.product_properties %}
  <div class="product-properties">
    {% for property in product.metafields.custom.product_properties.value %}
      <span class="property-tag">{{ property }}</span>
    {% endfor %}
  </div>
{% endif %}
```

---

## 🔄 Étape 6 : Navigation et Routes

### Mise à jour des Routes

Dans Shopify, les URLs sont automatiques :
- Collection : `/collections/[handle]`
- Produit : `/products/[handle]`

### Navigation Header

Fichier : `sections/header.liquid`

```liquid
<nav>
  <a href="/collections/fleurs">Fleurs</a>
  <a href="/collections/resines">Résines</a>
  <a href="/collections/huiles">Huiles</a>
  <a href="/collections/gummies">Gummies</a>
</nav>
```

### Menus déroulants avec Collections

```liquid
<div class="nav-dropdown">
  <a href="/collections/fleurs">Fleurs</a>
  <ul>
    <li><a href="/collections/fleurs-cbd">Fleurs CBD ⭐</a></li>
    <li><a href="/collections/fleurs-cbd-plus">Fleurs CBD+ ⭐⭐</a></li>
    <li><a href="/collections/fleurs">Toutes Nos Fleurs 👀</a></li>
  </ul>
</div>
```

---

## 🔄 Étape 7 : Panier Shopify

### Routes Shopify Cart

```javascript
// Routes Shopify natives
window.routes = {
  cart_add_url: '{{ routes.cart_add_url }}',
  cart_change_url: '{{ routes.cart_change_url }}',
  cart_update_url: '{{ routes.cart_update_url }}',
  cart_url: '{{ routes.cart_url }}'
};
```

### Ajout au Panier (Liquid)

```liquid
<form action="{{ routes.cart_add_url }}" method="post">
  <input type="hidden" name="id" value="{{ product.selected_or_first_available_variant.id }}">
  <input type="number" name="quantity" value="1" min="1">
  <button type="submit">Ajouter au panier</button>
</form>
```

### Ajout au Panier (JavaScript avec Fetch API)

```javascript
async function addToCart(variantId, quantity) {
  const formData = {
    items: [{
      id: variantId,
      quantity: quantity
    }]
  };

  const response = await fetch(window.routes.cart_add_url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(formData)
  });

  const data = await response.json();
  
  // Mettre à jour le compteur de panier
  updateCartCount();
  
  // Rediriger vers le panier ou afficher un message
  window.location.href = window.routes.cart_url;
}
```

---

## 🔄 Étape 8 : Migration des Données

### Mapping Preview → Shopify

| Preview (Mock) | Shopify (Liquid) |
|----------------|------------------|
| `product.id` | `{{ product.id }}` |
| `product.title` | `{{ product.title }}` |
| `product.price` | `{{ product.price }}` (en centimes) |
| `product.image` | `{{ product.featured_image \| img_url: '500x' }}` |
| `product.description` | `{{ product.description }}` |
| `product.category` | `{{ product.collections.first.handle }}` |
| `product.tags` | `{% for tag in product.tags %}` |
| `product.cbd` | `{{ product.metafields.custom.cbd_percentage }}` |
| `product.colors` | Metafield `custom.product_colors` |

### Exemple de Migration

**AVANT (JavaScript mock) :**
```javascript
products.push({
  id: 1,
  title: "Tangerine Dream",
  price: 2370, // en centimes
  image: "https://...",
  category: "fleurs",
  cbd: 22
});
```

**APRÈS (Liquid Shopify) :**
```liquid
{% for product in collection.products %}
  {% assign cbd = product.metafields.custom.cbd_percentage.value %}
  <div class="product">
    <h2>{{ product.title }}</h2>
    <p>CBD: {{ cbd }}%</p>
    <img src="{{ product.featured_image | img_url: '500x' }}">
    <span>{{ product.price | money }}</span>
  </div>
{% endfor %}
```

---

## 📝 Checklist de Migration

### Collections
- [ ] Créer toutes les collections dans Shopify Admin
- [ ] Vérifier les handles (identifiants)
- [ ] Assigner les produits aux bonnes collections

### Produits
- [ ] Importer/créer les produits dans Shopify
- [ ] Ajouter les images pour chaque produit
- [ ] Créer les variantes (quantités/tailles)
- [ ] Configurer les prix et prix comparés

### Metafields
- [ ] Créer les metafields personnalisés (CBD, THC, propriétés)
- [ ] Remplir les metafields pour chaque produit
- [ ] Tester l'affichage dans les templates

### Templates
- [ ] Migrer `preview/collection.html` → `templates/collection.liquid`
- [ ] Migrer `preview/product.html` → `templates/product.liquid`
- [ ] Migrer `preview/cart.html` → `templates/cart.liquid`
- [ ] Migrer `preview/index.html` → `templates/index.liquid`

### Navigation
- [ ] Mettre à jour les liens dans `sections/header.liquid`
- [ ] Configurer les menus dans Shopify Admin
- [ ] Tester toutes les routes

### Panier
- [ ] Remplacer le JavaScript mock par les routes Shopify
- [ ] Utiliser `{{ routes.cart_add_url }}` pour l'ajout
- [ ] Tester l'ajout au panier

---

## 🎯 Exemple Complet : Page Produit

### Fichier : `templates/product.liquid`

```liquid
{% comment %}
  Template produit avec toutes les fonctionnalités
{% endcomment %}

<div class="product-page">
  <!-- Titre avec navigation -->
  <div class="product-title-nav">
    <a href="{{ product.collections.first.url }}">← Retour</a>
    <h1>{{ product.title }}</h1>
  </div>

  <div class="product-content">
    <!-- Images -->
    <div class="product-images">
      {% for image in product.images %}
        <img src="{{ image | img_url: '800x' }}" alt="{{ product.title }}">
      {% endfor %}
    </div>

    <!-- Informations -->
    <div class="product-info">
      <!-- Prix -->
      <div class="product-price">
        <span class="current">{{ product.price | money }}</span>
        {% if product.compare_at_price > product.price %}
          <span class="original">{{ product.compare_at_price | money }}</span>
        {% endif %}
      </div>

      <!-- Metafields -->
      {% if product.metafields.custom.cbd_percentage %}
        <p>CBD: {{ product.metafields.custom.cbd_percentage.value }}%</p>
      {% endif %}

      <!-- Variantes (Quantités) -->
      <form action="{{ routes.cart_add_url }}" method="post">
        {% unless product.has_only_default_variant %}
          <select name="id">
            {% for variant in product.variants %}
              <option value="{{ variant.id }}">
                {{ variant.title }} - {{ variant.price | money }}
              </option>
            {% endfor %}
          </select>
        {% endunless %}

        <button type="submit">Ajouter au panier</button>
      </form>

      <!-- Description -->
      <div class="product-description">
        {{ product.description }}
      </div>
    </div>
  </div>

  <!-- Produits associés -->
  {% if collection.products.size > 1 %}
    <div class="related-products">
      <h2>Vous pourriez aussi aimer</h2>
      {% for related_product in collection.products limit: 4 %}
        {% unless related_product.id == product.id %}
          {% render 'product-card', product: related_product %}
        {% endunless %}
      {% endfor %}
    </div>
  {% endif %}
</div>
```

---

## 🚀 Commandes Shopify CLI

### Uploader le thème

```bash
# Se connecter à Shopify
shopify theme dev

# Ou uploader directement
shopify theme push
```

### Prévisualiser un thème

```bash
# Développer en local avec hot reload
shopify theme dev --store=votre-boutique.myshopify.com
```

---

## 📚 Ressources

- **Documentation Liquid Shopify** : https://shopify.dev/docs/api/liquid
- **Objets Shopify** : https://shopify.dev/docs/api/liquid/objects
- **Metafields** : https://shopify.dev/docs/apps/custom-data/metafields
- **Collections** : https://shopify.dev/docs/api/admin-graphql/latest/queries/collections

---

## ⚠️ Points Importants

1. **Handles** : Les handles de collections doivent correspondre aux routes
2. **Variantes** : Utilisez les variantes Shopify pour les quantités (3G, 5G, etc.)
3. **Metafields** : Stockez les données personnalisées (CBD, couleurs) dans les metafields
4. **Images** : Utilisez `img_url` pour optimiser les images
5. **Panier** : Utilisez les routes natives Shopify (`{{ routes.cart_add_url }}`)

---

## 🔧 Support

Pour toute question sur la migration, consultez :
- La documentation Shopify Liquid
- Les exemples dans `/templates/` et `/sections/`
- Le fichier `SHOPIFY_PRODUITS.md` pour la gestion des produits

