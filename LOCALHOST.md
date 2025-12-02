# 🚀 Serveur Localhost - Port 3000

## ✅ Serveur démarré avec succès !

Le thème CBD Relax est maintenant accessible sur :

### 🌐 **http://localhost:3000**

## 📋 Pages disponibles

- **Accueil** : http://localhost:3000/
- **Boutique** : http://localhost:3000/collection
- **Produit** : http://localhost:3000/product
- **Panier** : http://localhost:3000/cart

## 🎮 Commandes

### Démarrer le serveur
```bash
npm run dev
# ou
npm start
```

### Arrêter le serveur
Appuyez sur `Ctrl+C` dans le terminal

### Alternative (serveur HTTP simple)
```bash
npm run serve
```

## ✨ Fonctionnalités testables

- ✅ Design épuré avec couleurs vertes (#4A7C59)
- ✅ Navigation responsive
- ✅ Grille de produits avec badges
- ✅ Fiche produit complète
- ✅ Page panier
- ✅ Filtres produits
- ✅ Newsletter signup
- ✅ Trust bar
- ✅ Footer complet

## 📱 Test Responsive

Ouvrez les outils de développement (F12) et testez sur :
- Mobile : 375px
- Tablet : 768px
- Desktop : 1200px+

## 🔧 Modifications en temps réel

Les modifications dans les fichiers CSS/JS sont rechargées automatiquement.
Pour voir les changements, rafraîchissez la page (F5).

## 📝 Notes

- Les fichiers `.liquid` ne fonctionnent pas dans ce serveur local (nécessitent Shopify)
- Les pages HTML de preview sont dans `/preview/`
- Les styles CSS sont dans `/assets/`
- Les scripts JS sont dans `/assets/global.js`

## 🐛 Dépannage

**Port 3000 déjà utilisé ?**
```bash
# Modifier le port dans server.js
const PORT = 3001; // ou autre port
```

**Erreur "Cannot find module" ?**
```bash
npm install
```

**Le serveur ne démarre pas ?**
```bash
# Vérifier que Node.js est installé
node --version

# Réinstaller les dépendances
rm -rf node_modules package-lock.json
npm install
```

