// Données des Starter Packs - Combos de produits CBD Relax

const starterPacks = [
  {
    id: 1,
    slug: 'pack-debutant-cbd',
    title: 'Pack Débutant CBD',
    subtitle: 'Parfait pour découvrir le CBD',
    description: 'Un pack complet pour débuter avec le CBD. Inclut une fleur premium, une huile et des bonbons pour une expérience complète.',
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800&h=600&fit=crop',
    originalPrice: 89.97, // Prix total sans réduction
    price: 69.99, // Prix avec réduction
    discount: 22, // Pourcentage de réduction
    savings: 19.98, // Économie réalisée
    products: [
      {
        id: 1, // Tangerine Dream (fleur)
        title: 'Tangerine Dream',
        category: 'fleurs',
        quantity: 3, // 3G
        price: 18.99,
        image: 'https://tealerlab.com/cdn/shop/files/TEALERLAB_-BUDDHAFRUITCBD_shopi_SHSH.png?v=1710172120&width=1780'
      },
      {
        id: 96, // Huile CBD 5%
        title: 'Huile CBD 5% - 10ml',
        category: 'huiles',
        quantity: 1, // 1 unité
        price: 19.99,
        image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400&h=400&fit=crop'
      },
      {
        id: 81, // Bonbons CBD Cerise
        title: 'Bonbons CBD Cerise',
        category: 'bonbons',
        quantity: 1, // 1 unité
        price: 18.99,
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop'
      }
    ],
    tags: ['DÉBUTANT', 'COMPLET', 'ÉCONOMIE'],
    benefits: [
      '3 produits premium sélectionnés',
      'Économie de 22%',
      'Parfait pour débuter',
      'Livraison offerte dès 60€'
    ],
    colors: {
      primary: '#7CB342',
      secondary: '#9BBF8A',
      accent: '#FF6B35',
      bg: '#FFF5E6'
    }
  },
  
  {
    id: 2,
    slug: 'pack-complet-cbd',
    title: 'Pack Complet CBD',
    subtitle: 'Tout ce dont vous avez besoin',
    description: 'Le pack ultime pour une expérience CBD complète. Fleurs premium, huiles, résines et accessoires pour une utilisation optimale.',
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800&h=600&fit=crop',
    originalPrice: 179.94,
    price: 139.99,
    discount: 22,
    savings: 39.95,
    products: [
      {
        id: 1, // Tangerine Dream
        title: 'Tangerine Dream',
        category: 'fleurs',
        quantity: 5, // 5G
        price: 29.99,
        image: 'https://tealerlab.com/cdn/shop/files/TEALERLAB_-BUDDHAFRUITCBD_shopi_SHSH.png?v=1710172120&width=1780'
      },
      {
        id: 97, // Huile CBD 10%
        title: 'Huile CBD 10% - 10ml',
        category: 'huiles',
        quantity: 1,
        price: 29.99,
        image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400&h=400&fit=crop'
      },
      {
        id: 21, // Afghan Hash
        title: 'Afghan Hash',
        category: 'resines',
        quantity: 3, // 3G
        price: 24.99,
        image: 'https://www.mychanvre.fr/cdn/shop/files/Jaune_mousseux.png?v=1729095665&width=500'
      },
      {
        id: 81, // Bonbons CBD Cerise
        title: 'Bonbons CBD Cerise',
        category: 'bonbons',
        quantity: 1,
        price: 18.99,
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop'
      },
      {
        id: 91, // Vape CBD
        title: 'Vape CBD Menthe',
        category: 'vapes',
        quantity: 1,
        price: 24.99,
        image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400&h=400&fit=crop'
      }
    ],
    tags: ['COMPLET', 'PREMIUM', 'ÉCONOMIE'],
    benefits: [
      '5 produits premium',
      'Économie de 22%',
      'Pack le plus complet',
      'Livraison offerte'
    ],
    colors: {
      primary: '#2D5016',
      secondary: '#7CB342',
      accent: '#FF8C00',
      bg: '#F8F8F8'
    }
  },
  
  {
    id: 3,
    slug: 'pack-decouverte-fleurs',
    title: 'Pack Découverte Fleurs',
    subtitle: '3 variétés de fleurs premium',
    description: 'Découvrez 3 variétés différentes de fleurs CBD premium. Parfait pour tester différentes saveurs et effets.',
    image: 'https://tealerlab.com/cdn/shop/files/TEALERLAB_-BUDDHAFRUITCBD_shopi_SHSH.png?v=1710172120&width=1780',
    originalPrice: 56.97,
    price: 44.99,
    discount: 21,
    savings: 11.98,
    products: [
      {
        id: 1, // Tangerine Dream
        title: 'Tangerine Dream',
        category: 'fleurs',
        quantity: 3, // 3G
        price: 18.99,
        image: 'https://tealerlab.com/cdn/shop/files/TEALERLAB_-BUDDHAFRUITCBD_shopi_SHSH.png?v=1710172120&width=1780'
      },
      {
        id: 2, // Blue Dream
        title: 'Blue Dream',
        category: 'fleurs',
        quantity: 3, // 3G
        price: 18.99,
        image: 'https://tealerlab.com/cdn/shop/files/TEALERLAB_-BUDDHAFRUITCBD_shopi_SHSH.png?v=1710172120&width=1780'
      },
      {
        id: 3, // Sour Diesel
        title: 'Sour Diesel',
        category: 'fleurs',
        quantity: 3, // 3G
        price: 18.99,
        image: 'https://tealerlab.com/cdn/shop/files/TEALERLAB_-BUDDHAFRUITCBD_shopi_SHSH.png?v=1710172120&width=1780'
      }
    ],
    tags: ['FLEURS', 'DÉCOUVERTE', 'VARIÉTÉ'],
    benefits: [
      '3 variétés différentes',
      'Économie de 21%',
      'Parfait pour tester',
      'Qualité premium'
    ],
    colors: {
      primary: '#4A7C59',
      secondary: '#7CB342',
      accent: '#D2B48C',
      bg: '#F8F8F8'
    }
  },
  
  {
    id: 4,
    slug: 'pack-bien-etre-cbd',
    title: 'Pack Bien-Être CBD',
    subtitle: 'Relaxation et bien-être',
    description: 'Un pack spécialement conçu pour la relaxation et le bien-être. Huiles et bonbons pour une expérience douce et apaisante.',
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800&h=600&fit=crop',
    originalPrice: 77.97,
    price: 59.99,
    discount: 23,
    savings: 17.98,
    products: [
      {
        id: 97, // Huile CBD 10%
        title: 'Huile CBD 10% - 10ml',
        category: 'huiles',
        quantity: 1,
        price: 29.99,
        image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400&h=400&fit=crop'
      },
      {
        id: 98, // Huile CBD 15%
        title: 'Huile CBD 15% - 10ml',
        category: 'huiles',
        quantity: 1,
        price: 34.99,
        image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400&h=400&fit=crop'
      },
      {
        id: 81, // Bonbons CBD Cerise
        title: 'Bonbons CBD Cerise',
        category: 'bonbons',
        quantity: 2, // 2 unités
        price: 37.98,
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop'
      }
    ],
    tags: ['BIEN-ÊTRE', 'RELAXATION', 'DOUX'],
    benefits: [
      '2 huiles différentes',
      'Bonbons relaxants',
      'Économie de 23%',
      'Parfait pour le soir'
    ],
    colors: {
      primary: '#9BBF8A',
      secondary: '#7CB342',
      accent: '#FF6B35',
      bg: '#FFF5E6'
    }
  },
  
  {
    id: 5,
    slug: 'pack-resines-premium',
    title: 'Pack Résines Premium',
    subtitle: '3 résines de qualité',
    description: 'Découvrez 3 résines CBD premium de différentes origines. Parfait pour les connaisseurs.',
    image: 'https://www.mychanvre.fr/cdn/shop/files/Jaune_mousseux.png?v=1729095665&width=500',
    originalPrice: 74.97,
    price: 59.99,
    discount: 20,
    savings: 14.98,
    products: [
      {
        id: 21, // Afghan Hash
        title: 'Afghan Hash',
        category: 'resines',
        quantity: 3, // 3G
        price: 24.99,
        image: 'https://www.mychanvre.fr/cdn/shop/files/Jaune_mousseux.png?v=1729095665&width=500'
      },
      {
        id: 22, // Moroccan Hash
        title: 'Moroccan Hash',
        category: 'resines',
        quantity: 3, // 3G
        price: 24.99,
        image: 'https://www.mychanvre.fr/cdn/shop/files/Jaune_mousseux.png?v=1729095665&width=500'
      },
      {
        id: 23, // Lebanese Hash
        title: 'Lebanese Hash',
        category: 'resines',
        quantity: 3, // 3G
        price: 24.99,
        image: 'https://www.mychanvre.fr/cdn/shop/files/Jaune_mousseux.png?v=1729095665&width=500'
      }
    ],
    tags: ['RÉSINES', 'PREMIUM', 'CONNAISSEUR'],
    benefits: [
      '3 résines différentes',
      'Économie de 20%',
      'Qualité premium',
      'Origines variées'
    ],
    colors: {
      primary: '#6C2514',
      secondary: '#D44F1A',
      accent: '#EA9A2A',
      bg: '#FFF5E6'
    }
  },
  
  {
    id: 6,
    slug: 'pack-vapes-bonbons',
    title: 'Pack Vapes & Bonbons',
    subtitle: 'Discret et pratique',
    description: 'Un pack parfait pour une consommation discrète. Vapes et bonbons pour une expérience pratique et agréable.',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop',
    originalPrice: 88.97,
    price: 69.99,
    discount: 21,
    savings: 18.98,
    products: [
      {
        id: 91, // Vape CBD Menthe
        title: 'Vape CBD Menthe',
        category: 'vapes',
        quantity: 2, // 2 unités
        price: 49.98,
        image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400&h=400&fit=crop'
      },
      {
        id: 81, // Bonbons CBD Cerise
        title: 'Bonbons CBD Cerise',
        category: 'bonbons',
        quantity: 2, // 2 unités
        price: 37.98,
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop'
      },
      {
        id: 82, // Bonbons CBD Fraise
        title: 'Bonbons CBD Fraise',
        category: 'bonbons',
        quantity: 1, // 1 unité
        price: 18.99,
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop'
      }
    ],
    tags: ['DISCRET', 'PRATIQUE', 'NOMADE'],
    benefits: [
      '2 vapes différentes',
      'Bonbons variés',
      'Économie de 21%',
      'Parfait pour voyager'
    ],
    colors: {
      primary: '#FF6B35',
      secondary: '#FF8C00',
      accent: '#EA9A2A',
      bg: '#FFF5E6'
    }
  },
  
  {
    id: 7,
    slug: 'pack-huiles-complet',
    title: 'Pack Huiles Complet',
    subtitle: 'Toutes les concentrations',
    description: 'Découvrez toutes nos huiles CBD dans différentes concentrations. Parfait pour trouver votre dosage idéal.',
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800&h=600&fit=crop',
    originalPrice: 124.95,
    price: 99.99,
    discount: 20,
    savings: 24.96,
    products: [
      {
        id: 96, // Huile CBD 5%
        title: 'Huile CBD 5% - 10ml',
        category: 'huiles',
        quantity: 1,
        price: 19.99,
        image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400&h=400&fit=crop'
      },
      {
        id: 97, // Huile CBD 10%
        title: 'Huile CBD 10% - 10ml',
        category: 'huiles',
        quantity: 1,
        price: 29.99,
        image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400&h=400&fit=crop'
      },
      {
        id: 98, // Huile CBD 15%
        title: 'Huile CBD 15% - 10ml',
        category: 'huiles',
        quantity: 1,
        price: 34.99,
        image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400&h=400&fit=crop'
      },
      {
        id: 99, // Huile CBD 20%
        title: 'Huile CBD 20% - 10ml',
        category: 'huiles',
        quantity: 1,
        price: 39.99,
        image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400&h=400&fit=crop'
      }
    ],
    tags: ['HUILES', 'COMPLET', 'DOSAGE'],
    benefits: [
      '4 concentrations différentes',
      'Économie de 20%',
      'Trouvez votre dosage',
      'Qualité premium'
    ],
    colors: {
      primary: '#095E80',
      secondary: '#0A8BC2',
      accent: '#EA9A2A',
      bg: '#F0F8FF'
    }
  },
  
  {
    id: 8,
    slug: 'pack-premium-ultimate',
    title: 'Pack Premium Ultimate',
    subtitle: 'Le meilleur de tout',
    description: 'Le pack ultime avec les meilleurs produits de chaque catégorie. Pour les amateurs de qualité premium.',
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800&h=600&fit=crop',
    originalPrice: 249.90,
    price: 199.99,
    discount: 20,
    savings: 49.91,
    products: [
      {
        id: 1, // Tangerine Dream
        title: 'Tangerine Dream',
        category: 'fleurs',
        quantity: 10, // 10G
        price: 54.99,
        image: 'https://tealerlab.com/cdn/shop/files/TEALERLAB_-BUDDHAFRUITCBD_shopi_SHSH.png?v=1710172120&width=1780'
      },
      {
        id: 21, // Afghan Hash
        title: 'Afghan Hash',
        category: 'resines',
        quantity: 5, // 5G
        price: 39.99,
        image: 'https://www.mychanvre.fr/cdn/shop/files/Jaune_mousseux.png?v=1729095665&width=500'
      },
      {
        id: 99, // Huile CBD 20%
        title: 'Huile CBD 20% - 10ml',
        category: 'huiles',
        quantity: 1,
        price: 39.99,
        image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400&h=400&fit=crop'
      },
      {
        id: 100, // Huile CBD 30%
        title: 'Huile CBD 30% - 10ml',
        category: 'huiles',
        quantity: 1,
        price: 49.99,
        image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400&h=400&fit=crop'
      },
      {
        id: 91, // Vape CBD Menthe
        title: 'Vape CBD Menthe',
        category: 'vapes',
        quantity: 2, // 2 unités
        price: 49.98,
        image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400&h=400&fit=crop'
      },
      {
        id: 81, // Bonbons CBD Cerise
        title: 'Bonbons CBD Cerise',
        category: 'bonbons',
        quantity: 3, // 3 unités
        price: 56.97,
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop'
      }
    ],
    tags: ['PREMIUM', 'ULTIMATE', 'EXCLUSIF'],
    benefits: [
      '6 produits premium',
      'Économie de 20%',
      'Le meilleur de tout',
      'Livraison offerte'
    ],
    colors: {
      primary: '#2D5016',
      secondary: '#4A7C59',
      accent: '#D2B48C',
      bg: '#F8F8F8'
    }
  },
  
  {
    id: 9,
    slug: 'pack-debutant-complet-accessoires',
    title: 'Pack Débutant Complet + Accessoires',
    subtitle: 'Tout pour commencer',
    description: 'Pack complet pour débuter avec le CBD : produits premium + accessoires essentiels. Grinder, papers et stash box inclus.',
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800&h=600&fit=crop',
    originalPrice: 109.96,
    price: 84.99,
    discount: 23,
    savings: 24.97,
    products: [
      {
        id: 1, // Tangerine Dream
        title: 'Tangerine Dream',
        category: 'fleurs',
        quantity: 5, // 5G
        price: 29.99,
        image: 'https://tealerlab.com/cdn/shop/files/TEALERLAB_-BUDDHAFRUITCBD_shopi_SHSH.png?v=1710172120&width=1780'
      },
      {
        id: 96, // Huile CBD 5%
        title: 'Huile CBD 5% - 10ml',
        category: 'huiles',
        quantity: 1,
        price: 19.99,
        image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400&h=400&fit=crop'
      },
      {
        id: 201, // Grinder Métal
        title: 'Grinder Métal 4 Étages',
        category: 'accessoires',
        quantity: 1,
        price: 24.99,
        image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=400&h=400&fit=crop'
      },
      {
        id: 211, // Papers OCB
        title: 'Papers OCB Premium',
        category: 'accessoires',
        quantity: 1,
        price: 2.99,
        image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=400&h=400&fit=crop'
      },
      {
        id: 214, // Stash Box
        title: 'Stash Box Bois Premium',
        category: 'accessoires',
        quantity: 1,
        price: 29.99,
        image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=400&h=400&fit=crop'
      }
    ],
    tags: ['DÉBUTANT', 'COMPLET', 'ACCESSOIRES'],
    benefits: [
      'Produits + Accessoires',
      'Économie de 23%',
      'Tout pour commencer',
      'Grinder premium inclus'
    ],
    colors: {
      primary: '#7CB342',
      secondary: '#9BBF8A',
      accent: '#FF6B35',
      bg: '#FFF5E6'
    }
  },
  
  {
    id: 10,
    slug: 'pack-vaporisation-complet',
    title: 'Pack Vaporisation Complet',
    subtitle: 'Vape saine et moderne',
    description: 'Pack complet pour la vaporisation : vaporisateur portable + fleurs premium + accessoires de nettoyage.',
    image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=800&h=600&fit=crop',
    originalPrice: 124.97,
    price: 99.99,
    discount: 20,
    savings: 24.98,
    products: [
      {
        id: 207, // Vaporisateur Portable
        title: 'Vaporisateur Portable',
        category: 'accessoires',
        quantity: 1,
        price: 89.99,
        image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=400&h=400&fit=crop'
      },
      {
        id: 1, // Tangerine Dream
        title: 'Tangerine Dream',
        category: 'fleurs',
        quantity: 5, // 5G
        price: 29.99,
        image: 'https://tealerlab.com/cdn/shop/files/TEALERLAB_-BUDDHAFRUITCBD_shopi_SHSH.png?v=1710172120&width=1780'
      },
      {
        id: 217, // Kit Nettoyage
        title: 'Kit Nettoyage Complet',
        category: 'accessoires',
        quantity: 1,
        price: 12.99,
        image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=400&h=400&fit=crop'
      }
    ],
    tags: ['VAPORISATION', 'SAIN', 'MODERNE'],
    benefits: [
      'Vaporisateur premium',
      'Économie de 20%',
      'Consumption saine',
      'Kit nettoyage inclus'
    ],
    colors: {
      primary: '#095E80',
      secondary: '#00BFFF',
      accent: '#FFD700',
      bg: '#E8F4F8'
    }
  },
  
  {
    id: 11,
    slug: 'pack-bong-complet',
    title: 'Pack Bong Complet',
    subtitle: 'Fumée douce et filtrée',
    description: 'Pack complet avec bong en verre, grinder métal et papers premium. Tout pour une expérience optimale.',
    image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=800&h=600&fit=crop',
    originalPrice: 84.97,
    price: 69.99,
    discount: 18,
    savings: 14.98,
    products: [
      {
        id: 209, // Bong Verre
        title: 'Bong Verre 30cm',
        category: 'accessoires',
        quantity: 1,
        price: 39.99,
        image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=400&h=400&fit=crop'
      },
      {
        id: 201, // Grinder Métal
        title: 'Grinder Métal 4 Étages',
        category: 'accessoires',
        quantity: 1,
        price: 24.99,
        image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=400&h=400&fit=crop'
      },
      {
        id: 211, // Papers OCB
        title: 'Papers OCB Premium',
        category: 'accessoires',
        quantity: 1,
        price: 2.99,
        image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=400&h=400&fit=crop'
      },
      {
        id: 213, // Filtres Charbon
        title: 'Filtres Actives Charbon',
        category: 'accessoires',
        quantity: 1,
        price: 7.99,
        image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=400&h=400&fit=crop'
      },
      {
        id: 1, // Tangerine Dream
        title: 'Tangerine Dream',
        category: 'fleurs',
        quantity: 3, // 3G
        price: 18.99,
        image: 'https://tealerlab.com/cdn/shop/files/TEALERLAB_-BUDDHAFRUITCBD_shopi_SHSH.png?v=1710172120&width=1780'
      }
    ],
    tags: ['BONG', 'COMPLET', 'FILTRATION'],
    benefits: [
      'Bong premium 30cm',
      'Économie de 18%',
      'Fumée douce',
      'Accessoires inclus'
    ],
    colors: {
      primary: '#095E80',
      secondary: '#00BFFF',
      accent: '#ADD8E6',
      bg: '#E8F4F8'
    }
  },
  
  {
    id: 12,
    slug: 'pack-pipe-accessoires',
    title: 'Pack Pipe + Accessoires',
    subtitle: 'Simple et efficace',
    description: 'Pack avec pipe en verre premium, grinder et papers. Parfait pour une consommation simple et élégante.',
    image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=800&h=600&fit=crop',
    originalPrice: 54.97,
    price: 44.99,
    discount: 18,
    savings: 9.98,
    products: [
      {
        id: 204, // Pipe Verre
        title: 'Pipe Verre Soufflé',
        category: 'accessoires',
        quantity: 1,
        price: 19.99,
        image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=400&h=400&fit=crop'
      },
      {
        id: 202, // Grinder Plastique
        title: 'Grinder Plastique Compact',
        category: 'accessoires',
        quantity: 1,
        price: 8.99,
        image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=400&h=400&fit=crop'
      },
      {
        id: 211, // Papers OCB
        title: 'Papers OCB Premium',
        category: 'accessoires',
        quantity: 1,
        price: 2.99,
        image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=400&h=400&fit=crop'
      },
      {
        id: 1, // Tangerine Dream
        title: 'Tangerine Dream',
        category: 'fleurs',
        quantity: 5, // 5G
        price: 29.99,
        image: 'https://tealerlab.com/cdn/shop/files/TEALERLAB_-BUDDHAFRUITCBD_shopi_SHSH.png?v=1710172120&width=1780'
      }
    ],
    tags: ['PIPE', 'VERRE', 'SIMPLE'],
    benefits: [
      'Pipe verre premium',
      'Économie de 18%',
      'Design élégant',
      'Accessoires inclus'
    ],
    colors: {
      primary: '#095E80',
      secondary: '#00BFFF',
      accent: '#EA9A2A',
      bg: '#E8F4F8'
    }
  },
  
  {
    id: 13,
    slug: 'pack-rolling-complet',
    title: 'Pack Rolling Complet',
    subtitle: 'Tout pour rouler',
    description: 'Pack complet pour rouler vos joints : rouleuse automatique, papers RAW, tips filtres et grinder. Le kit parfait.',
    image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=800&h=600&fit=crop',
    originalPrice: 24.96,
    price: 19.99,
    discount: 20,
    savings: 4.97,
    products: [
      {
        id: 219, // Rouleuse Automatique
        title: 'Rouleuse Automatique',
        category: 'accessoires',
        quantity: 1,
        price: 8.99,
        image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=400&h=400&fit=crop'
      },
      {
        id: 212, // Papers RAW
        title: 'Papers RAW Organic',
        category: 'accessoires',
        quantity: 1,
        price: 3.99,
        image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=400&h=400&fit=crop'
      },
      {
        id: 220, // Tips RAW
        title: 'Tips Filtres RAW',
        category: 'accessoires',
        quantity: 1,
        price: 1.99,
        image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=400&h=400&fit=crop'
      },
      {
        id: 202, // Grinder Plastique
        title: 'Grinder Plastique Compact',
        category: 'accessoires',
        quantity: 1,
        price: 8.99,
        image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=400&h=400&fit=crop'
      }
    ],
    tags: ['ROLLING', 'COMPLET', 'KIT'],
    benefits: [
      'Rouleuse automatique',
      'Économie de 20%',
      'Papers RAW premium',
      'Tout inclus'
    ],
    colors: {
      primary: '#7CB342',
      secondary: '#9BBF8A',
      accent: '#2D5016',
      bg: '#F0F8F0'
    }
  },
  
  {
    id: 14,
    slug: 'pack-entretien-accessoires',
    title: 'Pack Entretien Accessoires',
    subtitle: 'Nettoyage et conservation',
    description: 'Pack pour entretenir vos accessoires : kit de nettoyage complet, alcool isopropylique et stash box hermétique.',
    image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=800&h=600&fit=crop',
    originalPrice: 59.97,
    price: 49.99,
    discount: 17,
    savings: 9.98,
    products: [
      {
        id: 217, // Kit Nettoyage
        title: 'Kit Nettoyage Complet',
        category: 'accessoires',
        quantity: 1,
        price: 12.99,
        image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=400&h=400&fit=crop'
      },
      {
        id: 218, // Alcool Isopropylique
        title: 'Alcool Isopropylique 99%',
        category: 'accessoires',
        quantity: 1,
        price: 6.99,
        image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=400&h=400&fit=crop'
      },
      {
        id: 215, // Stash Box Métal
        title: 'Stash Box Métal Hermétique',
        category: 'accessoires',
        quantity: 1,
        price: 19.99,
        image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=400&h=400&fit=crop'
      },
      {
        id: 216, // Balance
        title: 'Balance Digitale Précision',
        category: 'accessoires',
        quantity: 1,
        price: 14.99,
        image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=400&h=400&fit=crop'
      }
    ],
    tags: ['ENTRETIEN', 'NETTOYAGE', 'CONSERVATION'],
    benefits: [
      'Kit nettoyage complet',
      'Économie de 17%',
      'Conservation optimale',
      'Balance incluse'
    ],
    colors: {
      primary: '#095E80',
      secondary: '#00BFFF',
      accent: '#EA9A2A',
      bg: '#E8F4F8'
    }
  },
  
  {
    id: 15,
    slug: 'pack-premium-tout-inclus',
    title: 'Pack Premium Tout Inclus',
    subtitle: 'Le pack ultime',
    description: 'Le pack ultime : produits premium de toutes catégories + accessoires haut de gamme. Pour les vrais connaisseurs.',
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800&h=600&fit=crop',
    originalPrice: 319.89,
    price: 249.99,
    discount: 22,
    savings: 69.90,
    products: [
      {
        id: 1, // Tangerine Dream
        title: 'Tangerine Dream',
        category: 'fleurs',
        quantity: 10, // 10G
        price: 54.99,
        image: 'https://tealerlab.com/cdn/shop/files/TEALERLAB_-BUDDHAFRUITCBD_shopi_SHSH.png?v=1710172120&width=1780'
      },
      {
        id: 21, // Afghan Hash
        title: 'Afghan Hash',
        category: 'resines',
        quantity: 5, // 5G
        price: 39.99,
        image: 'https://www.mychanvre.fr/cdn/shop/files/Jaune_mousseux.png?v=1729095665&width=500'
      },
      {
        id: 100, // Huile CBD 30%
        title: 'Huile CBD 30% - 10ml',
        category: 'huiles',
        quantity: 1,
        price: 49.99,
        image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400&h=400&fit=crop'
      },
      {
        id: 207, // Vaporisateur
        title: 'Vaporisateur Portable',
        category: 'accessoires',
        quantity: 1,
        price: 89.99,
        image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=400&h=400&fit=crop'
      },
      {
        id: 201, // Grinder Métal
        title: 'Grinder Métal 4 Étages',
        category: 'accessoires',
        quantity: 1,
        price: 24.99,
        image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=400&h=400&fit=crop'
      },
      {
        id: 214, // Stash Box Bois
        title: 'Stash Box Bois Premium',
        category: 'accessoires',
        quantity: 1,
        price: 29.99,
        image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=400&h=400&fit=crop'
      },
      {
        id: 217, // Kit Nettoyage
        title: 'Kit Nettoyage Complet',
        category: 'accessoires',
        quantity: 1,
        price: 12.99,
        image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=400&h=400&fit=crop'
      }
    ],
    tags: ['PREMIUM', 'ULTIME', 'TOUT INCLUS'],
    benefits: [
      '7 produits premium',
      'Économie de 22%',
      'Accessoires haut de gamme',
      'Livraison offerte'
    ],
    colors: {
      primary: '#2D5016',
      secondary: '#4A7C59',
      accent: '#D2B48C',
      bg: '#F8F8F8'
    }
  }
];

// Fonction pour obtenir tous les packs
function getAllStarterPacks() {
  return starterPacks;
}

// Fonction pour obtenir un pack par slug
function getStarterPackBySlug(slug) {
  return starterPacks.find(pack => pack.slug === slug);
}

// Fonction pour obtenir un pack par ID
function getStarterPackById(id) {
  return starterPacks.find(pack => pack.id === id);
}

// Fonction pour calculer le prix total d'un pack
function calculatePackPrice(pack) {
  const total = pack.products.reduce((sum, product) => {
    return sum + (product.price * product.quantity);
  }, 0);
  return {
    originalPrice: total,
    discount: pack.discount,
    finalPrice: total * (1 - pack.discount / 100),
    savings: total - (total * (1 - pack.discount / 100))
  };
}

// Export pour Node.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    starterPacks,
    getAllStarterPacks,
    getStarterPackBySlug,
    getStarterPackById,
    calculatePackPrice
  };
}

