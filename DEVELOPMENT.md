# Guide de Développement Local

## 🚀 Démarrer le serveur de développement

Pour tester le thème en localhost, utilisez Shopify CLI :

### Prérequis

1. **Avoir un compte Shopify** (gratuit avec période d'essai)
2. **Avoir une boutique Shopify** (même en développement)
3. **Shopify CLI installé** (déjà installé ✅)

### Étapes

1. **Se connecter à Shopify CLI** (si pas déjà fait) :
   ```bash
   shopify auth login
   ```

2. **Lancer le serveur de développement** :
   ```bash
   cd /Users/eliasseddiki/cbd_relax
   shopify theme dev
   ```

3. **Sélectionner votre boutique** :
   - Shopify CLI vous demandera de sélectionner votre boutique
   - Choisissez votre boutique de développement

4. **Accéder au thème** :
   - Une URL locale sera générée (ex: `http://127.0.0.1:9292`)
   - Le thème sera synchronisé en temps réel avec votre boutique Shopify

### Commandes utiles

```bash
# Démarrer le serveur de développement
shopify theme dev

# Push le thème vers Shopify
shopify theme push

# Pull le thème depuis Shopify
shopify theme pull

# Lister les thèmes
shopify theme list

# Ouvrir le thème dans l'éditeur Shopify
shopify theme open
```

### Alternative : Serveur HTTP simple (pour preview HTML/CSS uniquement)

Si vous voulez juste voir le rendu HTML/CSS sans Shopify :

```bash
# Installer http-server (si pas déjà installé)
npm install -g http-server

# Lancer un serveur local
cd /Users/eliasseddiki/cbd_relax
http-server -p 8080
```

**Note** : Cette méthode ne fonctionnera pas pour les fichiers Liquid car ils nécessitent Shopify. Utilisez `shopify theme dev` pour un vrai preview.

### Dépannage

**Erreur "Not authenticated"** :
```bash
shopify auth login
```

**Erreur "No store found"** :
- Créez une boutique de développement sur Shopify Partners
- Ou utilisez une boutique existante

**Port déjà utilisé** :
```bash
shopify theme dev --port 9293
```

### Structure pour le développement

Le thème suit la structure Shopify 2.0 :
- Modifications dans `sections/`, `snippets/`, `templates/` sont synchronisées automatiquement
- Les fichiers CSS/JS dans `assets/` sont rechargés automatiquement
- Les changements sont visibles immédiatement dans le navigateur

### Conseils

1. **Utilisez l'éditeur Shopify** pour tester les sections configurables
2. **Testez sur mobile** avec les outils de développement du navigateur
3. **Vérifiez la console** pour les erreurs JavaScript
4. **Testez les fonctionnalités** : ajout au panier, filtres, etc.

