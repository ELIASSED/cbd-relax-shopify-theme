# 🛍️ Guide : Gérer les Produits sur Shopify

## Comment ça fonctionne sur Shopify ?

### 1. Interface d'administration Shopify

Sur Shopify, vous gérez tous vos produits via l'**interface d'administration** :

1. Connectez-vous à votre boutique Shopify
2. Allez dans **Produits** → **Tous les produits**
3. Cliquez sur un produit pour le modifier
4. Modifiez les informations directement dans l'interface

### 2. Informations modifiables dans Shopify

#### Informations de base (toujours disponibles)
- ✅ **Titre du produit** → `{{ product.title }}`
- ✅ **Description** → `{{ product.description }}`
- ✅ **Prix** → `{{ product.price }}`
- ✅ **Prix comparé** (prix barré) → `{{ product.compare_at_price }}`
- ✅ **Images** → `{{ product.images }}`
- ✅ **Variantes** (tailles, quantités) → `{{ product.variants }}`
- ✅ **Tags** → `{{ product.tags }}`
- ✅ **Collections** → `{{ product.collections }}`

#### Métadonnées personnalisées (à configurer)
Pour ajouter des informations spécifiques comme :
- Taux de CBD
- Type de produit (Fleur, Résine, etc.)
- Propriétés (Calmant, Energisant)
- Couleurs personnalisées

Vous avez **2 options** :

### Option A : Métadonnées Shopify (Recommandé)

Dans l'admin Shopify, chaque produit peut avoir des **métadonnées** :

1. Dans l'éditeur de produit Shopify
2. Section **Métadonnées** (en bas)
3. Ajoutez des champs personnalisés :
   - `cbd_rate` → "26"
   - `product_type_custom` → "Fleur CBD"
   - `properties` → "Calmant, Energisant"
   - `color_primary` → "#FF6B35"
   - `color_secondary` → "#F7931E"
   - etc.

**Dans le template Liquid** :
```liquid
{% assign cbd_rate = product.metafields.custom.cbd_rate %}
{% assign product_type = product.metafields.custom.product_type_custom %}
```

### Option B : Tags et Variantes Shopify

Utilisez les fonctionnalités natives de Shopify :

#### Tags Shopify
- Créez des tags comme : `CBD-26`, `INDOOR`, `AGRUMES`
- Utilisez-les dans le template : `{{ product.tags }}`

#### Variantes Shopify
- Créez des variantes pour les quantités : 3G, 5G, 10G, etc.
- Chaque variante peut avoir son propre prix
- Utilisez : `{{ product.variants }}`

## 📝 Exemple : Modifier un produit sur Shopify

### Étape 1 : Accéder au produit
1. Admin Shopify → **Produits** → **Tous les produits**
2. Cliquez sur "Tangerine Dream"

### Étape 2 : Modifier les informations de base
- **Titre** : Changez "Tangerine Dream" → "Tangerine Dream Premium"
- **Description** : Modifiez le texte dans l'éditeur
- **Prix** : Changez le prix dans la section Prix
- **Images** : Ajoutez/modifiez les images

### Étape 3 : Ajouter des métadonnées personnalisées
1. Scrollez jusqu'à **Métadonnées**
2. Cliquez sur **Ajouter une métadonnée**
3. Ajoutez :
   - **Clé** : `cbd_rate` | **Valeur** : `26`
   - **Clé** : `product_type` | **Valeur** : `Fleur CBD`
   - **Clé** : `color_primary` | **Valeur** : `#FF6B35`

### Étape 4 : Créer des variantes pour les quantités
1. Section **Variantes**
2. Cliquez sur **Ajouter une variante**
3. Créez :
   - Variante 1 : Titre "3G", Prix "23.70€"
   - Variante 2 : Titre "5G", Prix "37.00€"
   - Variante 3 : Titre "10G", Prix "69.00€"
   - etc.

## 🔄 Différence : Local vs Shopify

