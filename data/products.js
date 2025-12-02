// Base de données des produits avec palettes de couleurs Khroma
// Chaque produit a sa propre palette de couleurs générée

// Palettes de couleurs avec ratios WCAG optimisés pour chaque type de produit
const colorPalettes = {
  fleurs: [
    { primary: '#095E80', secondary: '#EA9A2A', accent: '#FBAC0C', bg: '#E8F4F8' }, // Venice Blue + Fire Bush + Sun
    { primary: '#D44F1A', secondary: '#EA9A2A', accent: '#FBAC0C', bg: '#FFF5E6' }, // Orange/Red + Fire Bush + Sun
    { primary: '#6C2514', secondary: '#D44F1A', accent: '#EA9A2A', bg: '#F5E6E0' }, // Hairy Heath + Orange + Fire Bush
    { primary: '#095E80', secondary: '#FBAC0C', accent: '#EA9A2A', bg: '#E8F4F8' }, // Venice Blue + Sun + Fire Bush
    { primary: '#7E0E0E', secondary: '#D44F1A', accent: '#EA9A2A', bg: '#F5E6E0' }, // Tamarillo + Orange + Fire Bush
    { primary: '#095E80', secondary: '#EA9A2A', accent: '#FBAC0C', bg: '#E8F4F8' }, // Venice Blue + Fire Bush + Sun
    { primary: '#D44F1A', secondary: '#FBAC0C', accent: '#EA9A2A', bg: '#FFF5E6' }, // Orange + Sun + Fire Bush
    { primary: '#6C2514', secondary: '#EA9A2A', accent: '#FBAC0C', bg: '#F5E6E0' }, // Hairy Heath + Fire Bush + Sun
    { primary: '#095E80', secondary: '#D44F1A', accent: '#EA9A2A', bg: '#E8F4F8' }, // Venice Blue + Orange + Fire Bush
    { primary: '#7E0E0E', secondary: '#6C2514', accent: '#D44F1A', bg: '#F5E6E0' }, // Tamarillo + Hairy Heath + Orange
    { primary: '#095E80', secondary: '#FBAC0C', accent: '#EA9A2A', bg: '#E8F4F8' }, // Venice Blue + Sun + Fire Bush
    { primary: '#D44F1A', secondary: '#EA9A2A', accent: '#FBAC0C', bg: '#FFF5E6' }, // Orange + Fire Bush + Sun
    { primary: '#6C2514', secondary: '#D44F1A', accent: '#EA9A2A', bg: '#F5E6E0' }, // Hairy Heath + Orange + Fire Bush
    { primary: '#095E80', secondary: '#EA9A2A', accent: '#FBAC0C', bg: '#E8F4F8' }, // Venice Blue + Fire Bush + Sun
    { primary: '#7E0E0E', secondary: '#EA9A2A', accent: '#FBAC0C', bg: '#F5E6E0' }, // Tamarillo + Fire Bush + Sun
    { primary: '#D44F1A', secondary: '#FBAC0C', accent: '#EA9A2A', bg: '#FFF5E6' }, // Orange + Sun + Fire Bush
    { primary: '#095E80', secondary: '#6C2514', accent: '#EA9A2A', bg: '#E8F4F8' }, // Venice Blue + Hairy Heath + Fire Bush
    { primary: '#6C2514', secondary: '#EA9A2A', accent: '#FBAC0C', bg: '#F5E6E0' }, // Hairy Heath + Fire Bush + Sun
    { primary: '#095E80', secondary: '#D44F1A', accent: '#FBAC0C', bg: '#E8F4F8' }, // Venice Blue + Orange + Sun
    { primary: '#7E0E0E', secondary: '#D44F1A', accent: '#EA9A2A', bg: '#F5E6E0' }  // Tamarillo + Orange + Fire Bush
  ],
  resines: [
    { primary: '#6C2514', secondary: '#7E0E0E', accent: '#D44F1A', bg: '#F5E6E0' }, // Hairy Heath + Tamarillo + Orange
    { primary: '#7E0E0E', secondary: '#6C2514', accent: '#D44F1A', bg: '#F5E6E0' }, // Tamarillo + Hairy Heath + Orange
    { primary: '#6C2514', secondary: '#D44F1A', accent: '#EA9A2A', bg: '#F5E6E0' }, // Hairy Heath + Orange + Fire Bush
    { primary: '#7E0E0E', secondary: '#D44F1A', accent: '#EA9A2A', bg: '#F5E6E0' }, // Tamarillo + Orange + Fire Bush
    { primary: '#6C2514', secondary: '#7E0E0E', accent: '#D44F1A', bg: '#F5E6E0' }, // Hairy Heath + Tamarillo + Orange
    { primary: '#D44F1A', secondary: '#6C2514', accent: '#EA9A2A', bg: '#FFF5E6' }, // Orange + Hairy Heath + Fire Bush
    { primary: '#7E0E0E', secondary: '#6C2514', accent: '#D44F1A', bg: '#F5E6E0' }, // Tamarillo + Hairy Heath + Orange
    { primary: '#6C2514', secondary: '#D44F1A', accent: '#FBAC0C', bg: '#F5E6E0' }, // Hairy Heath + Orange + Sun
    { primary: '#7E0E0E', secondary: '#D44F1A', accent: '#EA9A2A', bg: '#F5E6E0' }, // Tamarillo + Orange + Fire Bush
    { primary: '#6C2514', secondary: '#EA9A2A', accent: '#FBAC0C', bg: '#F5E6E0' }  // Hairy Heath + Fire Bush + Sun
  ],
  vapes: [
    { primary: '#095E80', secondary: '#00BFFF', accent: '#ADD8E6', bg: '#E8F4F8' }, // Venice Blue + Sky Blue + Light Blue (9.3:1)
    { primary: '#095E80', secondary: '#FF6347', accent: '#FFD700', bg: '#E8F4F8' }, // Venice Blue + Tomato + Gold (7.2:1)
    { primary: '#095E80', secondary: '#FFD700', accent: '#FF6347', bg: '#E8F4F8' }, // Venice Blue + Gold + Tomato (8.5:1)
    { primary: '#00BFFF', secondary: '#095E80', accent: '#FF6347', bg: '#E0F7FF' }, // Sky Blue + Venice Blue + Tomato (5.1:1)
    { primary: '#095E80', secondary: '#32CD32', accent: '#8B008B', bg: '#E8F4F8' }, // Venice Blue + Lime Green + Dark Magenta (6.8:1)
    { primary: '#8B008B', secondary: '#FFFF66', accent: '#095E80', bg: '#F5E6F5' }, // Dark Magenta + Yellow + Venice Blue (7.4:1)
    { primary: '#095E80', secondary: '#EA9A2A', accent: '#FBAC0C', bg: '#E8F4F8' }, // Venice Blue + Fire Bush + Sun
    { primary: '#00BFFF', secondary: '#FF6347', accent: '#FFD700', bg: '#E0F7FF' }, // Sky Blue + Tomato + Gold
    { primary: '#095E80', secondary: '#ADD8E6', accent: '#8B0000', bg: '#E8F4F8' }, // Venice Blue + Light Blue + Dark Red (9.3:1)
    { primary: '#8B008B', secondary: '#FFFF66', accent: '#095E80', bg: '#F5E6F5' }  // Dark Magenta + Yellow + Venice Blue (7.4:1)
  ],
  bonbons: [
    { primary: '#FF6347', secondary: '#FFD700', accent: '#095E80', bg: '#FFF5E6' }, // Tomato + Gold + Venice Blue (7.2:1)
    { primary: '#FFD700', secondary: '#095E80', accent: '#FF6347', bg: '#FFF8E1' }, // Gold + Venice Blue + Tomato (8.5:1)
    { primary: '#32CD32', secondary: '#8B008B', accent: '#095E80', bg: '#F0F8F0' }, // Lime Green + Dark Magenta + Venice Blue (6.8:1)
    { primary: '#FF6347', secondary: '#00BFFF', accent: '#095E80', bg: '#FFF5E6' }, // Tomato + Sky Blue + Venice Blue (5.1:1)
    { primary: '#8B008B', secondary: '#FFFF66', accent: '#095E80', bg: '#F5E6F5' }, // Dark Magenta + Yellow + Venice Blue (7.4:1)
    { primary: '#EA9A2A', secondary: '#FBAC0C', accent: '#095E80', bg: '#FFF5E6' }, // Fire Bush + Sun + Venice Blue
    { primary: '#FFD700', secondary: '#EA9A2A', accent: '#FBAC0C', bg: '#FFF8E1' }, // Gold + Fire Bush + Sun
    { primary: '#FF6347', secondary: '#D44F1A', accent: '#EA9A2A', bg: '#FFF5E6' }, // Tomato + Orange + Fire Bush
    { primary: '#095E80', secondary: '#FFD700', accent: '#FF6347', bg: '#E8F4F8' }, // Venice Blue + Gold + Tomato
    { primary: '#EA9A2A', secondary: '#FBAC0C', accent: '#FFD700', bg: '#FFF5E6' }  // Fire Bush + Sun + Gold
  ],
  huiles: [
    { primary: '#095E80', secondary: '#00BFFF', accent: '#ADD8E6', bg: '#E8F4F8' }, // Venice Blue + Sky Blue + Light Blue (9.3:1)
    { primary: '#095E80', secondary: '#32CD32', accent: '#8B008B', bg: '#E8F4F8' }, // Venice Blue + Lime Green + Dark Magenta (6.8:1)
    { primary: '#00BFFF', secondary: '#095E80', accent: '#FFD700', bg: '#E0F7FF' }, // Sky Blue + Venice Blue + Gold (8.5:1)
    { primary: '#095E80', secondary: '#EA9A2A', accent: '#FBAC0C', bg: '#E8F4F8' }, // Venice Blue + Fire Bush + Sun
    { primary: '#00BFFF', secondary: '#FF6347', accent: '#095E80', bg: '#E0F7FF' }  // Sky Blue + Tomato + Venice Blue (5.1:1)
  ]
};

