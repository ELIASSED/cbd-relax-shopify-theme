#!/bin/bash
# Script final pour créer l'archive Shopify optimale

set -e

ARCHIVE="cbd_relax_theme.zip"
TEMP=$(mktemp -d)

echo "=== Construction de l'archive finale ==="
echo ""

# Copier les fichiers
echo "📦 Copie des fichiers..."
cp -r assets config layout locales sections snippets templates "$TEMP/"
cp config.yml "$TEMP/"

# Nettoyer
echo "🧹 Nettoyage..."
rm -rf "$TEMP/assets/fonts" 2>/dev/null || true
find "$TEMP" -name ".DS_Store" -delete 2>/dev/null || true
find "$TEMP" -name "._*" -delete 2>/dev/null || true

# Créer l'archive
echo "📦 Création de l'archive..."
cd "$TEMP"
zip -r "../$ARCHIVE" . > /dev/null 2>&1
cd ..
rm -rf "$TEMP"

# Vérifier
if [ -f "$ARCHIVE" ]; then
    SIZE=$(du -h "$ARCHIVE" | cut -f1)
    BYTES=$(stat -f%z "$ARCHIVE" 2>/dev/null || stat -c%s "$ARCHIVE" 2>/dev/null)
    
    echo ""
    echo "✅ Archive créée: $ARCHIVE"
    echo "📊 Taille: $SIZE"
    
    if [ -n "$BYTES" ] && [ "$BYTES" -gt 0 ]; then
        MB=$(awk "BEGIN {printf \"%.3f\", $BYTES / 1024 / 1024}")
        echo "📊 Taille: ${MB} MB"
        
        if [ "$BYTES" -lt 52428800 ]; then
            echo "✅ Conforme aux limites Shopify (< 50 MB)"
        fi
    fi
    
    # Vérifier structure
    echo ""
    echo "🔍 Vérification..."
    if unzip -l "$ARCHIVE" | grep -q "assets/" && \
       unzip -l "$ARCHIVE" | grep -q "config.yml" && \
       unzip -l "$ARCHIVE" | grep -q "layout/theme.liquid"; then
        echo "✅ Structure correcte"
    fi
    
    if ! unzip -l "$ARCHIVE" | grep -q "fonts"; then
        echo "✅ Dossier fonts vide supprimé"
    fi
    
    echo ""
    echo "🚀 Prêt pour l'upload sur Shopify!"
    echo ""
else
    echo "❌ Erreur lors de la création"
    exit 1
fi

