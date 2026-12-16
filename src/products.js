// price: null = consultar. status: 'consultar', 'disponible', 'agotado'.
const catalog = [
  ['proyector', 'Proyector de luces navideñas', 'Navidad', null, 'Proyecta figuras navideñas en paredes y techos. Conexión USB.', 'consultar'],
  ['velas', 'Pack de 4 velas LED navideñas', 'Navidad', 28, 'Pilas incluidas · Sin llama real · Decoración navideña', 'disponible'],
  ['mesa', 'Camino de mesa navideño', 'Navidad', null, 'Diseño Merry Christmas. 35 × 180 cm.', 'consultar'],
  ['cortina', 'Cortina de 300 luces LED', 'Navidad', 20, 'Multicolor, 3 × 3 metros, 8 modos y conexión USB.', 'agotado'],
  ['posavasos', 'Set de 6 posavasos', 'Navidad', null, 'Diseños navideños redondos.', 'consultar'],
  ['placas', 'Placas decorativas navideñas', 'Navidad', null, 'Set de dos piezas de madera artificial.', 'consultar'],
  ['magnetica', 'Funda transparente magnética', 'Accesorios', 30, 'Modelos iPhone 13 y 17 Pro. Consulta disponibilidad por modelo.', 'consultar'],
  ['naranja', 'Funda naranja iPhone 17 Pro', 'Accesorios', null, 'Diseño naranja con acabado esmerilado.', 'consultar'],
  ['morado', 'Funda leopardo iPhone 17 Pro', 'Accesorios', null, 'Estampado en púrpura claro.', 'consultar'],
  ['celeste', 'Funda leopardo iPhone 15 Pro', 'Accesorios', null, 'Estampado celeste. Imagen referencial.', 'consultar'],
  ['montana', 'Funda California Highways', 'Accesorios', null, 'TPU negro. Modelos iPhone 14 y 15 Pro.', 'consultar'],
  ['pasamontanas', 'Pasamontañas unisex', 'Accesorios', 25, 'Capucha ajustable y cobertura facial. Consulta colores.', 'consultar'],
  ['microfono', 'Micrófono inalámbrico Lavalier', 'Tecnología', null, 'Versión para iPhone con conector Lightning.', 'consultar'],
  ['mascotas', 'Cepillo de baño para mascotas', 'Mascotas', null, 'Silicona con dispensador de champú incorporado.', 'consultar'],
  ['rodillo', 'Rodillo de hielo facial', 'Bienestar', null, 'Accesorio de cuidado facial. Consulta colores.', 'consultar']
];

export const products = catalog.map(([id, name, category, price, description, status]) => ({
  id, name, category, price, description, status,
  image: `/products/${id}.webp`,
  ...(id === 'velas' && {
    media: [
      { type: 'image', src: '/products/velas/vela1.png', alt: 'Velas LED navideñas encendidas' },
      { type: 'image', src: '/products/velas/vela2.png', alt: 'Detalle del pack de velas LED' },
      { type: 'image', src: '/products/velas/vela3.png', alt: 'Diseños navideños de las velas LED' },
      { type: 'image', src: '/products/velas/vela4.png', alt: 'Pack completo de cuatro velas LED' },
      { type: 'video', src: '/videos/velas-led.mp4', poster: '/products/velas.webp' }
    ]
  })
}));
