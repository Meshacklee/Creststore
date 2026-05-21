import { Product } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: 'architectural-wool-coat',
    name: 'Architectural Wool Coat',
    price: 1850,
    category: 'Outerwear',
    color: 'Deep Slate',
    description: 'A masterclass in modern tailoring, the Architectural Wool Coat features a sharp, structured silhouette crafted from ethically sourced 100% virgin wool.',
    details: {
      material: '100% Virgin Wool',
      lining: '100% Silk-Satin',
      care: 'Dry Clean Only',
      origin: 'Made in Italy'
    },
    mainImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDJySBvCa1x6GILbEIRhGjqffH15z8oHZrKtUDsyidS3tB3SZKs6b1Fj_FVubPvU3MFUQIBMFL7JVWbs8ROmUxXbsOZ7NOHJ5LTOgOoMkSkH0IQPCHbCDywsnVR3O5y1q0TtGsUDj_pL0JaqMMiD9YZ9-YQsGQ6ZTFH-gDKSWAoiPxF58uwzyju8y585MW8m3qmFFN-ezPlW0XKqhg1onwlKQgLTqnewlpxBLUPGdM_1s2BVjuZs_g7BqKIM5RFpE1pwZiuKq74maCC',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDJySBvCa1x6GILbEIRhGjqffH15z8oHZrKtUDsyidS3tB3SZKs6b1Fj_FVubPvU3MFUQIBMFL7JVWbs8ROmUxXbsOZ7NOHJ5LTOgOoMkSkH0IQPCHbCDywsnVR3O5y1q0TtGsUDj_pL0JaqMMiD9YZ9-YQsGQ6ZTFH-gDKSWAoiPxF58uwzyju8y585MW8m3qmFFN-ezPlW0XKqhg1onwlKQgLTqnewlpxBLUPGdM_1s2BVjuZs_g7BqKIM5RFpE1pwZiuKq74maCC',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA1nE-p7Cl8xzNAmXt1YsMreB0azTVMMDCttGK_szG2nZikuPYRFzx8c9virGV2wm9T-0ehy0RHg-bI5lerkl9Psxd0gFSHO0smkROyb7e6XM9Le0ePdJ8meCYS4iT-iftWzEUMxK95XAmMA-ya21PL1MoLz_mHiEzNLtpGI9FsQgayXZWf-Psz37TWaNF1HWc6H_UMeDvbrC8c0Cjn7hzgLUBxBYrH_tvkPmeb_Ezqwb975fmK8iwdL3Vv4snUVKBkTyWh1H1iGMtk',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCDILdGlssxCJB68rC-OBmILlkFj9yjmHmhyZ5N5te772EYF0lfv7wB6Bqo4qMZeJDA0fZryS5tPK6vjCWEXzPEJhZwf1PwiLgFXuphTi6KVXyaqXVy_5MPsLMUphdZ3ekmgpxHNuKfd2s5oGKSPDPXGd7CPAMlFr8RudbvP-OL6vbroaGt7axpT-sYYVtPFI2GC7sdyPGlZfToxnE_SwzWJZ0D5zA4otwxCO7RI2MHHdZqqeE8gOOTjTyu05XaD2jcSswPXuOgz5J2'
    ],
    sizes: ['XS', 'S', 'M', 'L']
  },
  {
    id: 'sculptural-silk-blouse',
    name: 'Sculptural Silk Blouse',
    price: 1250,
    category: 'Tops',
    color: 'Slate Gray',
    description: 'Minimalist charcoal gray silk blouse with architectural draping, emphasizing the fine texture of the fabric.',
    details: {
      material: '100% Mulberry Silk',
      lining: 'Unlined',
      care: 'Dry Clean Only',
      origin: 'Made in France'
    },
    mainImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDXXYAwP3eqOj1VxstVf3OP5chIfrmgJTt4KOiIA8i1I1vxyYff8Y7EmwFI8M4YjivFPJ8UjOgj15UTf42EKz6optZp3IWzKee8Il10oxMg8jbPAsxIT4H3eZmEyKHk4Js-_7j-Vjf7jzJDwX6kRKKkmadaXPKy3QAXgf34hofmvIduxunFnF1XNuqZBHiaqi08kLmFktTg49auiRFicw3sOm2TUlL1C1iYbG16-ZwmRX0P8uq1cn14jBX4BKMLEDgR4_OUENoqoVDS',
    gallery: [],
    sizes: ['S', 'M', 'L']
  },
  {
    id: 'fluid-satin-dress',
    name: 'Fluid Satin Column Dress',
    price: 1850,
    category: 'Dresses',
    color: 'Midnight Noir',
    description: 'A sleek black silk slip dress, emphasizing fluid movement and the sheen of premium silk.',
    details: {
      material: '100% Silk Satin',
      lining: 'Silk Crepe',
      care: 'Dry Clean Only',
      origin: 'Made in Italy'
    },
    mainImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCSkPl2gGtRVRuvvL5xxly0mzqT4ibqAuLU2GGOfqV3lAuBLUPdwSalgsZC5K3TTd9EA_BNnpXNKsHCxc7zwDfSx9hmLy9Sl8d8kiPCAgzm-66dYszm4HZZMac_Ao7qxpjnj2jpfKECT0QimGvY7pnWITfZCWuYSMRAPKLRaYMLhuoW5X0fq2PgArfSA8fct2sbJ3E12NEt15m88iLF_lOf4QC14qgXspPvDDW8tC5O6ihqiekUOKQ1CO6rwf-ffzUIxfWQBcA0wl0X',
    gallery: [],
    sizes: ['XS', 'S', 'M', 'L']
  },
  {
    id: 'oversized-cashmere-sweater',
    name: 'Oversized Cashmere Mock-Neck',
    price: 950,
    category: 'Knitwear',
    color: 'Sandstone',
    description: 'Chunky-knit cashmere sweater in a soft beige hue, featuring an intricate knit pattern and soft texture.',
    details: {
      material: '100% Grade A Cashmere',
      lining: 'Unlined',
      care: 'Hand Wash Cold',
      origin: 'Made in Scotland'
    },
    mainImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBefBJ3n0UYyUrNeeVYsnelO98_EGd1oFjJzxyx4axqK8s4WD9-3ra1ebVVYkK7LWV4dyDFwF40tYY7KIwaf6eL2b8piw3riCo53K-t7XxDW3dFWd0Ao4h3OK10RJd3IFKNTS_nk4P49P_QLdlRsyNH35G_LZlj3DYxnZX9OMT4G8fhATURPG6LjCRH01NGkulWu7QEJaVCv8mN4aXOgD1R1NDNLMpsPXC4dig0_EwVMCc667lVh7ldhXV7YL7NEpCgJHaV6NB12N5m',
    gallery: [],
    sizes: ['XS', 'S', 'M', 'L', 'XL']
  },
  {
    id: 'chronos-monolith-watch',
    name: 'Chronos Monolith Noir',
    price: 4800,
    category: 'Watches',
    color: 'Matte Obsidian',
    description: 'A sculptural timepiece featuring a monolithic matte ceramic case and an open-heart mechanical movement.',
    details: {
      material: 'Zirconium Oxide Ceramic',
      glass: 'Double-Arched Sapphire',
      movement: 'Calibre E-71 Automatic',
      origin: 'Swiss Made'
    },
    mainImage: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1508685096489-7aac2968b244?auto=format&fit=crop&q=80'
    ],
    sizes: ['One Size']
  },
  {
    id: 'essence-noire-fragrance',
    name: 'Essence Noire Parfum',
    price: 320,
    category: 'Fragrance',
    color: 'Smoky Glass',
    description: 'A deep, architectural scent featuring notes of charred cedar, black agarwood, and cold metallic musk.',
    details: {
      concentration: 'Extrait de Parfum',
      volume: '100ml',
      origin: 'Grasse, France',
      notes: 'Cedar, Agarwood, Musk'
    },
    mainImage: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80',
    gallery: [],
    sizes: ['100ml']
  },
  {
    id: 'brutalist-marble-tray',
    name: 'Brutalist Marble Plinth',
    price: 540,
    category: 'Home',
    color: 'Carrara Grey',
    description: 'A solid piece of hand-carved Carrara marble, polished to a mirror finish on the top surface while retaining raw texture on the sides.',
    details: {
      material: 'Italian Carrara Marble',
      dimensions: '30cm x 30cm x 5cm',
      weight: '8kg',
      origin: 'Tuscany'
    },
    mainImage: 'https://images.unsplash.com/photo-1604014237800-1c9102c219da?auto=format&fit=crop&q=80',
    gallery: [],
    sizes: ['Large']
  },
  {
    id: 'luna-pendant-light',
    name: 'Luna Brass Pendant',
    price: 1850,
    category: 'Home',
    color: 'Brushed Brass',
    description: 'A hand-spun brass sphere with a frosted glass core, designed to cast a soft, architectural glow.',
    details: {
      material: 'Solid Brass / Hand-Blown Glass',
      dimensions: '40cm Diameter',
      source: 'Integrated LED',
      origin: 'New York'
    },
    mainImage: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80',
    gallery: [],
    sizes: ['Standard']
  },
  {
    id: 'ethereal-spectacles',
    name: 'Ethereal Frame 01',
    price: 650,
    category: 'Eyewear',
    color: 'Titanium Frost',
    description: 'Architectural eyewear crafted from a single sheet of Japanese titanium, offering weightless structure.',
    details: {
      material: 'Pure Titanium',
      lenses: 'Anti-Reflective Mineral',
      origin: 'Handmade in Japan',
      care: 'Ultrasonic Clean'
    },
    mainImage: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&q=80',
    gallery: [],
    sizes: ['Standard']
  },
  {
    id: 'sculptural-silver-cuff',
    name: 'Draped Silver Cuff',
    price: 890,
    category: 'Jewelry',
    color: 'High-Polish Sterling',
    description: 'A sterling silver cuff that mimics the fluid motion of draped silk, hand-cast using lost-wax techniques.',
    details: {
      material: '925 Sterling Silver',
      weight: '42g',
      finish: 'Mirror Polished',
      origin: 'Made in UK'
    },
    mainImage: 'https://images.unsplash.com/photo-1611085583191-a3b1a30a10aa?auto=format&fit=crop&q=80',
    gallery: [],
    sizes: ['One Size']
  },
  {
    id: 'horizon-leather-boots',
    name: 'Horizon Ankle Boot',
    price: 1150,
    category: 'Footwear',
    color: 'Grained Espresso',
    description: 'Minimalist leather boots with a hidden platform and architectural heel, crafted for enduring elegance.',
    details: {
      material: 'Grained Calf Leather',
      construction: 'Goodyear Welted',
      lining: 'Lambskin',
      origin: 'Made in Spain'
    },
    mainImage: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80',
    gallery: [],
    sizes: ['36', '37', '38', '39', '40', '41']
  },
  {
    id: 'architectural-tote',
    name: 'Architectural Tote',
    price: 1240,
    category: 'Accessories',
    color: 'Obsidian Black',
    description: 'A structured leather handbag resting on a sleek white pedestal, expressing sophisticated and exclusive mood.',
    details: {
      material: 'Full-Grain Calf Leather',
      lining: 'Suede',
      care: 'Leather Professional Clean',
      origin: 'Made in Italy'
    },
    mainImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDEtzeUd2vYaUJ9xcQSktrQTC0RyDOWAzxkqCOBHWOz6-yXDn5HahhI2YNIFvRUqS-FmOik-ix66Pg_qkkzU7kRs2KzYuGrqnmwJexLiRqPOJgw8XMIibHOLqiZtwifa6J9CDy-R93EwHhsfmXqQZ80uYxhbOAF7bFKXK-a4fyFgFoRxpsjj4cOuadHEE3HojYXrTKj7yjp3kJRFX4y9WnKmkC4pj0f6pRsQ_94JIypZ6t4Hy6Bh3po1zJdzQocU_yE5Uw0RQgbQGRG',
    gallery: [],
    sizes: ['Large']
  }
];