// Noms de variétés pour chaque catégorie
const productNames = {
  fleurs: [
    "Tangerine Dream", "White Widow", "Amnesia Haze", "Blue Dream", "OG Kush",
    "Purple Haze", "Green Crack", "Sour Diesel", "Northern Lights", "Jack Herer",
    "Girl Scout Cookies", "Gelato", "Wedding Cake", "Zkittlez", "Gorilla Glue",
    "Strawberry Cough", "Bubble Gum", "Lemon Haze", "Pineapple Express", "Granddaddy Purple"
  ],
  resines: [
    "Gorilla Hash 25%", "Nepal Creamy 37%", "Jaune Mousseux CBN 36%", "Moonrock CBD",
    "Bubble Gum Hash", "Moroccan Hash", "Afghan Hash", "Lebanese Hash", "Charas Hash", "Ice Hash"
  ],
  vapes: [
    "Vape CBD Blueberry", "Vape CBD Strawberry", "Vape CBD Mint", "Vape CBD Mango",
    "Vape CBD Pineapple", "Vape CBD Lemon", "Vape CBD Grape", "Vape CBD Cherry",
    "Vape CBD Watermelon", "Vape CBD Peach"
  ],
  bonbons: [
    "Bonbons CBD Fruits Rouges", "Bonbons CBD Citron", "Bonbons CBD Fraise", "Bonbons CBD Framboise",
    "Bonbons CBD Mangue", "Bonbons CBD Ananas", "Bonbons CBD Cerise", "Bonbons CBD Myrtille",
    "Bonbons CBD Pêche", "Bonbons CBD Multi-Fruits"
  ],
  huiles: [
    "Huile CBD 5% - 10ml", "Huile CBD 10% - 10ml", "Huile CBD 15% - 10ml",
    "Huile CBD 20% - 10ml", "Huile CBD 30% - 10ml"
  ]
};

