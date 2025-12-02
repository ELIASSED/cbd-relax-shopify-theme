const express = require('express');
const path = require('path');
const { generateProducts } = require('./data/products');
const { getAllStarterPacks, getStarterPackBySlug } = require('./data/starter-packs');
const { getAllAccessories, getAccessoriesBySubcategory, getAccessoryBySlug } = require('./data/accessories');
const { getAllComboProducts, getComboBySlug } = require('./data/combo-products');
const app = express();
const PORT = 3000;

// Générer tous les produits au démarrage
const allProducts = generateProducts();

// Servir les fichiers statiques
app.use('/assets', express.static(path.join(__dirname, 'assets')));
app.use('/sections', express.static(path.join(__dirname, 'sections')));
app.use('/snippets', express.static(path.join(__dirname, 'snippets')));
app.use('/js', express.static(path.join(__dirname, 'preview', 'js')));

// Parser JSON
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Route principale - Page d'accueil
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'preview', 'index.html'));
});

// Route pour les autres pages
app.get('/product', (req, res) => {
  res.sendFile(path.join(__dirname, 'preview', 'product.html'));
});

// Route pour produits spécifiques
app.get('/products/:slug', (req, res) => {
  // Pour l'instant, on retourne la même page produit
  // Plus tard, on pourra charger différents produits selon le slug
  res.sendFile(path.join(__dirname, 'preview', 'product.html'));
});

app.get('/collection', (req, res) => {
  res.sendFile(path.join(__dirname, 'preview', 'collection.html'));
});

app.get('/cart', (req, res) => {
  res.sendFile(path.join(__dirname, 'preview', 'cart.html'));
});

// Routes pour les catégories
app.get('/fleurs', (req, res) => {
  res.sendFile(path.join(__dirname, 'preview', 'fleurs.html'));
});
app.get('/fleurs-cbd', (req, res) => {
  res.sendFile(path.join(__dirname, 'preview', 'fleurs.html'));
});
app.get('/fleurs-cbd-plus', (req, res) => {
  res.sendFile(path.join(__dirname, 'preview', 'fleurs.html'));
});

app.get('/huiles', (req, res) => {
  res.sendFile(path.join(__dirname, 'preview', 'huiles.html'));
});
app.get('/concentres', (req, res) => {
  res.sendFile(path.join(__dirname, 'preview', 'huiles.html'));
});

app.get('/resines', (req, res) => {
  res.sendFile(path.join(__dirname, 'preview', 'resines.html'));
});
app.get('/resines-cbd', (req, res) => {
  res.sendFile(path.join(__dirname, 'preview', 'resines.html'));
});
app.get('/resines-cbd-plus', (req, res) => {
  res.sendFile(path.join(__dirname, 'preview', 'resines.html'));
});

app.get('/tisanes', (req, res) => {
  res.sendFile(path.join(__dirname, 'preview', 'collection.html'));
});
app.get('/gummies', (req, res) => {
  res.sendFile(path.join(__dirname, 'preview', 'collection.html'));
});
app.get('/substituts-tabac', (req, res) => {
  res.sendFile(path.join(__dirname, 'preview', 'collection.html'));
});
app.get('/pre-rolls', (req, res) => {
  res.sendFile(path.join(__dirname, 'preview', 'collection.html'));
});
app.get('/starter-pack', (req, res) => {
  res.sendFile(path.join(__dirname, 'preview', 'starter-pack.html'));
});

// API pour les starter packs
app.get('/api/starter-packs', (req, res) => {
  res.json(getAllStarterPacks());
});

app.get('/api/starter-packs/:slug', (req, res) => {
  const pack = getStarterPackBySlug(req.params.slug);
  if (pack) {
    res.json(pack);
  } else {
    res.status(404).json({ error: 'Starter pack not found' });
  }
});
app.get('/accessoires', (req, res) => {
  res.sendFile(path.join(__dirname, 'preview', 'accessoires.html'));
});

app.get('/combos', (req, res) => {
  res.sendFile(path.join(__dirname, 'preview', 'combos.html'));
});

// API pour les combos
app.get('/api/combos', (req, res) => {
  res.json(getAllComboProducts());
});

app.get('/api/combos/:slug', (req, res) => {
  const combo = getComboBySlug(req.params.slug);
  if (combo) {
    res.json(combo);
  } else {
    res.status(404).json({ error: 'Combo not found' });
  }
});