### Actuellement (Local - Mock Data)
```javascript
// Dans /data/products.js
{
  id: 1,
  title: "Tangerine Dream",
  cbd: 26,
  colors: { primary: '#FF6B35', ... }
}
```

### Sur Shopify (Réel)
```liquid
<!-- Dans templates/product.liquid -->
<h1>{{ product.title }}</h1>
<p>Taux CBD: {{ product.metafields.custom.cbd_rate }}%</p>
<div style="color: {{ product.metafields.custom.color_primary }}">
```

## 🛠️ Adapter les templates Liquid

Pour que vos templates fonctionnent avec Shopify, vous devez :

### 1. Remplacer les données mockées

**Actuellement** (dans `product.html` - preview) :
```javascript
currentProduct.cbd  // Données mockées
currentProduct.colors.primary  // Données mockées
```

**Sur Shopify** (dans `product.liquid`) :
```liquid
{{ product.metafields.custom.cbd_rate }}  // Métadonnées Shopify
{{ product.metafields.custom.color_primary }}  // Métadonnées Shopify
```

### 2. Utiliser les variantes Shopify

**Actuellement** :
```javascript
quantityOptions: [
  { qty: 3, price: 23.70, ... }
]
```

**Sur Shopify** :
```liquid
{% for variant in product.variants %}
  <option value="{{ variant.id }}">
    {{ variant.title }} - {{ variant.price | money }}
  </option>
{% endfor %}
```

## 📋 Checklist : Préparer Shopify

### Avant de déployer sur Shopify

1. ✅ **Créer les produits** dans l'admin Shopify
2. ✅ **Ajouter les métadonnées** pour chaque produit :
   - `cbd_rate`
   - `product_type`
   - `color_primary`
   - `color_secondary`
   - `color_accent`
   - `color_bg`
   - `properties`
3. ✅ **Créer les variantes** pour les quantités
4. ✅ **Ajouter les tags** (INDOOR, 26%, AGRUMES, etc.)
5. ✅ **Uploader les images** pour chaque produit
6. ✅ **Configurer les collections** (Fleurs, Résines, Vapes, etc.)

### Modifier les templates Liquid

Dans `templates/product.liquid`, remplacez :
- Les appels API JavaScript par du Liquid
- Les données mockées par `{{ product.metafields }}`
- Les options de quantité par `{{ product.variants }}`

## 🎨 Exemple complet : Template Liquid adapté

```liquid
{% comment %} templates/product.liquid {% endcomment %}

<div class="product-page">
  <h1>{{ product.title }}</h1>
  
  {% comment %} Description {% endcomment %}
  <p>{{ product.description }}</p>
  
  {% comment %} Métadonnées personnalisées {% endcomment %}
  {% assign cbd_rate = product.metafields.custom.cbd_rate %}
  {% assign color_primary = product.metafields.custom.color_primary %}
  
  <div style="color: {{ color_primary }}">
    Taux CBD: {{ cbd_rate }}%
  </div>
  
  {% comment %} Variantes (quantités) {% endcomment %}
  <form action="/cart/add" method="post">
    {% for variant in product.variants %}
      <label>
        <input type="radio" name="id" value="{{ variant.id }}">
        {{ variant.title }} - {{ variant.price | money }}
      </label>
    {% endfor %}
    
    <button type="submit">Ajouter au panier</button>
  </form>
</div>
```

## 💡 Astuce : Automatisation

Pour éviter de saisir manuellement toutes les métadonnées, vous pouvez :

1. **Exporter les produits** en CSV depuis Shopify
2. **Ajouter les colonnes** pour les métadonnées
3. **Réimporter** le CSV avec toutes les données

Ou utiliser l'**API Shopify** pour créer/mettre à jour les produits automatiquement.

## 📚 Ressources

- [Documentation Shopify Products](https://help.shopify.com/fr/manual/products)
- [Shopify Metafields](https://help.shopify.com/fr/manual/metafields)
- [Shopify Variants](https://help.shopify.com/fr/manual/products/variants)
- [Liquid Documentation](https://shopify.dev/docs/api/liquid)

