// Produits Combo - Combinaisons de produits CBD avec accessoires
// Ces produits sont des packs prêts à l'emploi

const { generateProducts } = require('./products');
const { getAllAccessories } = require('./accessories');

// Générer les produits combo
function generateComboProducts() {
  const allProducts = generateProducts();
  const allAccessories = getAllAccessories();
  
  const combos = [];
  let id = 300; // ID de départ pour les combos

  // Combo Fleur + Grinder + Papers
  const fleurProduct = allProducts.find(p => p.category === 'fleurs');
  const grinder = allAccessories.find(a => a.subcategory === 'grinders' && a.id === 201);
  const papers = allAccessories.find(a => a.subcategory === 'papers' && a.id === 211);
  
  if (fleurProduct && grinder && papers) {
    combos.push({
      id: id++,
      slug: 'combo-fleur-grinder-papers',
      title: 'Combo Fleur + Grinder + Papers',
      type: 'Combo Premium',
      category: 'combos',
      subcategory: 'fleurs-combo',
      description: 'Pack complet pour profiter de vos fleurs CBD : 5g de fleur premium + grinder métal 4 étages + papers OCB premium. Tout ce qu\'il faut pour une expérience optimale.',
      cbd: fleurProduct.cbd,
      thc: 0.2,
      price: Math.round((fleurProduct.price * 5 / 3) + grinder.price + papers.price) - 500, // Réduction de 5€
      compare_at_price: Math.round((fleurProduct.price * 5 / 3) + grinder.price + papers.price),
      image: fleurProduct.image,
      available: true,
      tags: ['COMBO', 'FLEUR', 'GRINDER', 'PAPERS'],
      properties: ['COMPLET', 'ÉCONOMIQUE'],
      colors: {
        primary: '#7CB342',
        secondary: '#9BBF8A',
        accent: '#FF6B35',
        bg: '#FFF5E6'
      },
      includedProducts: [
        { name: fleurProduct.title, quantity: '5g', type: 'fleur' },
        { name: grinder.title, quantity: '1', type: 'accessoire' },
        { name: papers.title, quantity: '1', type: 'accessoire' }
      ],
      savings: 5.00
    });
  }

  // Combo Résine + Pipe + Grinder
  const resineProduct = allProducts.find(p => p.category === 'resines');
  const pipe = allAccessories.find(a => a.subcategory === 'pipes' && a.id === 204);
  const grinderCompact = allAccessories.find(a => a.subcategory === 'grinders' && a.id === 202);
  
  if (resineProduct && pipe && grinderCompact) {
    combos.push({
      id: id++,
      slug: 'combo-resine-pipe-grinder',
      title: 'Combo Résine + Pipe + Grinder',
      type: 'Combo Résine',
      category: 'combos',
      subcategory: 'resines-combo',
      description: 'Pack complet pour vos résines CBD : 3g de résine premium + pipe verre soufflé + grinder compact. Parfait pour une consommation élégante.',
      cbd: resineProduct.cbd,
      thc: 0.2,
      price: Math.round((resineProduct.price * 3 / 3) + pipe.price + grinderCompact.price) - 300,
      compare_at_price: Math.round((resineProduct.price * 3 / 3) + pipe.price + grinderCompact.price),
      image: resineProduct.image,
      available: true,
      tags: ['COMBO', 'RÉSINE', 'PIPE', 'GRINDER'],
      properties: ['ÉLÉGANT', 'COMPLET'],
      colors: {
        primary: '#6C2514',
        secondary: '#D44F1A',
        accent: '#EA9A2A',
        bg: '#F5E6E0'
      },
      includedProducts: [
        { name: resineProduct.title, quantity: '3g', type: 'resine' },
        { name: pipe.title, quantity: '1', type: 'accessoire' },
        { name: grinderCompact.title, quantity: '1', type: 'accessoire' }
      ],
      savings: 3.00
    });
  }

  // Combo Huile + Balance + Stash Box
  const huileProduct = allProducts.find(p => p.category === 'huiles' && p.cbd === 10);
  const balance = allAccessories.find(a => a.subcategory === 'scales' && a.id === 216);
  const stashBox = allAccessories.find(a => a.subcategory === 'storage' && a.id === 215);
  
  if (huileProduct && balance && stashBox) {
    combos.push({
      id: id++,
      slug: 'combo-huile-balance-stash',
      title: 'Combo Huile + Balance + Stash Box',
      type: 'Combo Huile',
      category: 'combos',
      subcategory: 'huiles-combo',
      description: 'Pack complet pour vos huiles CBD : huile 10% + balance digitale précision + stash box métal hermétique. Parfait pour un dosage précis et une conservation optimale.',
      cbd: huileProduct.cbd,
      thc: 0.2,
      price: Math.round(huileProduct.price + balance.price + stashBox.price) - 500,
      compare_at_price: Math.round(huileProduct.price + balance.price + stashBox.price),
      image: huileProduct.image,
      available: true,
      tags: ['COMBO', 'HUILE', 'BALANCE', 'STORAGE'],
      properties: ['PRÉCIS', 'CONSERVATION'],
      colors: {
        primary: '#095E80',
        secondary: '#00BFFF',
        accent: '#EA9A2A',
        bg: '#E8F4F8'
      },
      includedProducts: [
        { name: huileProduct.title, quantity: '1', type: 'huile' },
        { name: balance.title, quantity: '1', type: 'accessoire' },
        { name: stashBox.title, quantity: '1', type: 'accessoire' }
      ],
      savings: 5.00
    });
  }

  // Combo Vape + Kit Nettoyage + Stash Box
  const vapeProduct = allProducts.find(p => p.category === 'vapes');
  const kitNettoyage = allAccessories.find(a => a.subcategory === 'cleaning' && a.id === 217);
  const stashBoxBois = allAccessories.find(a => a.subcategory === 'storage' && a.id === 214);
  
  if (vapeProduct && kitNettoyage && stashBoxBois) {
    combos.push({
      id: id++,
      slug: 'combo-vape-nettoyage-stash',
      title: 'Combo Vape + Kit Nettoyage + Stash Box',
      type: 'Combo Vape',
      category: 'combos',
      subcategory: 'vapes-combo',
      description: 'Pack complet pour la vape : vape CBD + kit de nettoyage complet + stash box bois premium. Tout pour une vape propre et organisée.',
      cbd: vapeProduct.cbd,
      thc: 0.2,
      price: Math.round(vapeProduct.price + kitNettoyage.price + stashBoxBois.price) - 600,
      compare_at_price: Math.round(vapeProduct.price + kitNettoyage.price + stashBoxBois.price),
      image: vapeProduct.image,
      available: true,
      tags: ['COMBO', 'VAPE', 'NETTOYAGE', 'STORAGE'],
      properties: ['PROPRE', 'ORGANISÉ'],
      colors: {
        primary: '#095E80',
        secondary: '#00BFFF',
        accent: '#FFD700',
        bg: '#E8F4F8'
      },
      includedProducts: [
        { name: vapeProduct.title, quantity: '1', type: 'vape' },
        { name: kitNettoyage.title, quantity: '1', type: 'accessoire' },
        { name: stashBoxBois.title, quantity: '1', type: 'accessoire' }
      ],
      savings: 6.00
    });
  }

  // Combo Bong + Grinder + Papers + Filtres
  const bong = allAccessories.find(a => a.subcategory === 'bongs' && a.id === 209);
  const papersRaw = allAccessories.find(a => a.subcategory === 'papers' && a.id === 212);
  const filtres = allAccessories.find(a => a.subcategory === 'filtres' && a.id === 213);
  
  if (bong && grinder && papersRaw && filtres) {
    combos.push({
      id: id++,
      slug: 'combo-bong-complet',
      title: 'Combo Bong Complet',
      type: 'Combo Bong',
      category: 'combos',
      subcategory: 'bongs-combo',
      description: 'Pack bong complet : bong verre 30cm + grinder métal 4 étages + papers RAW organic + filtres charbon actif. Tout pour une fumée douce et filtrée.',
      cbd: 0,
      thc: 0.2,
      price: Math.round(bong.price + grinder.price + papersRaw.price + filtres.price) - 800,
      compare_at_price: Math.round(bong.price + grinder.price + papersRaw.price + filtres.price),
      image: bong.image,
      available: true,
      tags: ['COMBO', 'BONG', 'COMPLET', 'FILTRATION'],
      properties: ['DOUX', 'FILTRÉ'],
      colors: {
        primary: '#095E80',
        secondary: '#00BFFF',
        accent: '#ADD8E6',
        bg: '#E8F4F8'
      },
      includedProducts: [
        { name: bong.title, quantity: '1', type: 'accessoire' },
        { name: grinder.title, quantity: '1', type: 'accessoire' },
        { name: papersRaw.title, quantity: '1', type: 'accessoire' },
        { name: filtres.title, quantity: '1', type: 'accessoire' }
      ],
      savings: 8.00
    });
  }

  // Combo Vaporisateur + Fleur + Kit Nettoyage
  const vaporisateur = allAccessories.find(a => a.subcategory === 'vaporisateurs' && a.id === 207);
  const alcool = allAccessories.find(a => a.subcategory === 'cleaning' && a.id === 218);
  
  if (vaporisateur && fleurProduct && alcool) {
    combos.push({
      id: id++,
      slug: 'combo-vaporisateur-fleur-nettoyage',
      title: 'Combo Vaporisateur + Fleur + Nettoyage',
      type: 'Combo Vaporisation',
      category: 'combos',
      subcategory: 'vaporisation-combo',
      description: 'Pack vaporisation premium : vaporisateur portable + 10g de fleur CBD + alcool isopropylique. Parfait pour une consommation saine et propre.',
      cbd: fleurProduct.cbd,
      thc: 0.2,
      price: Math.round(vaporisateur.price + (fleurProduct.price * 10 / 3) + alcool.price) - 1500,
      compare_at_price: Math.round(vaporisateur.price + (fleurProduct.price * 10 / 3) + alcool.price),
      image: vaporisateur.image,
      available: true,
      tags: ['COMBO', 'VAPORISATEUR', 'FLEUR', 'SAIN'],
      properties: ['SAIN', 'PREMIUM'],
      colors: {
        primary: '#095E80',
        secondary: '#00BFFF',
        accent: '#FFD700',
        bg: '#E8F4F8'
      },
      includedProducts: [
        { name: vaporisateur.title, quantity: '1', type: 'accessoire' },
        { name: fleurProduct.title, quantity: '10g', type: 'fleur' },
        { name: alcool.title, quantity: '1', type: 'accessoire' }
      ],
      savings: 15.00
    });
  }

  // Combo Rolling Complet
  const rouleuse = allAccessories.find(a => a.subcategory === 'rolling' && a.id === 219);
  const tips = allAccessories.find(a => a.subcategory === 'rolling' && a.id === 220);
  
  if (rouleuse && papersRaw && tips && grinderCompact) {
    combos.push({
      id: id++,
      slug: 'combo-rolling-complet',
      title: 'Combo Rolling Complet',
      type: 'Combo Rolling',
      category: 'combos',
      subcategory: 'rolling-combo',
      description: 'Pack rolling complet : rouleuse automatique + papers RAW organic + tips filtres RAW + grinder compact. Tout pour rouler des joints parfaits.',
      cbd: 0,
      thc: 0.2,
      price: Math.round(rouleuse.price + papersRaw.price + tips.price + grinderCompact.price) - 300,
      compare_at_price: Math.round(rouleuse.price + papersRaw.price + tips.price + grinderCompact.price),
      image: rouleuse.image,
      available: true,
      tags: ['COMBO', 'ROLLING', 'COMPLET', 'AUTOMATIQUE'],
      properties: ['COMPLET', 'PRATIQUE'],
      colors: {
        primary: '#7CB342',
        secondary: '#9BBF8A',
        accent: '#2D5016',
        bg: '#F0F8F0'
      },
      includedProducts: [
        { name: rouleuse.title, quantity: '1', type: 'accessoire' },
        { name: papersRaw.title, quantity: '1', type: 'accessoire' },
        { name: tips.title, quantity: '1', type: 'accessoire' },
        { name: grinderCompact.title, quantity: '1', type: 'accessoire' }
      ],
      savings: 3.00
    });
  }

  // Combo Fleur + Résine + Grinder + Papers
  if (fleurProduct && resineProduct && grinder && papersRaw) {
    combos.push({
      id: id++,
      slug: 'combo-fleur-resine-accessoires',
      title: 'Combo Fleur + Résine + Accessoires',
      type: 'Combo Mix',
      category: 'combos',
      subcategory: 'mix-combo',
      description: 'Pack mix premium : 5g de fleur CBD + 3g de résine CBD + grinder métal + papers RAW. Parfait pour varier les plaisirs.',
      cbd: Math.max(fleurProduct.cbd, resineProduct.cbd),
      thc: 0.2,
      price: Math.round((fleurProduct.price * 5 / 3) + (resineProduct.price * 3 / 3) + grinder.price + papersRaw.price) - 800,
      compare_at_price: Math.round((fleurProduct.price * 5 / 3) + (resineProduct.price * 3 / 3) + grinder.price + papersRaw.price),
      image: fleurProduct.image,
      available: true,
      tags: ['COMBO', 'MIX', 'FLEUR', 'RÉSINE'],
      properties: ['VARIÉ', 'PREMIUM'],
      colors: {
        primary: '#7CB342',
        secondary: '#6C2514',
        accent: '#EA9A2A',
        bg: '#FFF5E6'
      },
      includedProducts: [
        { name: fleurProduct.title, quantity: '5g', type: 'fleur' },
        { name: resineProduct.title, quantity: '3g', type: 'resine' },
        { name: grinder.title, quantity: '1', type: 'accessoire' },
        { name: papersRaw.title, quantity: '1', type: 'accessoire' }
      ],
      savings: 8.00
    });
  }

  // Combo Huile + Bonbons + Balance
  const bonbonProduct = allProducts.find(p => p.category === 'bonbons');
  
  if (huileProduct && bonbonProduct && balance) {
    combos.push({
      id: id++,
      slug: 'combo-huile-bonbons-balance',
      title: 'Combo Huile + Bonbons + Balance',
      type: 'Combo Bien-Être',
      category: 'combos',
      subcategory: 'bienetre-combo',
      description: 'Pack bien-être complet : huile CBD 10% + bonbons CBD + balance digitale. Parfait pour un dosage précis et une consommation variée.',
      cbd: huileProduct.cbd,
      thc: 0.2,
      price: Math.round(huileProduct.price + bonbonProduct.price + balance.price) - 500,
      compare_at_price: Math.round(huileProduct.price + bonbonProduct.price + balance.price),
      image: huileProduct.image,
      available: true,
      tags: ['COMBO', 'BIEN-ÊTRE', 'HUILE', 'BONBONS'],
      properties: ['VARIÉ', 'PRÉCIS'],
      colors: {
        primary: '#FF6347',
        secondary: '#FFD700',
        accent: '#095E80',
        bg: '#FFF5E6'
      },
      includedProducts: [
        { name: huileProduct.title, quantity: '1', type: 'huile' },
        { name: bonbonProduct.title, quantity: '1', type: 'bonbon' },
        { name: balance.title, quantity: '1', type: 'accessoire' }
      ],
      savings: 5.00
    });
  }

  // Combo Pipe + Résine + Grinder
  if (pipe && resineProduct && grinderCompact) {
    combos.push({
      id: id++,
      slug: 'combo-pipe-resine-grinder',
      title: 'Combo Pipe + Résine + Grinder',
      type: 'Combo Pipe',
      category: 'combos',
      subcategory: 'pipe-combo',
      description: 'Pack pipe élégant : pipe verre soufflé + 5g de résine CBD + grinder compact. Parfait pour une consommation discrète et élégante.',
      cbd: resineProduct.cbd,
      thc: 0.2,
      price: Math.round(pipe.price + (resineProduct.price * 5 / 3) + grinderCompact.price) - 400,
      compare_at_price: Math.round(pipe.price + (resineProduct.price * 5 / 3) + grinderCompact.price),
      image: pipe.image,
      available: true,
      tags: ['COMBO', 'PIPE', 'RÉSINE', 'ÉLÉGANT'],
      properties: ['ÉLÉGANT', 'DISCRET'],
      colors: {
        primary: '#095E80',
        secondary: '#00BFFF',
        accent: '#EA9A2A',
        bg: '#E8F4F8'
      },
      includedProducts: [
        { name: pipe.title, quantity: '1', type: 'accessoire' },
        { name: resineProduct.title, quantity: '5g', type: 'resine' },
        { name: grinderCompact.title, quantity: '1', type: 'accessoire' }
      ],
      savings: 4.00
    });
  }

  return combos;
}

// Fonction pour obtenir tous les combos
function getAllComboProducts() {
  return generateComboProducts();
}

// Fonction pour obtenir un combo par slug
function getComboBySlug(slug) {
  return generateComboProducts().find(combo => combo.slug === slug);
}

// Fonction pour obtenir les combos par sous-catégorie
function getCombosBySubcategory(subcategory) {
  return generateComboProducts().filter(combo => combo.subcategory === subcategory);
}

// Export pour Node.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    generateComboProducts,
    getAllComboProducts,
    getComboBySlug,
    getCombosBySubcategory
  };
}

