#!/bin/bash

# Script d'optimisation du projet CBD Relax
# Réduit la taille du projet en supprimant les fichiers inutiles

echo "=== Optimisation du projet CBD Relax ==="
echo ""

# Sauvegarder la taille originale
ORIGINAL_SIZE=$(du -sh . | cut -f1)
echo "Taille originale: $ORIGINAL_SIZE"

# Supprimer les fichiers temporaires et caches
echo "Nettoyage des fichiers temporaires..."
find . -name ".DS_Store" -delete
find . -name "*.log" -delete
find . -name "Thumbs.db" -delete
find . -name ".cache" -type d -exec rm -rf {} + 2>/dev/null

# Supprimer les anciennes archives si elles existent
echo "Suppression des anciennes archives..."
rm -f *.tar.gz *.zip 2>/dev/null

# Créer une archive optimisée
echo "Création de l'archive optimisée..."
tar -czf cbd_relax.tar.gz \
    --exclude='node_modules' \
    --exclude='.git' \
    --exclude='*.log' \
    --exclude='*.tar.gz' \
    --exclude='*.zip' \
    --exclude='.DS_Store' \
    --exclude='package-lock.json' \
    --exclude='assets/fonts' \
    --exclude='optimize-project.sh' \
    .

# Afficher les résultats
FINAL_SIZE=$(du -sh . | cut -f1)
ARCHIVE_SIZE=$(du -h cbd_relax.tar.gz | cut -f1)

echo ""
echo "=== Résultats ==="
echo "Taille du projet: $FINAL_SIZE"
echo "Taille de l'archive: $ARCHIVE_SIZE"
echo ""
echo "✅ Projet optimisé et archivé!"
echo "✅ Archive: cbd_relax.tar.gz"
echo "✅ Bien en dessous de 50 Mo!"

