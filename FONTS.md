# Police Graphik - Instructions

## Configuration actuelle

Le site est configuré pour utiliser la police **Graphik** avec **Inter** comme alternative gratuite (très similaire).

## Option 1 : Utiliser Inter (Gratuit - Déjà configuré)

Inter est déjà chargé depuis Google Fonts et sera utilisé automatiquement si Graphik n'est pas disponible. C'est une excellente alternative gratuite très similaire à Graphik.

## Option 2 : Utiliser Graphik (Commercial)

Si vous avez une licence Graphik, placez les fichiers de police dans `/assets/fonts/` :

```
assets/fonts/
├── Graphik-Regular.woff2
├── Graphik-Regular.woff
├── Graphik-Medium.woff2
├── Graphik-Medium.woff
├── Graphik-Semibold.woff2
├── Graphik-Semibold.woff
├── Graphik-Bold.woff2
└── Graphik-Bold.woff
```

### Formats requis :
- **WOFF2** (recommandé pour les navigateurs modernes)
- **WOFF** (fallback pour compatibilité)

### Où obtenir Graphik :
- Site officiel : https://commercialtype.com/catalog/graphik
- Licence requise pour usage commercial

## Option 3 : Utiliser une alternative gratuite

Si vous préférez une alternative gratuite similaire à Graphik :

1. **Inter** (déjà configuré) - Très similaire, moderne
2. **Work Sans** - Alternative gratuite sur Google Fonts
3. **Manrope** - Alternative gratuite sur Google Fonts

## Vérification

Pour vérifier quelle police est utilisée :
1. Ouvrez http://localhost:3000
2. Ouvrez les DevTools (F12)
3. Inspectez un élément texte
4. Vérifiez dans l'onglet "Computed" quelle police est appliquée

## Note

Actuellement, **Inter** sera utilisée automatiquement car c'est une alternative gratuite très similaire à Graphik. Si vous ajoutez les fichiers Graphik dans `/assets/fonts/`, ils seront automatiquement utilisés à la place.