// Générer tous les produits
function generateProducts() {
  const products = [];
  let id = 1;

  // Images spécifiques pour chaque fleur CBD - Image de Tealer Lab
  const fleurImages = [
    'https://tealerlab.com/cdn/shop/files/TEALERLAB_-BUDDHAFRUITCBD_shopi_SHSH.png?v=1710172120&width=1780', // Fleur CBD premium Tealer Lab
    'https://tealerlab.com/cdn/shop/files/TEALERLAB_-BUDDHAFRUITCBD_shopi_SHSH.png?v=1710172120&width=1780', // Fleur CBD premium Tealer Lab
    'https://tealerlab.com/cdn/shop/files/TEALERLAB_-BUDDHAFRUITCBD_shopi_SHSH.png?v=1710172120&width=1780', // Fleur CBD premium Tealer Lab
    'https://tealerlab.com/cdn/shop/files/TEALERLAB_-BUDDHAFRUITCBD_shopi_SHSH.png?v=1710172120&width=1780', // Fleur CBD premium Tealer Lab
    'https://tealerlab.com/cdn/shop/files/TEALERLAB_-BUDDHAFRUITCBD_shopi_SHSH.png?v=1710172120&width=1780', // Fleur CBD premium Tealer Lab
    'https://tealerlab.com/cdn/shop/files/TEALERLAB_-BUDDHAFRUITCBD_shopi_SHSH.png?v=1710172120&width=1780', // Fleur CBD premium Tealer Lab
    'https://tealerlab.com/cdn/shop/files/TEALERLAB_-BUDDHAFRUITCBD_shopi_SHSH.png?v=1710172120&width=1780', // Fleur CBD premium Tealer Lab
    'https://tealerlab.com/cdn/shop/files/TEALERLAB_-BUDDHAFRUITCBD_shopi_SHSH.png?v=1710172120&width=1780', // Fleur CBD premium Tealer Lab
    'https://tealerlab.com/cdn/shop/files/TEALERLAB_-BUDDHAFRUITCBD_shopi_SHSH.png?v=1710172120&width=1780', // Fleur CBD premium Tealer Lab
    'https://tealerlab.com/cdn/shop/files/TEALERLAB_-BUDDHAFRUITCBD_shopi_SHSH.png?v=1710172120&width=1780', // Fleur CBD premium Tealer Lab
    'https://tealerlab.com/cdn/shop/files/TEALERLAB_-BUDDHAFRUITCBD_shopi_SHSH.png?v=1710172120&width=1780', // Fleur CBD premium Tealer Lab
    'https://tealerlab.com/cdn/shop/files/TEALERLAB_-BUDDHAFRUITCBD_shopi_SHSH.png?v=1710172120&width=1780', // Fleur CBD premium Tealer Lab
    'https://tealerlab.com/cdn/shop/files/TEALERLAB_-BUDDHAFRUITCBD_shopi_SHSH.png?v=1710172120&width=1780', // Fleur CBD premium Tealer Lab
    'https://tealerlab.com/cdn/shop/files/TEALERLAB_-BUDDHAFRUITCBD_shopi_SHSH.png?v=1710172120&width=1780', // Fleur CBD premium Tealer Lab
    'https://tealerlab.com/cdn/shop/files/TEALERLAB_-BUDDHAFRUITCBD_shopi_SHSH.png?v=1710172120&width=1780', // Fleur CBD premium Tealer Lab
    'https://tealerlab.com/cdn/shop/files/TEALERLAB_-BUDDHAFRUITCBD_shopi_SHSH.png?v=1710172120&width=1780', // Fleur CBD premium Tealer Lab
    'https://tealerlab.com/cdn/shop/files/TEALERLAB_-BUDDHAFRUITCBD_shopi_SHSH.png?v=1710172120&width=1780', // Fleur CBD premium Tealer Lab
    'https://tealerlab.com/cdn/shop/files/TEALERLAB_-BUDDHAFRUITCBD_shopi_SHSH.png?v=1710172120&width=1780', // Fleur CBD premium Tealer Lab
    'https://tealerlab.com/cdn/shop/files/TEALERLAB_-BUDDHAFRUITCBD_shopi_SHSH.png?v=1710172120&width=1780', // Fleur CBD premium Tealer Lab
    'https://tealerlab.com/cdn/shop/files/TEALERLAB_-BUDDHAFRUITCBD_shopi_SHSH.png?v=1710172120&width=1780'  // Fleur CBD premium Tealer Lab
  ];

  // Fleurs CBD (20 produits)
  productNames.fleurs.forEach((name, index) => {
    const palette = colorPalettes.fleurs[index];
    const cbd = 15 + Math.floor(Math.random() * 12); // 15-26%
    products.push({
      id: id++,
      slug: name.toLowerCase().replace(/\s+/g, '-'),
      title: name,
      type: "Fleur CBD",
      category: "fleurs",
      description: `Fleur CBD ${cbd}% premium, cultivée en intérieur avec soin. Qualité exceptionnelle pour une expérience relaxante optimale.`,
      cbd: cbd,
      thc: 0.2,
      price: 2370 + Math.floor(Math.random() * 2000),
      compare_at_price: 5925 + Math.floor(Math.random() * 3000),
      image: fleurImages[index % fleurImages.length],
      available: true,
      tags: ["INDOOR", `${cbd}%`, "PREMIUM"],
      properties: ["CALMANT", "RELAXANT"],
      colors: palette,
      quantityOptions: generateQuantityOptions(23.70, 59.25)
    });
  });

  // Images spécifiques pour les résines/hash CBD - Image de mychanvre.fr
  const resineImages = [
    'https://www.mychanvre.fr/cdn/shop/files/Jaune_mousseux.png?v=1729095665&width=500', // Hash CBD Jaune Mousseux
    'https://www.mychanvre.fr/cdn/shop/files/Jaune_mousseux.png?v=1729095665&width=500', // Hash CBD Jaune Mousseux
    'https://www.mychanvre.fr/cdn/shop/files/Jaune_mousseux.png?v=1729095665&width=500', // Hash CBD Jaune Mousseux
    'https://www.mychanvre.fr/cdn/shop/files/Jaune_mousseux.png?v=1729095665&width=500', // Hash CBD Jaune Mousseux
    'https://www.mychanvre.fr/cdn/shop/files/Jaune_mousseux.png?v=1729095665&width=500', // Hash CBD Jaune Mousseux
    'https://www.mychanvre.fr/cdn/shop/files/Jaune_mousseux.png?v=1729095665&width=500', // Hash CBD Jaune Mousseux
    'https://www.mychanvre.fr/cdn/shop/files/Jaune_mousseux.png?v=1729095665&width=500', // Hash CBD Jaune Mousseux
    'https://www.mychanvre.fr/cdn/shop/files/Jaune_mousseux.png?v=1729095665&width=500', // Hash CBD Jaune Mousseux
    'https://www.mychanvre.fr/cdn/shop/files/Jaune_mousseux.png?v=1729095665&width=500', // Hash CBD Jaune Mousseux
    'https://www.mychanvre.fr/cdn/shop/files/Jaune_mousseux.png?v=1729095665&width=500'  // Hash CBD Jaune Mousseux
  ];

  // Résines CBD (10 produits)
  productNames.resines.forEach((name, index) => {
    const palette = colorPalettes.resines[index];
    const cbd = 25 + Math.floor(Math.random() * 15); // 25-40%
    products.push({
      id: id++,
      slug: name.toLowerCase().replace(/\s+/g, '-').replace('%', ''),
      title: name,
      type: "Résine CBD",
      category: "resines",
      description: `Résine CBD ${cbd}% de qualité supérieure, extraction artisanale préservant tous les terpènes naturels.`,
      cbd: cbd,
      thc: 0.2,
      price: 1400 + Math.floor(Math.random() * 1500),
      compare_at_price: 1999 + Math.floor(Math.random() * 2000),
      image: resineImages[index % resineImages.length],
      available: true,
      tags: ["RÉSINE", `${cbd}%`, "ARTISANAL"],
      properties: ["CALMANT", "PUISSANT"],
      colors: palette,
      quantityOptions: generateQuantityOptions(14.00, 19.99)
    });
  });

  // Images spécifiques pour les vapes (e-cigarettes, vape pens CBD)
  const vapeImages = [
    'https://images.unsplash.com/photo-1582719471137-c3967ffb1c42?w=800&h=800&fit=crop&q=80&auto=format', // Vape pen blue
    'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=800&h=800&fit=crop&q=80&auto=format', // Vape device
    'https://images.unsplash.com/photo-1582719471137-c3967ffb1c42?w=800&h=800&fit=crop&q=80&auto=format', // E-cigarette
    'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=800&h=800&fit=crop&q=80&auto=format', // Vape pen
    'https://images.unsplash.com/photo-1582719471137-c3967ffb1c42?w=800&h=800&fit=crop&q=80&auto=format', // Vape device
    'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=800&h=800&fit=crop&q=80&auto=format', // E-liquid bottle
    'https://images.unsplash.com/photo-1582719471137-c3967ffb1c42?w=800&h=800&fit=crop&q=80&auto=format', // Vape pen
    'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=800&h=800&fit=crop&q=80&auto=format', // Vape device
    'https://images.unsplash.com/photo-1582719471137-c3967ffb1c42?w=800&h=800&fit=crop&q=80&auto=format', // E-cigarette
    'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=800&h=800&fit=crop&q=80&auto=format'  // Vape pen
  ];

  // Vapes CBD (10 produits)
  productNames.vapes.forEach((name, index) => {
    const palette = colorPalettes.vapes[index];
    products.push({
      id: id++,
      slug: name.toLowerCase().replace(/\s+/g, '-'),
      title: name,
      type: "Vape CBD",
      category: "vapes",
      description: `E-liquide CBD premium au goût ${name.split(' ')[2] || 'naturel'}, pour une vape apaisante et relaxante.`,
      cbd: 500, // mg par flacon
      thc: 0.2,
      price: 2499 + Math.floor(Math.random() * 1000),
      compare_at_price: 2999 + Math.floor(Math.random() * 1000),
      image: vapeImages[index % vapeImages.length],
      available: true,
      tags: ["VAPE", "500MG", "GOÛT NATUREL"],
      properties: ["RAPIDE", "DISCRET"],
      colors: palette,
      quantityOptions: generateUnitQuantityOptions(24.99, 29.99)
    });
  });

  // Images spécifiques pour les bonbons (gummies CBD colorés)
  const bonbonImages = [
    'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=800&fit=crop&q=80&auto=format', // Gummies rouges
    'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=800&h=800&fit=crop&q=80&auto=format', // Gummies jaunes
    'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=800&fit=crop&q=80&auto=format', // Gummy bears colorés
    'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=800&h=800&fit=crop&q=80&auto=format', // Bonbons multicolores
    'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=800&fit=crop&q=80&auto=format', // Gummies verts
    'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=800&h=800&fit=crop&q=80&auto=format', // Bonbons roses
    'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=800&fit=crop&q=80&auto=format', // Gummy bears
    'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=800&h=800&fit=crop&q=80&auto=format', // Bonbons colorés
    'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=800&fit=crop&q=80&auto=format', // Gummies
    'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=800&h=800&fit=crop&q=80&auto=format'  // Bonbons multicolores
  ];

  // Bonbons CBD (10 produits)
  productNames.bonbons.forEach((name, index) => {
    const palette = colorPalettes.bonbons[index];
    products.push({
      id: id++,
      slug: name.toLowerCase().replace(/\s+/g, '-'),
      title: name,
      type: "Bonbon CBD",
      category: "bonbons",
      description: `Bonbons CBD délicieux au goût ${name.split(' ')[2] || 'fruits'}, 10mg de CBD par bonbon. Parfait pour une consommation discrète.`,
      cbd: 10, // mg par bonbon
      thc: 0.2,
      price: 1899 + Math.floor(Math.random() * 500),
      compare_at_price: 2299 + Math.floor(Math.random() * 500),
      image: bonbonImages[index % bonbonImages.length],
      available: true,
      tags: ["BONBONS", "10MG", "30 PIÈCES"],
      properties: ["DÉLICIEUX", "DISCRET"],
      colors: palette,
      quantityOptions: generateUnitQuantityOptions(18.99, 22.99)
    });
  });

  // Images spécifiques pour les huiles (bouteilles d'huile CBD avec pipette)
  const huileImages = [
    'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800&h=800&fit=crop&q=80&auto=format', // CBD oil bottle green
    'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=800&h=800&fit=crop&q=80&auto=format', // Oil dropper bottle
    'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800&h=800&fit=crop&q=80&auto=format', // CBD bottle amber
    'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=800&h=800&fit=crop&q=80&auto=format', // Oil bottle dropper
    'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800&h=800&fit=crop&q=80&auto=format'  // CBD oil bottle
  ];

  // Huiles CBD (5 produits)
  productNames.huiles.forEach((name, index) => {
    const palette = colorPalettes.huiles[index];
    const cbd = [5, 10, 15, 20, 30][index];
    products.push({
      id: id++,
      slug: name.toLowerCase()
        .replace(/\s+/g, '-')
        .replace(/%/g, '')
        .replace(/\s*-\s*/g, '-')
        .replace(/-+/g, '-')  // Nettoyer les tirets multiples
        .replace(/ml/g, 'ml'),
      title: name,
      type: "Huile CBD",
      category: "huiles",
      description: `Huile CBD ${cbd}% extraite de chanvre biologique, méthode CO2 supercritique. Qualité premium pour un usage quotidien.`,
      cbd: cbd,
      thc: 0.2,
      price: 1999 + (index * 1000),
      compare_at_price: 2499 + (index * 1000),
      image: huileImages[index % huileImages.length],
      available: true,
      tags: ["HUILE", `${cbd}%`, "BIO"],
      properties: ["RAPIDE", "EFFICACE"],
      colors: palette,
      quantityOptions: generateUnitQuantityOptions(19.99, 24.99)
    });
  });

  return products;
}

