#!/bin/bash

# Script de démarrage du serveur de développement Shopify

echo "🚀 Démarrage du serveur de développement Shopify..."
echo ""
echo "📋 Vérification des prérequis..."

# Vérifier si Shopify CLI est installé
if ! command -v shopify &> /dev/null; then
    echo "❌ Shopify CLI n'est pas installé"
    echo "Installez-le avec: npm install -g @shopify/cli @shopify/theme"
    exit 1
fi

echo "✅ Shopify CLI installé"

# Vérifier si on est dans le bon répertoire
if [ ! -f "config.yml" ]; then
    echo "❌ Fichier config.yml non trouvé. Êtes-vous dans le bon répertoire ?"
    exit 1
fi

echo "✅ Structure du thème valide"
echo ""
echo "🔐 Vérification de l'authentification..."

# Vérifier l'authentification
if ! shopify auth status &> /dev/null; then
    echo "⚠️  Vous n'êtes pas authentifié"
    echo "Lancez: shopify auth login"
    echo ""
    read -p "Voulez-vous vous connecter maintenant ? (o/n) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Oo]$ ]]; then
        shopify auth login
    else
        echo "❌ Authentification requise pour continuer"
        exit 1
    fi
fi

echo "✅ Authentifié"
echo ""
echo "🌐 Démarrage du serveur de développement..."
echo "Le thème sera accessible sur http://127.0.0.1:9292"
echo "Appuyez sur Ctrl+C pour arrêter"
echo ""

# Lancer le serveur
shopify theme dev

