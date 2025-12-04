# Guide d'Optimisation du Thème Shopify

Ce guide explique comment optimiser et compresser le thème Shopify CBD Relax pour l'upload.

## 🚀 Utilisation rapide

Pour créer une archive optimisée du thème :

```bash
./optimize-theme.sh
```

L'archive `cbd_relax_theme.zip` sera créée dans le dossier racine.

## 📦 Ce qui est inclus dans l'archive

L'archive contient uniquement les fichiers essentiels pour Shopify :

- ✅ `assets/` - CSS, JS, images, polices
- ✅ `config/` - Configuration du thème (settings_schema.json)
- ✅ `layout/` - Layouts (theme.liquid)
- ✅ `locales/` - Traductions (fr.json)
- ✅ `sections/` - Sections réutilisables
- ✅ `snippets/` - Composants réutilisables
- ✅ `templates/` - Templates de pages
- ✅ `config.yml` - Configuration du thème

## 🗑️ Ce qui est exclu

Les fichiers suivants sont automatiquement exclus :

- ❌ `preview/` - Fichiers de prévisualisation HTML (développement local)
- ❌ `data/` - Fichiers JS de données (développement local)
- ❌ `node_modules/` - Dépendances npm
- ❌ `*.md` - Documentation
- ❌ `*.sh` - Scripts shell
- ❌ `server.js`, `package.json` - Fichiers de développement
- ❌ `*.zip`, `*.tar.gz` - Anciennes archives
- ❌ `.DS_Store`, `Thumbs.db` - Fichiers système

## 📊 Résultats

Après optimisation, l'archive fait généralement :
- **Taille**: ~48K (0.04 MB)
- **Limite Shopify**: 50 MB
- **Espace restant**: ~49.95 MB

## 🔄 Upload sur Shopify

1. **Créer l'archive optimisée** :
   ```bash
   ./optimize-theme.sh
   ```

2. **Uploader sur Shopify** :
   - Aller dans votre boutique Shopify
   - Navigation : `Boutique en ligne` > `Thèmes`
   - Cliquer sur `Ajouter un thème` > `Téléverser un fichier`
   - Sélectionner `cbd_relax_theme.zip`
   - Attendre la fin de l'upload

3. **Activer le thème** :
   - Une fois uploadé, cliquer sur `Personnaliser` pour configurer le thème
   - Ou `Publier` pour l'activer directement

## 🛠️ Optimisations automatiques

Le script effectue automatiquement :

1. **Nettoyage** : Suppression des fichiers temporaires et caches
2. **Minification basique** : Suppression des commentaires et espaces inutiles dans CSS/JS
3. **Compression** : Création d'une archive ZIP optimisée

## 📝 Fichier .shopifyignore

Le fichier `.shopifyignore` est utilisé par Shopify CLI pour exclure automatiquement les fichiers inutiles lors de l'upload via `shopify theme push`.

## ⚠️ Notes importantes

- **Images** : Les images dans `assets/` sont incluses telles quelles. Pour réduire davantage la taille, optimisez les images avant l'upload.
- **Polices** : Les polices dans `assets/fonts/` sont incluses. Supprimez les polices non utilisées si nécessaire.
- **CSS/JS** : Une minification basique est effectuée. Pour une optimisation maximale, utilisez des outils comme `cssnano` ou `terser`.

## 🔍 Vérification de l'archive

Pour vérifier le contenu de l'archive :

```bash
unzip -l cbd_relax_theme.zip
```

Pour extraire et vérifier :

```bash
unzip cbd_relax_theme.zip -d test_theme
ls -la test_theme/
```