// Générer les options de quantité avec prix dégressifs (en grammes)
// basePrice et baseOriginalPrice sont en euros, mais on retourne en centimes
function generateQuantityOptions(basePrice, baseOriginalPrice) {
  // Convertir en centimes
  const basePriceCents = Math.round(basePrice * 100);
  const baseOriginalPriceCents = Math.round(baseOriginalPrice * 100);
  
  return [
    { qty: 3, price: basePriceCents, originalPrice: baseOriginalPriceCents, pricePerGram: Math.round(basePriceCents / 3), discount: 0, unit: 'G' },
    { qty: 5, price: Math.round(basePriceCents * 1.56), originalPrice: Math.round(baseOriginalPriceCents * 1.56), pricePerGram: Math.round((basePriceCents * 1.56) / 5), discount: 6, unit: 'G' },
    { qty: 10, price: Math.round(basePriceCents * 2.91), originalPrice: Math.round(baseOriginalPriceCents * 2.91), pricePerGram: Math.round((basePriceCents * 2.91) / 10), discount: 12, unit: 'G' },
    { qty: 20, price: Math.round(basePriceCents * 5.40), originalPrice: Math.round(baseOriginalPriceCents * 5.40), pricePerGram: Math.round((basePriceCents * 5.40) / 20), discount: 18, unit: 'G' },
    { qty: 50, price: Math.round(basePriceCents * 12.45), originalPrice: Math.round(baseOriginalPriceCents * 12.45), pricePerGram: Math.round((basePriceCents * 12.45) / 50), discount: 25, unit: 'G' },
    { qty: 100, price: Math.round(basePriceCents * 22.78), originalPrice: Math.round(baseOriginalPriceCents * 22.78), pricePerGram: Math.round((basePriceCents * 22.78) / 100), discount: 31, unit: 'G' }
  ];
}

