#!/bin/bash
# Script pour créer une archive ZIP optimale pour Shopify
# Garantit une taille < 50 MB et un format ZIP standard

set -e

ARCHIVE="cbd_relax_theme.zip"
TEMP=$(mktemp -d)

echo "=== Création de l'archive ZIP pour Shopify ==="
echo ""

# Copier uniquement les fichiers nécessaires
echo "📦 Copie des fichiers essentiels..."
cp -r assets config layout locales sections snippets templates "$TEMP/" 2>/dev/null || true
cp config.yml "$TEMP/" 2>/dev/null || true

# Nettoyer
echo "🧹 Nettoyage..."
rm -rf "$TEMP/assets/fonts" 2>/dev/null || true
find "$TEMP" -name ".DS_Store" -delete 2>/dev/null || true
find "$TEMP" -name "._*" -delete 2>/dev/null || true
find "$TEMP" -name "*.log" -delete 2>/dev/null || true
find "$TEMP" -type d -name ".git" -exec rm -rf {} + 2>/dev/null || true

# Créer l'archive ZIP standard
echo "📦 Création de l'archive ZIP..."
cd "$TEMP"

# Utiliser zip avec options standard pour compatibilité maximale
zip -r "../$ARCHIVE" . \
    -x "*.DS_Store" \
    -x "*/.DS_Store" \
    -x "*/._*" \
    -x "*.log" \
    -x "Thumbs.db" \
    -x "*/.git/*" \
    > /dev/null 2>&1

cd ..
rm -rf "$TEMP"

# Vérifications
if [ ! -f "$ARCHIVE" ]; then
    echo "❌ Erreur: Archive non créée"
    exit 1
fi

# Statistiques
SIZE_BYTES=$(stat -f%z "$ARCHIVE" 2>/dev/null || stat -c%s "$ARCHIVE" 2>/dev/null || echo "0")
SIZE_MB=$(awk "BEGIN {printf \"%.3f\", $SIZE_BYTES / 1024 / 1024}")

# Taille décompressée
UNCOMPRESSED=$(unzip -l "$ARCHIVE" | awk '/^[[:space:]]*[0-9]/ {sum+=$1} END {print sum}')
UNCOMPRESSED_MB=$(awk "BEGIN {printf \"%.3f\", $UNCOMPRESSED / 1024 / 1024}")

echo ""
echo "=== ✅ Archive créée ==="
echo "📦 Fichier: $ARCHIVE"
echo ""
echo "📊 Taille compressée:"
echo "   - $SIZE_BYTES bytes"
echo "   - ${SIZE_MB} MB"
echo ""
echo "📊 Taille décompressée:"
echo "   - $UNCOMPRESSED bytes"
echo "   - ${UNCOMPRESSED_MB} MB"
echo ""

# Vérifier les limites
LIMIT_BYTES=52428800  # 50 MB
if [ "$SIZE_BYTES" -lt "$LIMIT_BYTES" ] && [ "$UNCOMPRESSED" -lt "$LIMIT_BYTES" ]; then
    echo "✅ Conforme aux limites Shopify (< 50 MB)"
    echo "   - Compressée: ${SIZE_MB} MB < 50 MB ✓"
    echo "   - Décompressée: ${UNCOMPRESSED_MB} MB < 50 MB ✓"
else
    echo "❌ Dépasse les limites Shopify!"
    if [ "$SIZE_BYTES" -ge "$LIMIT_BYTES" ]; then
        echo "   - Compressée: ${SIZE_MB} MB >= 50 MB"
    fi
    if [ "$UNCOMPRESSED" -ge "$LIMIT_BYTES" ]; then
        echo "   - Décompressée: ${UNCOMPRESSED_MB} MB >= 50 MB"
    fi
    exit 1
fi

# Vérifier le format
echo ""
echo "🔍 Vérification du format..."
if file "$ARCHIVE" | grep -q "Zip archive"; then
    echo "✅ Format ZIP valide"
else
    echo "❌ Format ZIP invalide"
    exit 1
fi

# Vérifier la structure
echo "🔍 Vérification de la structure..."
REQUIRED=("assets" "config" "layout" "sections" "snippets" "templates" "config.yml")
ALL_OK=true

for item in "${REQUIRED[@]}"; do
    if unzip -l "$ARCHIVE" | grep -q "$item"; then
        echo "   ✅ $item"
    else
        echo "   ❌ $item MANQUANT"
        ALL_OK=false
    fi
done

if [ "$ALL_OK" = true ]; then
    echo ""
    echo "✅ Structure complète et correcte"
    echo ""
    echo "🚀 Archive prête pour Shopify!"
    echo ""
    echo "📋 Pour uploader:"
    echo "   1. Ouvrez votre boutique Shopify"
    echo "   2. Allez dans: Boutique en ligne > Thèmes"
    echo "   3. Cliquez sur: Ajouter un thème > Téléverser un fichier"
    echo "   4. Sélectionnez: $ARCHIVE"
    echo ""
else
    echo ""
    echo "❌ Structure incomplète!"
    exit 1
fi

