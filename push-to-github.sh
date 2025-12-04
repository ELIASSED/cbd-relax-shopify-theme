#!/bin/bash
# Script pour pousser le projet sur GitHub

set -e

echo "=== Push vers GitHub ==="
echo ""

# Vérifier si un remote existe
if git remote | grep -q origin; then
    echo "✅ Remote 'origin' trouvé"
    git remote -v
    echo ""
    echo "Pour pousser sur GitHub, exécutez:"
    echo "  git push -u origin master"
    echo ""
    echo "Ou si votre branche principale est 'main':"
    echo "  git push -u origin main"
else
    echo "❌ Aucun remote GitHub configuré"
    echo ""
    echo "Pour configurer GitHub:"
    echo ""
    echo "1. Créez un dépôt sur GitHub.com"
    echo "2. Ajoutez le remote avec:"
    echo "   git remote add origin https://github.com/VOTRE_USERNAME/cbd-relax-shopify-theme.git"
    echo ""
    echo "3. Puis poussez avec:"
    echo "   git push -u origin master"
    echo ""
    echo "📖 Voir SETUP_GITHUB.md pour les instructions détaillées"
fi

echo ""
echo "=== État actuel ==="
git status --short | head -10

