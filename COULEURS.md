# 🎨 Guide des Couleurs - Système Khroma

## Comment ça fonctionne ?

### 1. Définition des couleurs

Les couleurs sont définies dans `/data/products.js` dans l'objet `colorPalettes` :

```javascript
const colorPalettes = {
  fleurs: [
    { primary: '#FF6B35', secondary: '#F7931E', accent: '#FFD23F', bg: '#FFF5E6' },
    { primary: '#7CB342', secondary: '#558B2F', accent: '#AED581', bg: '#F1F8E9' },
    // ... 20 palettes pour les fleurs
  ],
  resines: [
    { primary: '#8D6E63', secondary: '#6D4C41', accent: '#BCAAA4', bg: '#EFEBE9' },
    // ... 10 palettes pour les résines
  ],
  // etc.
}
```

### 2. Application automatique

Quand un produit est chargé, la fonction `applyProductColors()` dans `product.html` applique les couleurs via des variables CSS :

```javascript
function applyProductColors(product) {
    const root = document.documentElement;
    root.style.setProperty('--product-primary', product.colors.primary);
    root.style.setProperty('--product-secondary', product.colors.secondary);
    root.style.setProperty('--product-accent', product.colors.accent);
    root.style.setProperty('--product-bg-color', product.colors.bg);
}
```

### 3. Utilisation dans le HTML

Les couleurs sont utilisées via les variables CSS `--product-primary`, `--product-secondary`, etc. :

```html
<h1 style="color: var(--product-primary);">Titre</h1>
<button style="background: var(--product-primary);">Bouton</button>
```

## ✅ Comment modifier les couleurs ?

### Option 1 : Modifier les palettes existantes

Éditez `/data/products.js` et changez les valeurs hexadécimales :

```javascript
fleurs: [
    { primary: '#VOTRE_COULEUR', secondary: '#VOTRE_COULEUR', accent: '#VOTRE_COULEUR', bg: '#VOTRE_COULEUR' },
]
```

### Option 2 : Ajouter de nouvelles palettes

Ajoutez simplement de nouvelles entrées dans les tableaux `colorPalettes` :

```javascript
fleurs: [
    // ... palettes existantes
    { primary: '#NOUVELLE_COULEUR', secondary: '#...', accent: '#...', bg: '#...' },
]
```

### Option 3 : Utiliser Khroma pour générer des palettes

1. Allez sur https://www.khroma.co/generator
2. Entraînez Khroma avec vos couleurs préférées
3. Générez des palettes harmonieuses
4. Copiez les codes hex dans `products.js`

## ⚠️ Précautions à prendre

### 1. Contraste et accessibilité

**IMPORTANT** : Assurez-vous que le texte reste lisible !

- **Primary** : Utilisée pour les titres → doit avoir un bon contraste avec le fond blanc
- **Secondary** : Utilisée pour les tags/badges → doit avoir un bon contraste avec le texte blanc
- **Background** : Utilisée pour le fond → doit être claire pour que le texte soit lisible

**Test de contraste** : Utilisez https://webaim.org/resources/contrastchecker/

### 2. Cohérence

- Ratio de contraste minimum : **4.5:1** pour le texte normal
- Ratio de contraste minimum : **3:1** pour les grands textes
- Évitez les combinaisons rouge/vert (problème pour les daltoniens)

### 3. Cohérence visuelle

- Gardez des palettes harmonieuses (utilisez Khroma !)
- Évitez les couleurs trop vives ou agressives
- Respectez l'identité de marque CBD Relax (vert naturel, tons apaisants)

### 4. Format des couleurs

Utilisez le format **hexadécimal** avec `#` :
- ✅ Correct : `#FF6B35`
- ❌ Incorrect : `FF6B35` (sans #)
- ❌ Incorrect : `rgb(255, 107, 53)` (format non supporté actuellement)

## 🎨 Structure d'une palette

Chaque palette contient 4 couleurs :

```javascript
{
  primary: '#FF6B35',    // Couleur principale (titres, boutons principaux)
  secondary: '#F7931E',  // Couleur secondaire (tags, badges)
  accent: '#FFD23F',     // Couleur d'accent (promos, highlights)
  bg: '#FFF5E6'          // Couleur de fond (dégradés, backgrounds)
}
```

## 📝 Exemple de modification

Pour changer les couleurs de "Tangerine Dream" :

1. Ouvrez `/data/products.js`
2. Trouvez la palette utilisée pour la première fleur (index 0)
3. Modifiez les couleurs :

```javascript
fleurs: [
    { 
      primary: '#VOTRE_NOUVEAU_VERT', 
      secondary: '#VOTRE_NOUVEAU_VERT_FONCE', 
      accent: '#VOTRE_ACCENT', 
      bg: '#VOTRE_FOND_CLAIR' 
    },
    // ...
]
```

4. Redémarrez le serveur : `npm run dev`
5. Rechargez la page produit

## 🔍 Vérification

Après modification, vérifiez :
- ✅ Le texte est lisible (contraste suffisant)
- ✅ Les boutons sont visibles et cliquables
- ✅ Les badges/tags sont lisibles
- ✅ Le fond n'est pas trop foncé pour le texte
- ✅ Les couleurs sont harmonieuses entre elles

## 💡 Astuce

Pour générer des palettes harmonieuses automatiquement, utilisez :
- **Khroma** : https://www.khroma.co/generator
- **Coolors** : https://coolors.co/
- **Adobe Color** : https://color.adobe.com/

Ces outils garantissent des palettes équilibrées et accessibles !

