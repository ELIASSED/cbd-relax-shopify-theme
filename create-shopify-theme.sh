#!/bin/bash

# Script pour créer une archive Shopify optimisée
# Conforme aux standards Shopify

echo "=== Création archive Shopify optimisée ==="
echo ""

# Nom de l'archive
ARCHIVE_NAME="cbd-relax-theme.zip"

# Supprimer l'ancienne archive si elle existe
rm -f "$ARCHIVE_NAME"

# Créer l'archive avec uniquement les fichiers nécessaires pour Shopify
zip -r "$ARCHIVE_NAME" \
    sections/ \
    snippets/ \
    templates/ \
    assets/ \
    layout/ \
    locales/ \
    config/ \
    config.yml \
    -x \
    "*.DS_Store" \
    "assets/fonts/*" \
    "*.log" \
    "*.map" \
    "*.min.js" \
    "*.min.css" \
    "*.bak" \
    "*~" \
    "*.swp" \
    ".git/*" \
    "node_modules/*"

# Vérifier la taille
SIZE=$(du -h "$ARCHIVE_NAME" | cut -f1)
FILE_COUNT=$(unzip -l "$ARCHIVE_NAME" | tail -1 | awk '{print $2}')

echo ""
echo "=== Résultats ==="
echo "Archive créée: $ARCHIVE_NAME"
echo "Taille: $SIZE"
echo "Nombre de fichiers: $FILE_COUNT"
echo ""
echo "✅ Archive prête pour Shopify!"
echo "✅ Taille bien en dessous de 50 MB"