// API pour tous les accessoires
app.get('/api/accessories', (req, res) => {
  const subcategory = req.query.subcategory;
  let accessories = getAllAccessories();
  
  if (subcategory) {
    accessories = getAccessoriesBySubcategory(subcategory);
  }
  
  res.json(accessories);
});

// API pour un accessoire spécifique
app.get('/api/accessories/:slug', (req, res) => {
  const accessory = getAccessoryBySlug(req.params.slug);
  if (accessory) {
    res.json(accessory);
  } else {
    res.status(404).json({ error: 'Accessory not found' });
  }
});

// API pour les accessoires par sous-catégorie
app.get('/api/accessories/category/:subcategory', (req, res) => {
  const accessories = getAccessoriesBySubcategory(req.params.subcategory);
  res.json(accessories);
});

app.get('/nouvelle-molecule', (req, res) => {
  res.sendFile(path.join(__dirname, 'preview', 'nouvelle-molecule.html'));
});

app.get('/blog', (req, res) => {
  res.sendFile(path.join(__dirname, 'preview', 'blog.html'));
});

app.get('/account', (req, res) => {
  res.sendFile(path.join(__dirname, 'preview', 'account.html'));
});

app.get('/checkout', (req, res) => {
  res.sendFile(path.join(__dirname, 'preview', 'checkout.html'));
});

app.get('/thank-you', (req, res) => {
  res.sendFile(path.join(__dirname, 'preview', 'thank-you.html'));
});

// API pour tous les produits (inclut les accessoires et combos)
app.get('/api/products', (req, res) => {
  const category = req.query.category;
  let products = [...allProducts, ...getAllAccessories(), ...getAllComboProducts()];
  
  if (category) {
    products = products.filter(p => p.category === category);
  }
  
  res.json(products);
});

// API pour un produit spécifique (inclut les accessoires et combos)
app.get('/api/products/:slug', (req, res) => {
  const slug = req.params.slug;
  let product = allProducts.find(p => p.slug === slug);
  
  if (!product) {
    product = getAccessoryBySlug(slug);
  }
  
  if (!product) {
    product = getComboBySlug(slug);
  }
  
  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ error: 'Product not found' });
  }
});

// API pour les produits par catégorie (inclut les accessoires et combos)
app.get('/api/categories/:category', (req, res) => {
  const category = req.params.category;
  let products = [];
  
  if (category === 'accessoires') {
    products = getAllAccessories();
  } else if (category === 'combos') {
    products = getAllComboProducts();
  } else {
    products = allProducts.filter(p => p.category === category);
  }
  
  res.json(products);
});

// API pour les produits similaires (même catégorie)
app.get('/api/products/:slug/related', (req, res) => {
  const product = allProducts.find(p => p.slug === req.params.slug);
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  
  // Produits de la même catégorie (exclure le produit actuel)
  let related = allProducts.filter(p => 
    p.category === product.category && p.id !== product.id
  );
  
  // Si moins de 4, ajouter d'autres produits
  if (related.length < 4) {
    const others = allProducts
      .filter(p => p.id !== product.id && p.category !== product.category)
      .slice(0, 4 - related.length);
    related = [...related, ...others];
  }
  
  res.json(related.slice(0, 4));
});

// Démarrer le serveur avec gestion d'erreur pour le port occupé
const server = app.listen(PORT, () => {
  console.log(`
╔══════════════════════════════════════════════════════════════╗
║     🚀 Serveur de développement CBD Relax démarré ! 🚀      ║
╚══════════════════════════════════════════════════════════════╝

📍 Local:   http://localhost:${PORT}
📍 Network: http://0.0.0.0:${PORT}

✨ Le thème est accessible sur http://localhost:${PORT}
📱 Testez le responsive avec les outils de développement

Appuyez sur Ctrl+C pour arrêter le serveur
  `);
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`
❌ Erreur : Le port ${PORT} est déjà utilisé !

💡 Solutions :
   1. Arrêter le processus qui utilise le port :
      lsof -ti:${PORT} | xargs kill -9
   
   2. Ou modifier le port dans server.js (ligne 4)
    `);
    process.exit(1);
  } else {
    throw err;
  }
});