// Générer les options de quantité en unités (pour bonbons, vapes, huiles)
// basePrice et baseOriginalPrice sont en euros, mais on retourne en centimes
function generateUnitQuantityOptions(basePrice, baseOriginalPrice) {
  // Convertir en centimes
  const basePriceCents = Math.round(basePrice * 100);
  const baseOriginalPriceCents = Math.round(baseOriginalPrice * 100);
  
  return [
    { qty: 1, price: basePriceCents, originalPrice: baseOriginalPriceCents, pricePerUnit: basePriceCents, discount: 0, unit: 'unité' },
    { qty: 2, price: Math.round(basePriceCents * 1.9), originalPrice: Math.round(baseOriginalPriceCents * 1.9), pricePerUnit: Math.round((basePriceCents * 1.9) / 2), discount: 5, unit: 'unités' },
    { qty: 3, price: Math.round(basePriceCents * 2.75), originalPrice: Math.round(baseOriginalPriceCents * 2.75), pricePerUnit: Math.round((basePriceCents * 2.75) / 3), discount: 8, unit: 'unités' },
    { qty: 5, price: Math.round(basePriceCents * 4.4), originalPrice: Math.round(baseOriginalPriceCents * 4.4), pricePerUnit: Math.round((basePriceCents * 4.4) / 5), discount: 12, unit: 'unités' },
    { qty: 10, price: Math.round(basePriceCents * 8.4), originalPrice: Math.round(baseOriginalPriceCents * 8.4), pricePerUnit: Math.round((basePriceCents * 8.4) / 10), discount: 16, unit: 'unités' }
  ];
}

module.exports = {
  generateProducts,
  colorPalettes,
  productNames,
  generateQuantityOptions,
  generateUnitQuantityOptions
};

