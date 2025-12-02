# 🚀 Démarrage Rapide - Test Local

## Option 1 : Avec Shopify CLI (Recommandé)

### Étape 1 : Authentification
```bash
cd /Users/eliasseddiki/cbd_relax
shopify auth login
```

### Étape 2 : Lancer le serveur
```bash
shopify theme dev
```

Ou utilisez le script :
```bash
./start-dev.sh
```

Le thème sera accessible sur **http://127.0.0.1:9292**

---

## Option 2 : Preview HTML simple (sans Shopify)

Si vous voulez juste voir le rendu visuel sans les fonctionnalités Shopify :

```bash
# Installer un serveur HTTP simple
npm install -g http-server

# Lancer
cd /Users/eliasseddiki/cbd_relax
http-server -p 8080 -o
```

**⚠️ Note** : Cette méthode ne fonctionnera pas pour les fichiers `.liquid` car ils nécessitent Shopify. Utilisez Option 1 pour un vrai preview.

---

## 📋 Checklist avant de démarrer

- [ ] Compte Shopify créé
- [ ] Boutique Shopify créée (même en développement)
- [ ] Shopify CLI installé ✅
- [ ] Authentifié avec `shopify auth login`
- [ ] Dans le répertoire `/Users/eliasseddiki/cbd_relax`

---

## 🎯 Prochaines étapes après le démarrage

1. **Configurer le thème** dans l'éditeur Shopify
2. **Ajouter des produits** pour tester les sections
3. **Créer des collections** (huiles-cbd, cosmétiques, etc.)
4. **Tester les fonctionnalités** :
   - Navigation
   - Filtres produits
   - Ajout au panier
   - Pop-up newsletter
   - Responsive design

---

## 🐛 Problèmes courants

**"Not authenticated"**
→ Lancez `shopify auth login`

**"No store found"**
→ Créez une boutique sur [partners.shopify.com](https://partners.shopify.com)

**Port déjà utilisé**
→ Utilisez `shopify theme dev --port 9293`

---

## 📞 Besoin d'aide ?

Consultez `DEVELOPMENT.md` pour plus de détails.

