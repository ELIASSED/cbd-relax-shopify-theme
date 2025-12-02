// Base de données des accessoires CBD Relax
// Grinders, pipes, vaporisateurs, bongs, papers, etc.

const accessories = [
  // GRINDERS
  {
    id: 201,
    slug: 'grinder-metal-4-etages',
    title: 'Grinder Métal 4 Étages',
    type: 'Grinder',
    category: 'accessoires',
    subcategory: 'grinders',
    description: 'Grinder métallique premium à 4 étages avec tamis. Parfait pour broyer vos fleurs CBD de manière homogène. Dents en aluminium anodisé, résistant et durable.',
    price: 2499,
    compare_at_price: 3499,
    image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=800&h=800&fit=crop&q=80&auto=format',
    available: true,
    tags: ['GRINDER', 'MÉTAL', '4 ÉTAGES', 'PREMIUM'],
    properties: ['RÉSISTANT', 'EFFICACE'],
    colors: {
      primary: '#6C2514',
      secondary: '#D44F1A',
      accent: '#EA9A2A',
      bg: '#F5E6E0'
    },
    specifications: {
      material: 'Aluminium anodisé',
      diameter: '50mm',
      capacity: '2-3g',
      pieces: 4
    }
  },
  {
    id: 202,
    slug: 'grinder-plastique-compact',
    title: 'Grinder Plastique Compact',
    type: 'Grinder',
    category: 'accessoires',
    subcategory: 'grinders',
    description: 'Grinder compact en plastique de qualité alimentaire. Léger et pratique, idéal pour les déplacements. Parfait pour débuter.',
    price: 899,
    compare_at_price: 1299,
    image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=800&h=800&fit=crop&q=80&auto=format',
    available: true,
    tags: ['GRINDER', 'PLASTIQUE', 'COMPACT', 'ÉCONOMIQUE'],
    properties: ['LÉGER', 'PRATIQUE'],
    colors: {
      primary: '#095E80',
      secondary: '#00BFFF',
      accent: '#ADD8E6',
      bg: '#E8F4F8'
    },
    specifications: {
      material: 'Plastique alimentaire',
      diameter: '40mm',
      capacity: '1-2g',
      pieces: 2
    }
  },
  {
    id: 203,
    slug: 'grinder-bois-artisanal',
    title: 'Grinder Bois Artisanal',
    type: 'Grinder',
    category: 'accessoires',
    subcategory: 'grinders',
    description: 'Grinder en bois massif artisanal, design unique et écologique. Chaque pièce est unique. Parfait pour les amateurs de produits naturels.',
    price: 1899,
    compare_at_price: 2499,
    image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=800&h=800&fit=crop&q=80&auto=format',
    available: true,
    tags: ['GRINDER', 'BOIS', 'ARTISANAL', 'ÉCOLOGIQUE'],
    properties: ['NATUREL', 'UNIQUE'],
    colors: {
      primary: '#6C2514',
      secondary: '#D44F1A',
      accent: '#EA9A2A',
      bg: '#F5E6E0'
    },
    specifications: {
      material: 'Bois massif',
      diameter: '45mm',
      capacity: '1.5-2g',
      pieces: 2
    }
  },

  // PIPES
  {
    id: 204,
    slug: 'pipe-verre-souffle',
    title: 'Pipe Verre Soufflé',
    type: 'Pipe',
    category: 'accessoires',
    subcategory: 'pipes',
    description: 'Pipe en verre borosilicate soufflé à la main. Design élégant et résistant à la chaleur. Facile à nettoyer et à utiliser.',
    price: 1999,
    compare_at_price: 2999,
    image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=800&h=800&fit=crop&q=80&auto=format',
    available: true,
    tags: ['PIPE', 'VERRE', 'SOUFFLÉ', 'ARTISANAL'],
    properties: ['ÉLÉGANT', 'RÉSISTANT'],
    colors: {
      primary: '#095E80',
      secondary: '#00BFFF',
      accent: '#ADD8E6',
      bg: '#E8F4F8'
    },
    specifications: {
      material: 'Verre borosilicate',
      length: '12cm',
      bowl: 'Moyen'
    }
  },
  {
    id: 205,
    slug: 'pipe-silicone-portable',
    title: 'Pipe Silicone Portable',
    type: 'Pipe',
    category: 'accessoires',
    subcategory: 'pipes',
    description: 'Pipe en silicone alimentaire, incassable et portable. Parfait pour les voyages. Design compact et coloré.',
    price: 1299,
    compare_at_price: 1799,
    image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=800&h=800&fit=crop&q=80&auto=format',
    available: true,
    tags: ['PIPE', 'SILICONE', 'PORTABLE', 'INCASABLE'],
    properties: ['RÉSISTANT', 'PRATIQUE'],
    colors: {
      primary: '#FF6347',
      secondary: '#FFD700',
      accent: '#095E80',
      bg: '#FFF5E6'
    },
    specifications: {
      material: 'Silicone alimentaire',
      length: '10cm',
      bowl: 'Petit'
    }
  },
  {
    id: 206,
    slug: 'pipe-bois-classique',
    title: 'Pipe Bois Classique',
    type: 'Pipe',
    category: 'accessoires',
    subcategory: 'pipes',
    description: 'Pipe en bois classique, style traditionnel. Confortable à tenir et agréable à utiliser. Design intemporel.',
    price: 1599,
    compare_at_price: 2199,
    image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=800&h=800&fit=crop&q=80&auto=format',
    available: true,
    tags: ['PIPE', 'BOIS', 'CLASSIQUE', 'TRADITIONNEL'],
    properties: ['CONFORTABLE', 'ÉLÉGANT'],
    colors: {
      primary: '#6C2514',
      secondary: '#D44F1A',
      accent: '#EA9A2A',
      bg: '#F5E6E0'
    },
    specifications: {
      material: 'Bois de cerisier',
      length: '15cm',
      bowl: 'Moyen'
    }
  },

  // VAPORISATEURS
  {
    id: 207,
    slug: 'vaporisateur-portable',
    title: 'Vaporisateur Portable',
    type: 'Vaporisateur',
    category: 'accessoires',
    subcategory: 'vaporisateurs',
    description: 'Vaporisateur portable rechargeable USB-C. Contrôle de température précis, chambre en céramique. Parfait pour une consommation saine.',
    price: 8999,
    compare_at_price: 11999,
    image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=800&h=800&fit=crop&q=80&auto=format',
    available: true,
    tags: ['VAPORISATEUR', 'PORTABLE', 'RECHARGEABLE', 'PRÉCIS'],
    properties: ['SAIN', 'MODERNE'],
    colors: {
      primary: '#095E80',
      secondary: '#00BFFF',
      accent: '#FFD700',
      bg: '#E8F4F8'
    },
    specifications: {
      material: 'Aluminium + Céramique',
      battery: '2500mAh',
      temperature: '160-220°C',
      charge: 'USB-C'
    }
  },
  {
    id: 208,
    slug: 'vaporisateur-stylo',
    title: 'Vaporisateur Stylo',
    type: 'Vaporisateur',
    category: 'accessoires',
    subcategory: 'vaporisateurs',
    description: 'Vaporisateur stylo compact et discret. Design élégant, facile à utiliser. Parfait pour une consommation discrète.',
    price: 4999,
    compare_at_price: 6999,
    image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=800&h=800&fit=crop&q=80&auto=format',
    available: true,
    tags: ['VAPORISATEUR', 'STYLO', 'DISCRET', 'COMPACT'],
    properties: ['DISCRET', 'PRATIQUE'],
    colors: {
      primary: '#8B008B',
      secondary: '#FFFF66',
      accent: '#095E80',
      bg: '#F5E6F5'
    },
    specifications: {
      material: 'Métal + Verre',
      battery: '1000mAh',
      temperature: '180-200°C',
      charge: 'USB-C'
    }
  },

  // BONGS
  {
    id: 209,
    slug: 'bong-verre-30cm',
    title: 'Bong Verre 30cm',
    type: 'Bong',
    category: 'accessoires',
    subcategory: 'bongs',
    description: 'Bong en verre borosilicate de 30cm avec percolateur. Filtration optimale pour une fumée douce et agréable.',
    price: 3999,
    compare_at_price: 5499,
    image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=800&h=800&fit=crop&q=80&auto=format',
    available: true,
    tags: ['BONG', 'VERRE', 'PERCOLATEUR', '30CM'],
    properties: ['FILTRATION', 'DOUX'],
    colors: {
      primary: '#095E80',
      secondary: '#00BFFF',
      accent: '#ADD8E6',
      bg: '#E8F4F8'
    },
    specifications: {
      material: 'Verre borosilicate',
      height: '30cm',
      percolator: 'Oui',
      bowl: '14mm'
    }
  },
  {
    id: 210,
    slug: 'bong-silicone-compact',
    title: 'Bong Silicone Compact',
    type: 'Bong',
    category: 'accessoires',
    subcategory: 'bongs',
    description: 'Bong en silicone incassable, compact et portable. Parfait pour les déplacements. Facile à nettoyer.',
    price: 2499,
    compare_at_price: 3499,
    image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=800&h=800&fit=crop&q=80&auto=format',
    available: true,
    tags: ['BONG', 'SILICONE', 'COMPACT', 'INCASABLE'],
    properties: ['RÉSISTANT', 'PORTABLE'],
    colors: {
      primary: '#FF6347',
      secondary: '#FFD700',
      accent: '#095E80',
      bg: '#FFF5E6'
    },
    specifications: {
      material: 'Silicone alimentaire',
      height: '20cm',
      percolator: 'Non',
      bowl: '14mm'
    }
  },

  // PAPERS & FILTRES
  {
    id: 211,
    slug: 'papers-ocb-premium',
    title: 'Papers OCB Premium',
    type: 'Papers',
    category: 'accessoires',
    subcategory: 'papers',
    description: 'Lot de 50 feuilles OCB Premium, ultra-fines et naturelles. Brûlent lentement et uniformément. Qualité française.',
    price: 299,
    compare_at_price: 499,
    image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=800&h=800&fit=crop&q=80&auto=format',
    available: true,
    tags: ['PAPERS', 'OCB', 'PREMIUM', '50 FEUILLES'],
    properties: ['ULTRA-FIN', 'NATUREL'],
    colors: {
      primary: '#6C2514',
      secondary: '#D44F1A',
      accent: '#EA9A2A',
      bg: '#F5E6E0'
    },
    specifications: {
      brand: 'OCB',
      quantity: 50,
      size: 'Standard',
      material: 'Papier naturel'
    }
  },
  {
    id: 212,
    slug: 'papers-raw-organic',
    title: 'Papers RAW Organic',
    type: 'Papers',
    category: 'accessoires',
    subcategory: 'papers',
    description: 'Lot de 50 feuilles RAW Organic, 100% chanvre naturel. Sans additifs, goût neutre. Le choix des puristes.',
    price: 399,
    compare_at_price: 599,
    image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=800&h=800&fit=crop&q=80&auto=format',
    available: true,
    tags: ['PAPERS', 'RAW', 'ORGANIC', 'CHANVRE'],
    properties: ['NATUREL', 'NEUTRE'],
    colors: {
      primary: '#7CB342',
      secondary: '#9BBF8A',
      accent: '#2D5016',
      bg: '#F0F8F0'
    },
    specifications: {
      brand: 'RAW',
      quantity: 50,
      size: 'Standard',
      material: 'Chanvre 100%'
    }
  },
  {
    id: 213,
    slug: 'filtres-actives-carbon',
    title: 'Filtres Actives Charbon',
    type: 'Filtres',
    category: 'accessoires',
    subcategory: 'filtres',
    description: 'Lot de 100 filtres actifs au charbon. Réduisent les impuretés et adoucissent la fumée. Compatibles avec tous les bongs.',
    price: 799,
    compare_at_price: 1199,
    image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=800&h=800&fit=crop&q=80&auto=format',
    available: true,
    tags: ['FILTRES', 'CHARBON', 'ACTIFS', '100 PIÈCES'],
    properties: ['FILTRATION', 'ADOUCISSANT'],
    colors: {
      primary: '#1A1A1A',
      secondary: '#4A4A4A',
      accent: '#EA9A2A',
      bg: '#F5F5F5'
    },
    specifications: {
      material: 'Charbon actif',
      quantity: 100,
      diameter: '14mm',
      compatibility: 'Universel'
    }
  },

  // STASH BOXES & STORAGE
  {
    id: 214,
    slug: 'stash-box-bois-premium',
    title: 'Stash Box Bois Premium',
    type: 'Stash Box',
    category: 'accessoires',
    subcategory: 'storage',
    description: 'Boîte de rangement en bois massif avec compartiments. Parfait pour organiser vos produits CBD. Design élégant et discret.',
    price: 2999,
    compare_at_price: 3999,
    image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=800&h=800&fit=crop&q=80&auto=format',
    available: true,
    tags: ['STASH BOX', 'BOIS', 'PREMIUM', 'ORGANISATION'],
    properties: ['ÉLÉGANT', 'DISCRET'],
    colors: {
      primary: '#6C2514',
      secondary: '#D44F1A',
      accent: '#EA9A2A',
      bg: '#F5E6E0'
    },
    specifications: {
      material: 'Bois massif',
      dimensions: '20x15x8cm',
      compartments: 3,
      lock: 'Non'
    }
  },
  {
    id: 215,
    slug: 'stash-box-metal-hermetique',
    title: 'Stash Box Métal Hermétique',
    type: 'Stash Box',
    category: 'accessoires',
    subcategory: 'storage',
    description: 'Boîte métallique hermétique avec joint d\'étanchéité. Protège vos produits de l\'humidité et de l\'air. Parfait pour la conservation.',
    price: 1999,
    compare_at_price: 2799,
    image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=800&h=800&fit=crop&q=80&auto=format',
    available: true,
    tags: ['STASH BOX', 'MÉTAL', 'HERMÉTIQUE', 'CONSERVATION'],
    properties: ['ÉTANCHE', 'PROTECTION'],
    colors: {
      primary: '#4A4A4A',
      secondary: '#6C6C6C',
      accent: '#EA9A2A',
      bg: '#F5F5F5'
    },
    specifications: {
      material: 'Aluminium',
      dimensions: '15x10x5cm',
      seal: 'Hermétique',
      capacity: '50g'
    }
  },

  // SCALES
  {
    id: 216,
    slug: 'balance-digitale-precision',
    title: 'Balance Digitale Précision',
    type: 'Balance',
    category: 'accessoires',
    subcategory: 'scales',
    description: 'Balance digitale précise jusqu\'à 0.01g. Parfaite pour peser vos produits CBD. Écran LCD rétroéclairé, pile incluse.',
    price: 1499,
    compare_at_price: 2199,
    image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=800&h=800&fit=crop&q=80&auto=format',
    available: true,
    tags: ['BALANCE', 'DIGITALE', 'PRÉCISION', '0.01G'],
    properties: ['PRÉCIS', 'PRATIQUE'],
    colors: {
      primary: '#095E80',
      secondary: '#00BFFF',
      accent: '#FFD700',
      bg: '#E8F4F8'
    },
    specifications: {
      precision: '0.01g',
      capacity: '200g',
      display: 'LCD rétroéclairé',
      battery: 'Pile incluse'
    }
  },

  // CLEANING & MAINTENANCE
  {
    id: 217,
    slug: 'kit-nettoyage-complet',
    title: 'Kit Nettoyage Complet',
    type: 'Kit Nettoyage',
    category: 'accessoires',
    subcategory: 'cleaning',
    description: 'Kit complet de nettoyage pour tous vos accessoires. Inclut brosses, alcool isopropylique et bâtonnets. Entretien facile.',
    price: 1299,
    compare_at_price: 1899,
    image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=800&h=800&fit=crop&q=80&auto=format',
    available: true,
    tags: ['NETTOYAGE', 'KIT', 'COMPLET', 'ENTRETIEN'],
    properties: ['COMPLET', 'EFFICACE'],
    colors: {
      primary: '#095E80',
      secondary: '#00BFFF',
      accent: '#EA9A2A',
      bg: '#E8F4F8'
    },
    specifications: {
      contents: 'Brosses + Alcool + Bâtonnets',
      compatibility: 'Universel',
      alcohol: '99% isopropylique'
    }
  },
  {
    id: 218,
    slug: 'alcool-isopropylique-99',
    title: 'Alcool Isopropylique 99%',
    type: 'Nettoyant',
    category: 'accessoires',
    subcategory: 'cleaning',
    description: 'Bouteille d\'alcool isopropylique 99% pour nettoyer vos accessoires. Efficace et rapide. 500ml.',
    price: 699,
    compare_at_price: 999,
    image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=800&h=800&fit=crop&q=80&auto=format',
    available: true,
    tags: ['ALCOOL', 'ISOPROPYLIQUE', '99%', 'NETTOYAGE'],
    properties: ['EFFICACE', 'RAPIDE'],
    colors: {
      primary: '#095E80',
      secondary: '#00BFFF',
      accent: '#ADD8E6',
      bg: '#E8F4F8'
    },
    specifications: {
      concentration: '99%',
      volume: '500ml',
      usage: 'Nettoyage accessoires'
    }
  },

  // ROLLING ACCESSORIES
  {
    id: 219,
    slug: 'rouleuse-automatique',
    title: 'Rouleuse Automatique',
    type: 'Rouleuse',
    category: 'accessoires',
    subcategory: 'rolling',
    description: 'Rouleuse automatique pour cigarettes et joints. Facile à utiliser, résultat parfait à chaque fois. Compatible papers standard.',
    price: 899,
    compare_at_price: 1299,
    image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=800&h=800&fit=crop&q=80&auto=format',
    available: true,
    tags: ['ROULEUSE', 'AUTOMATIQUE', 'FACILE', 'PRATIQUE'],
    properties: ['AUTOMATIQUE', 'PRÉCIS'],
    colors: {
      primary: '#4A4A4A',
      secondary: '#6C6C6C',
      accent: '#EA9A2A',
      bg: '#F5F5F5'
    },
    specifications: {
      type: 'Automatique',
      size: 'Standard',
      material: 'Plastique'
    }
  },
  {
    id: 220,
    slug: 'tip-filtres-raw',
    title: 'Tips Filtres RAW',
    type: 'Tips',
    category: 'accessoires',
    subcategory: 'rolling',
    description: 'Lot de 50 tips filtres RAW. Filtrent les particules et renforcent le joint. Faciles à utiliser.',
    price: 199,
    compare_at_price: 299,
    image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=800&h=800&fit=crop&q=80&auto=format',
    available: true,
    tags: ['TIPS', 'RAW', 'FILTRES', '50 PIÈCES'],
    properties: ['FILTRATION', 'RENFORCÉ'],
    colors: {
      primary: '#7CB342',
      secondary: '#9BBF8A',
      accent: '#2D5016',
      bg: '#F0F8F0'
    },
    specifications: {
      brand: 'RAW',
      quantity: 50,
      material: 'Carton'
    }
  }
];

// Fonction pour obtenir tous les accessoires
function getAllAccessories() {
  return accessories;
}

// Fonction pour obtenir les accessoires par sous-catégorie
function getAccessoriesBySubcategory(subcategory) {
  return accessories.filter(acc => acc.subcategory === subcategory);
}

// Fonction pour obtenir un accessoire par slug
function getAccessoryBySlug(slug) {
  return accessories.find(acc => acc.slug === slug);
}

// Fonction pour obtenir un accessoire par ID
function getAccessoryById(id) {
  return accessories.find(acc => acc.id === id);
}

// Export pour Node.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    accessories,
    getAllAccessories,
    getAccessoriesBySubcategory,
    getAccessoryBySlug,
    getAccessoryById
  };
}

