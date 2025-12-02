# Thème Shopify CBD Relax

Thème Shopify 2.0 premium pour la vente de produits à base de chanvre (CBD, cosmétiques, infusions, accessoires).

## 🎨 Design

- **Couleurs principales** : Vert naturel (#4A7C59), blanc cassé (#F8F8F8), touches de bois (#D2B48C)
- **Polices** : Neue Haas Grotesk (titres) et Inter (texte)
- **Style** : Design épuré et professionnel inspiré de Tealer Lab

## 📁 Structure du thème

```
cbd_relax/
├── assets/              # CSS, JS, images
│   ├── base.css
│   ├── theme.css
│   └── global.js
├── config/              # Configuration
│   └── settings_schema.json
├── layout/              # Layouts
│   └── theme.liquid
├── sections/            # Sections réutilisables
│   ├── header.liquid
│   ├── footer.liquid
│   ├── hero-banner.liquid
│   ├── best-sellers.liquid
│   ├── testimonials.liquid
│   ├── features.liquid
│   ├── blog-preview.liquid
│   ├── newsletter-signup.liquid
│   └── trust-bar.liquid
├── snippets/            # Composants réutilisables
│   ├── product-card.liquid
│   ├── product-gallery.liquid
│   ├── product-form.liquid
│   ├── collection-filters.liquid
│   ├── cart-item.liquid
│   ├── cart-summary.liquid
│   ├── newsletter-popup.liquid
│   └── meta-tags.liquid
└── templates/           # Templates de pages
    ├── index.liquid
    ├── product.liquid
    ├── collection.liquid
    └── cart.liquid
```

## ✨ Fonctionnalités

### Design & UX
- ✅ Design épuré et professionnel
- ✅ Navigation intuitive avec mega-menu
- ✅ Barre de confiance en haut du site
- ✅ Responsive design (mobile-first)

### Conversion
- ✅ Pop-up newsletter intelligent (délai ou scroll)
- ✅ Badges produits (promo, nouveauté, stock limité)
- ✅ Avis clients avec photos (intégration Loox)
- ✅ Preuve sociale et certifications

### Produits
- ✅ Galerie produit avec zoom
- ✅ Filtres avancés (type, CBD, prix, notes)
- ✅ Badges dynamiques (promo, stock)
- ✅ Ajout au panier AJAX

### Panier
- ✅ Résumé détaillé
- ✅ Calcul livraison gratuite
- ✅ Upsell produits associés

### SEO
- ✅ Meta tags dynamiques
- ✅ Rich snippets produits (Schema.org)
- ✅ URLs propres
- ✅ Optimisation images (lazy loading)

## 🚀 Installation

### Test en Localhost (Recommandé pour le développement)

1. **Se connecter à Shopify CLI** :
   ```bash
   cd /Users/eliasseddiki/cbd_relax
   shopify auth login
   ```

2. **Lancer le serveur de développement** :
   ```bash
   shopify theme dev
   ```
   
   Ou utilisez le script :
   ```bash
   ./start-dev.sh
   ```

3. **Accéder au thème** :
   - Le thème sera accessible sur `http://127.0.0.1:9292`
   - Les modifications sont synchronisées en temps réel

📖 **Voir `QUICKSTART.md` pour plus de détails**

### Upload sur Shopify

1. **Télécharger le thème**
   ```bash
   # Le thème est prêt à être uploadé sur Shopify
   ```

2. **Uploader sur Shopify**
   - Aller dans `Boutique en ligne > Thèmes`
   - Cliquer sur `Ajouter un thème > Téléverser un fichier`
   - Sélectionner le dossier `cbd_relax` (zippé)

3. **Configurer le thème**
   - Aller dans `Personnaliser`
   - Configurer les couleurs, polices, logo dans les paramètres
   - Ajouter les sections sur la page d'accueil

## 📦 Apps Shopify recommandées

- **Loox** : Avis clients avec photos
- **Tidio** : Chatbot + live chat
- **Smile** : Programme de fidélité
- **ReConvert** : Optimisation page de remerciement
- **Plug in SEO** : Optimisation SEO

## 🔧 Personnalisation

### Couleurs
Modifier dans `config/settings_schema.json` ou via l'éditeur Shopify :
- Couleur principale : #4A7C59
- Couleur secondaire : #F8F8F8
- Couleur accent : #D2B48C

### Polices
Les polices sont configurées via l'éditeur Shopify. Par défaut :
- Titres : Neue Haas Grotesk
- Texte : Inter

### Sections personnalisables
Toutes les sections sont configurables via l'éditeur Shopify :
- Hero banner (vidéo ou image)
- Best sellers (collection sélectionnée)
- Témoignages (blocs configurables)
- Features (blocs configurables)

## 📝 Pages à créer

Dans Shopify, créer les pages suivantes :
- `/pages/about` - À propos
- `/pages/quality` - Engagement qualité
- `/pages/certifications` - Certifications
- `/pages/faq` - FAQ
- `/pages/shipping` - Livraison
- `/pages/returns` - Retours
- `/pages/contact` - Contact
- `/pages/legal` - CGV
- `/pages/privacy` - Confidentialité
- `/pages/cookies` - Cookies
- `/pages/legal-notice` - Mentions légales

## 🎯 Collections à créer

- `huiles-cbd` - Huiles CBD
- `cosmetiques` - Cosmétiques
- `infusions` - Infusions
- `accessoires` - Accessoires
- `best-sellers` - Best sellers (pour la section)

## 🔄 Intégrations

### Email Marketing (Klaviyo)
Modifier les formulaires newsletter dans :
- `snippets/newsletter-popup.liquid`
- `sections/newsletter-signup.liquid`

### Tidio Chat
Ajouter votre ID Tidio dans `layout/theme.liquid` :
```javascript
<script src="//code.tidio.co/VOTRE_ID.js" async></script>
```

## 📱 Responsive

Le thème est entièrement responsive :
- Mobile : < 768px
- Tablet : 768px - 968px
- Desktop : > 968px

## 🐛 Support

Pour toute question ou problème, consulter la documentation Shopify ou contacter le support.

## 📄 Licence

Thème créé pour CBD Relax. Tous droits réservés.

