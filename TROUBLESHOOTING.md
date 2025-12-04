# Guide de Dépannage - Upload Thème Shopify

## ✅ Vérifications préalables

### 1. Taille de l'archive
L'archive `cbd_relax_theme.zip` fait **47K (0.045 MB)**, ce qui est **bien en dessous** de la limite de 50 MB.

### 2. Structure de l'archive
L'archive contient tous les fichiers requis :
- ✅ `assets/` (CSS, JS)
- ✅ `config/` (settings_schema.json)
- ✅ `layout/` (theme.liquid)
- ✅ `locales/` (fr.json)
- ✅ `sections/` (toutes les sections)
- ✅ `snippets/` (tous les snippets)
- ✅ `templates/` (tous les templates)
- ✅ `config.yml`

### 3. Validité de l'archive
L'archive est valide et peut être extraite sans erreur.

## 🔍 Si Shopify dit "pas assez petit"

### Vérification 1: Vérifier le fichier uploadé
Assurez-vous d'uploader le bon fichier :
```bash
ls -lh cbd_relax_theme.zip
```
Le fichier doit faire environ **47K**.

### Vérification 2: Vérifier le navigateur
- Essayez avec un autre navigateur (Chrome, Firefox, Safari)
- Videz le cache du navigateur
- Essayez en navigation privée

### Vérification 3: Vérifier la connexion
- Assurez-vous d'avoir une connexion Internet stable
- Réessayez l'upload

### Vérification 4: Vérifier les permissions Shopify
- Assurez-vous d'avoir les permissions pour uploader des thèmes
- Vérifiez que vous êtes sur le bon compte Shopify

### Vérification 5: Message d'erreur exact
Quel est le message d'erreur exact affiché par Shopify ?
- "Fichier trop volumineux" ?
- "Format invalide" ?
- "Structure incorrecte" ?
- Autre message ?

## 🛠️ Solutions alternatives

### Solution 1: Utiliser Shopify CLI (Recommandé)
Au lieu d'uploader manuellement, utilisez Shopify CLI :

```bash
# Se connecter à Shopify
shopify auth login

# Push le thème directement
shopify theme push
```

Cette méthode évite les problèmes d'upload de fichier.

### Solution 2: Créer une nouvelle archive
Si l'archive semble corrompue, recréez-la :

```bash
./create-final-theme.sh
```

### Solution 3: Vérifier le contenu de l'archive
Extrayez et vérifiez le contenu :

```bash
unzip -l cbd_relax_theme.zip
```

Tous les fichiers doivent être listés.

### Solution 4: Upload par sections
Si l'upload complet échoue, vous pouvez uploader via Shopify CLI qui uploadera les fichiers individuellement :

```bash
shopify theme push --only sections
shopify theme push --only snippets
# etc.
```

## 📋 Checklist avant upload

- [ ] Archive créée avec `./create-final-theme.sh`
- [ ] Taille de l'archive < 50 MB (actuellement 47K ✅)
- [ ] Archive valide (testée avec `unzip -t`)
- [ ] Tous les dossiers requis présents
- [ ] `config.yml` présent à la racine
- [ ] Navigateur à jour
- [ ] Connexion Internet stable
- [ ] Permissions Shopify correctes

## 🆘 Si le problème persiste

1. **Capturez le message d'erreur exact** de Shopify
2. **Vérifiez les logs** dans la console du navigateur (F12)
3. **Essayez Shopify CLI** au lieu de l'upload manuel
4. **Contactez le support Shopify** avec :
   - Le message d'erreur exact
   - La taille de l'archive (47K)
   - La structure de l'archive

## 📞 Support

Si vous continuez à avoir des problèmes, fournissez :
- Le message d'erreur exact de Shopify
- La version de votre navigateur
- La taille exacte du fichier uploadé
- Une capture d'écran de l'erreur

