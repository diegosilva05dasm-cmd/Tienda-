import { Product, DepartmentShipping, Coupon } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Auriculares Inalámbricos Pro Sound Max ANC',
    category: 'Audio & Sonido',
    brand: 'SoundCore',
    priceUYU: 2890,
    originalPriceUYU: 3890,
    discountPercent: 25,
    stock: 14,
    rating: 4.8,
    reviewsCount: 128,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
    additionalImages: [
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1524678606370-a47ad25cb82a?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Auriculares con cancelación activa de ruido adaptativa, autonomía de hasta 40 horas con estuche de carga rápida USB-C y sonido Hi-Res de alta definición. Almohadillas ergonómicas ultra suaves.',
    isBestSeller: true,
    isFlashDeal: true,
    flashDealEndTime: new Date(Date.now() + 18 * 3600 * 1000).toISOString(),
    tags: ['auriculares', 'bluetooth', 'musica', 'anc', 'oferta'],
    specs: {
      'Conectividad': 'Bluetooth 5.3',
      'Batería': 'Hasta 40 horas',
      'Cancelación de ruido': 'ANC Activa 38dB',
      'Garantía': '12 meses oficial'
    }
  },
  {
    id: 'prod-2',
    name: 'Smartwatch Sport Fit Watch GPS Ultra',
    category: 'Tecnología',
    brand: 'FitTech',
    priceUYU: 4190,
    originalPriceUYU: 5490,
    discountPercent: 23,
    stock: 8,
    rating: 4.9,
    reviewsCount: 94,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
    additionalImages: [
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Reloj inteligente multideporte con GPS de alta precisión integrado, monitor de ritmo cardíaco 24/7, oxímetro SpO2, resistencia al agua 5 ATM y pantalla AMOLED de 1.43 pulgadas.',
    isBestSeller: true,
    tags: ['reloj', 'smartwatch', 'deporte', 'gps', 'tecnologia'],
    specs: {
      'Pantalla': '1.43" AMOLED HD',
      'Resistencia': '5 ATM (Sumergible 50m)',
      'Compatibilidad': 'iOS / Android',
      'Sensores': 'GPS, SpO2, ECG, Cadencia'
    }
  },
  {
    id: 'prod-3',
    name: 'Cafetera Espresso Barista Touch 15 Bares',
    category: 'Hogar & Cocina',
    brand: 'Osteria',
    priceUYU: 6490,
    originalPriceUYU: 7990,
    discountPercent: 18,
    stock: 5,
    rating: 4.7,
    reviewsCount: 62,
    image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=800&q=80',
    additionalImages: [
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1509785307050-d4066910ec1e?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Prepara el auténtico espresso, cappuccino o latte macchiato en segundos. Cuenta con bomba de presión italiana de 15 bares, vaporizador orientable de acero inoxidable y tanque de agua de 1.5 litros.',
    isBestSeller: false,
    isFlashDeal: true,
    flashDealEndTime: new Date(Date.now() + 12 * 3600 * 1000).toISOString(),
    tags: ['cafetera', 'cafe', 'barista', 'hogar', 'electrodomesticos'],
    specs: {
      'Presión': '15 Bares Italiana',
      'Capacidad tanque': '1.5 Litros',
      'Material': 'Acero Inoxidable Premium',
      'Potencia': '1350W'
    }
  },
  {
    id: 'prod-4',
    name: 'Mochila Impermeable Urbana Executive Pro 15.6"',
    category: 'Moda & Accesorios',
    brand: 'NordicPack',
    priceUYU: 1990,
    originalPriceUYU: 2590,
    discountPercent: 23,
    stock: 22,
    rating: 4.6,
    reviewsCount: 81,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
    additionalImages: [
      'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1546938576-6e6a64f317cc?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1577733966973-d680bffd2e80?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Mochila ergonómica repelente al agua con compartimento acolchado reforzado para laptop de hasta 15.6 pulgadas, puerto de carga USB externo e interior organizado antirrobo.',
    isBestSeller: false,
    tags: ['mochila', 'laptop', 'moda', 'viajes', 'trabajo'],
    specs: {
      'Capacidad': '25 Litros',
      'Laptop compatible': 'Hasta 15.6 pulgadas',
      'Material': 'Poliéster Oxford Impermeable',
      'Puerto USB': 'Sí, integrado'
    }
  },
  {
    id: 'prod-5',
    name: 'Parlante Bluetooth Portátil Waterproof MegaBass 30W',
    category: 'Audio & Sonido',
    brand: 'JBLife',
    priceUYU: 3290,
    originalPriceUYU: 3990,
    discountPercent: 17,
    stock: 12,
    rating: 4.8,
    reviewsCount: 154,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80',
    additionalImages: [
      'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Sonido potente y envolvente de 30W con radiadores pasivos de graves. Certificación de protección IPX7 contra agua y polvo. Batería de 18 horas continuo e interconexión PartySync.',
    isBestSeller: true,
    isFlashDeal: true,
    flashDealEndTime: new Date(Date.now() + 24 * 3600 * 1000).toISOString(),
    tags: ['parlante', 'bluetooth', 'musica', 'impermeable', 'fiesta'],
    specs: {
      'Potencia': '30W RMS',
      'Certificación': 'IPX7 Resistente al agua',
      'Autonomía': '18 horas',
      'Conexión TWS': 'Emparejamiento estéreo'
    }
  },
  {
    id: 'prod-6',
    name: 'Lámpara de Escritorio LED Smart Touch con Carga Inalámbrica',
    category: 'Hogar & Cocina',
    brand: 'LumiTech',
    priceUYU: 1490,
    originalPriceUYU: 1990,
    discountPercent: 25,
    stock: 18,
    rating: 4.5,
    reviewsCount: 43,
    image: 'https://images.unsplash.com/photo-1534349762230-e0cadf78f5da?auto=format&fit=crop&w=800&q=80',
    additionalImages: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1517991104123-1d56a6e81ed9?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Lámpara LED regulable con 5 modos de temperatura de color y 10 niveles de brillo. Base con cargador Qi inalámbrico rápido de 10W integrado para smartphones.',
    isBestSeller: false,
    tags: ['lampara', 'escritorio', 'led', 'cargador', 'oficina'],
    specs: {
      'Brillo': '500 Lúmenes regulable',
      'Carga inalámbrica': '10W Qi Fast Charge',
      'Temperaturas': '2700K - 6500K',
      'Temporizador': '30 / 60 minutos'
    }
  },
  {
    id: 'prod-7',
    name: 'Teclado Mecánico RGB Custom Gamer Switch Red',
    category: 'Tecnología',
    brand: 'KeyForge',
    priceUYU: 3890,
    originalPriceUYU: 4690,
    discountPercent: 17,
    stock: 7,
    rating: 4.9,
    reviewsCount: 88,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80',
    additionalImages: [
      'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1563191911-e65f8655ebf9?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Teclado mecánico gamer formato 75% hot-swappable con interruptores rojos lineales ultrasilenciosos, retroiluminación RGB de 18 efectos dinámicos y chasis de aluminio.',
    isBestSeller: true,
    tags: ['teclado', 'gaming', 'rgb', 'mecanico', 'tecnologia'],
    specs: {
      'Switches': 'Outemu Red Hot-Swappable',
      'Retroiluminación': 'RGB Per-Key 16.8M',
      'Estructura': 'Gasket Mount insonorizado',
      'Cable': 'USB-C mallado removible'
    }
  },
  {
    id: 'prod-8',
    name: 'Zapatillas Running Cloud Speed Cushioned',
    category: 'Deporte & Fitness',
    brand: 'AeroRun',
    priceUYU: 3490,
    originalPriceUYU: 4290,
    discountPercent: 18,
    stock: 15,
    rating: 4.7,
    reviewsCount: 76,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
    additionalImages: [
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Diseñadas para máximo confort en entrenamientos diarios. Suela con tecnología CloudFoam para absorción de impactos, capellada de malla transpirable y tracción antideslizante.',
    isBestSeller: false,
    tags: ['zapatillas', 'running', 'deporte', 'calzado', 'fitness'],
    specs: {
      'Suela': 'CloudFoam + Goma de alta abrasión',
      'Capellada': 'Mesh Ultra-Transpirable',
      'Uso': 'Asfalto y Gimnasio',
      'Peso': '240g por calzado'
    }
  },
  {
    id: 'prod-9',
    name: 'Freidora de Aire Smart AirFryer XL 5.5L Digital',
    category: 'Hogar & Cocina',
    brand: 'CookMaster',
    priceUYU: 4890,
    originalPriceUYU: 5990,
    discountPercent: 18,
    stock: 3,
    rating: 4.9,
    reviewsCount: 210,
    image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=800&q=80',
    additionalImages: [
      'https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1556911073-38141963c9e0?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Cocina de forma saludable con hasta un 85% menos de grasa. Capacidad familiar de 5.5 litros, pantalla táctil LED con 8 programas preestablecidos y canasta antiadherente libre de PFOA.',
    isBestSeller: true,
    isFlashDeal: true,
    flashDealEndTime: new Date(Date.now() + 8 * 3600 * 1000).toISOString(),
    tags: ['airfryer', 'freidora', 'cocina', 'saludable', 'hogar'],
    specs: {
      'Capacidad': '5.5 Litros',
      'Potencia': '1700W',
      'Control de temp': '80°C - 200°C',
      'Garantía': '12 meses'
    }
  },
  {
    id: 'prod-10',
    name: 'Botella Térmica Stainless Steel Vacuum 1L',
    category: 'Deporte & Fitness',
    brand: 'HydroSteel',
    priceUYU: 1190,
    originalPriceUYU: 1490,
    discountPercent: 20,
    stock: 25,
    rating: 4.8,
    reviewsCount: 92,
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80',
    additionalImages: [
      'https://images.unsplash.com/photo-1589365278144-c9e705f843ba?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Botella de doble pared aislada al vacío de acero inoxidable 18/8. Mantiene bebidas frías por 24 horas o calientes por 12 horas. 100% libre de BPA y con tapa antiderrames.',
    isBestSeller: false,
    tags: ['botella', 'termica', 'deporte', 'camping', 'mate'],
    specs: {
      'Capacidad': '1000 ml',
      'Aislamiento': 'Doble pared de vacío',
      'Material': 'Acero Inoxidable 18/8 BPA Free',
      'Tapa': 'Pico deportivo + asa de transporte'
    }
  }
];

export const URUGUAY_DEPARTMENTS: DepartmentShipping[] = [
  { code: 'MVD', name: 'Montevideo', costUYU: 190, estimatedDays: '24 hs hábiles' },
  { code: 'CAN', name: 'Canelones', costUYU: 220, estimatedDays: '24 - 48 hs hábiles' },
  { code: 'MAL', name: 'Maldonado (Punta del Este / San Carlos)', costUYU: 250, estimatedDays: '24 - 48 hs hábiles' },
  { code: 'ROC', name: 'Rocha', costUYU: 280, estimatedDays: '48 hs hábiles' },
  { code: 'COL', name: 'Colonia', costUYU: 250, estimatedDays: '24 - 48 hs hábiles' },
  { code: 'SLT', name: 'Salto', costUYU: 290, estimatedDays: '48 - 72 hs hábiles' },
  { code: 'PYS', name: 'Paysandú', costUYU: 290, estimatedDays: '48 - 72 hs hábiles' },
  { code: 'SJO', name: 'San José', costUYU: 240, estimatedDays: '24 - 48 hs hábiles' },
  { code: 'OTR', name: 'Interior del País (Resto de departamentos)', costUYU: 290, estimatedDays: '48 - 72 hs hábiles' }
];

export const VALID_COUPONS: Coupon[] = [
  {
    code: 'SANDU10',
    type: 'percent',
    value: 10,
    minPurchaseUYU: 1000,
    description: '10% de descuento en compras mayores a $1.000 UYU'
  },
  {
    code: 'ENVIOGRATIS',
    type: 'freeship',
    value: 100,
    minPurchaseUYU: 1500,
    description: 'Envío Gratis a todo Uruguay en compras mayores a $1.500 UYU'
  },
  {
    code: 'SANDU2026',
    type: 'fixed',
    value: 500,
    minPurchaseUYU: 3000,
    description: '$500 UYU de descuento directo en compras mayores a $3.000 UYU'
  }
];

export const EXCHANGE_RATES = {
  UYU: 1,
  USD: 0.025, // 1 USD = 40 UYU
  BRL: 0.133  // 1 BRL = 7.5 UYU
};

export const ANNOUNCEMENTS = [
  "🚚 Envíos Gratis a todo Uruguay en compras desde $2.000 UYU",
  "💳 Hasta 12 cuotas sin recargo con todas las tarjetas de crédito",
  "⭐ Sistema exclusivo de Favoritos: guarda, organiza y sincroniza tus compras",
  "📲 Atención directa y asesoramiento personalizado por WhatsApp al 098 393 406"
];
