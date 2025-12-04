# Configuration GitHub pour Shopify CLI

## 🚀 Étapes pour pousser sur GitHub

### 1. Créer un dépôt sur GitHub

1. Allez sur [GitHub.com](https://github.com)
2. Cliquez sur le bouton **"+"** en haut à droite > **"New repository"**
3. Remplissez les informations :
   - **Repository name** : `cbd-relax-shopify-theme` (ou le nom de votre choix)
   - **Description** : "Thème Shopify premium pour CBD Relax"
   - **Visibilité** : Privé ou Public (selon vos préférences)
   - **NE PAS** cocher "Initialize with README" (le projet existe déjà)
4. Cliquez sur **"Create repository"**

### 2. Ajouter le remote GitHub

Une fois le dépôt créé, GitHub vous donnera une URL. Utilisez-la dans cette commande :

```bash
cd /Users/eliasseddiki/cbd_relax

# Remplacez YOUR_USERNAME par votre nom d'utilisateur GitHub
git remote add origin https://github.com/YOUR_USERNAME/cbd-relax-shopify-theme.git

# Ou si vous utilisez SSH :
# git remote add origin git@github.com:YOUR_USERNAME/cbd-relax-shopify-theme.git
```

### 3. Pousser le code sur GitHub

```bash
# Pousser la branche master
git push -u origin master

# Si vous avez une erreur de branche, essayez :
# git push -u origin main
```

### 4. Vérifier

```bash
git remote -v
```

Vous devriez voir votre remote GitHub configuré.

## 🔧 Utiliser Shopify CLI avec GitHub

Une fois le code sur GitHub, vous pouvez :

### Option 1 : Cloner et développer localement

```bash
# Cloner le dépôt
git clone https://github.com/YOUR_USERNAME/cbd-relax-shopify-theme.git
cd cbd-relax-shopify-theme

# Se connecter à Shopify
shopify auth login

# Lancer le serveur de développement
shopify theme dev
```

### Option 2 : Utiliser directement depuis GitHub

Shopify CLI peut aussi travailler directement avec un dépôt Git :

```bash
shopify theme dev --store=YOUR_STORE_NAME
```

## 📋 Commandes Git utiles

```bash
# Voir l'état
git status

# Ajouter des fichiers
git add .

# Créer un commit
git commit -m "Description des changements"

# Pousser sur GitHub
git push origin master

# Récupérer les dernières modifications
git pull origin master
```

## 🔐 Authentification GitHub

Si vous utilisez HTTPS, GitHub vous demandera vos identifiants :
- **Username** : Votre nom d'utilisateur GitHub
- **Password** : Utilisez un **Personal Access Token** (pas votre mot de passe)

Pour créer un token :
1. GitHub > Settings > Developer settings > Personal access tokens > Tokens (classic)
2. Generate new token
3. Sélectionnez les permissions : `repo`
4. Copiez le token et utilisez-le comme mot de passe

## ✅ Vérification finale

Après le push, vérifiez sur GitHub que tous les fichiers sont présents :
- ✅ `assets/`
- ✅ `config/`
- ✅ `layout/`
- ✅ `sections/`
- ✅ `snippets/`
- ✅ `templates/`
- ✅ `config.yml`
- ✅ `README.md`

