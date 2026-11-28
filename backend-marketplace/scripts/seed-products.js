require('dotenv').config();
const { sequelize, Category, Product } = require('../src/models');

const unsplash = (id) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=80`;

const picsum = (nombre) =>
  `https://picsum.photos/seed/${encodeURIComponent(
    nombre.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
  )}/800/800`;

const categories = ['Laptops', 'Celulares', 'Audio', 'Monitores', 'Accesorios', 'Gaming'];

// Cada producto tiene fotos candidatas de Unsplash (en orden de preferencia).
// Se usa la primera que responda 200 con content-type image/*.
const products = [
  // Laptops
  {
    nombre: 'Lenovo IdeaPad Slim 5 14"',
    precio: 3299.0,
    descripcion: 'Laptop ultradelgada con procesador AMD Ryzen 7, 16 GB de RAM y SSD de 512 GB. Ideal para trabajo y estudio con batería para todo el día.',
    categoria: 'Laptops',
    imagenes: ['1588872657578-7efd1f1555ed', '1496181133206-80ce9b88a853']
  },
  {
    nombre: 'ASUS Vivobook 15',
    precio: 2199.0,
    descripcion: 'Pantalla Full HD de 15.6 pulgadas, Intel Core i5 de 12.ª generación y teclado numérico completo.',
    categoria: 'Laptops',
    imagenes: ['1593642632823-8f785ba67e45', '1541807084-5c52b6b3adef']
  },
  {
    nombre: 'Apple MacBook Air 13" M3',
    precio: 5999.0,
    descripcion: 'El chip M3 ofrece gran rendimiento sin ventiladores. Pantalla Liquid Retina y hasta 18 horas de autonomía.',
    categoria: 'Laptops',
    imagenes: ['1611186871348-b1ce696e52c9', '1517336714731-489689fd1ca8']
  },
  // Celulares
  {
    nombre: 'Samsung Galaxy A55 5G 256 GB',
    precio: 1599.0,
    descripcion: 'Pantalla Super AMOLED de 6.6 pulgadas a 120 Hz y cámara principal de 50 MP con estabilización óptica.',
    categoria: 'Celulares',
    imagenes: ['1610945265064-0e34e5519bbf', '1511707171634-5f897ff02aa9']
  },
  {
    nombre: 'Xiaomi Redmi Note 13 Pro',
    precio: 1199.0,
    descripcion: 'Cámara de 200 MP y carga rápida de 67 W. Una opción potente a precio accesible.',
    categoria: 'Celulares',
    imagenes: ['1598327105666-5b89351aff97', '1511707171634-5f897ff02aa9']
  },
  {
    nombre: 'Apple iPhone 15 128 GB',
    precio: 3899.0,
    descripcion: 'Dynamic Island, cámara de 48 MP y conector USB-C. Diseño de aluminio con vidrio teñido.',
    categoria: 'Celulares',
    imagenes: ['1592750475338-74b7b21085ab', '1565849904461-04a58ad377e0']
  },
  // Audio
  {
    nombre: 'Sony WH-1000XM5',
    precio: 1499.0,
    descripcion: 'Audífonos over-ear con una de las mejores cancelaciones de ruido del mercado y hasta 30 horas de batería.',
    categoria: 'Audio',
    imagenes: ['1546435770-a3e426bf472b', '1505740420928-5e560c06d30e']
  },
  {
    nombre: 'Parlante JBL Flip 6',
    precio: 499.0,
    descripcion: 'Parlante Bluetooth portátil resistente al agua y al polvo (IP67). Sonido potente con graves profundos.',
    categoria: 'Audio',
    imagenes: ['1608043152269-423dbba4e7e1', '1545454675-3531b543be5d']
  },
  {
    nombre: 'Apple AirPods Pro (2.ª generación)',
    precio: 1049.0,
    descripcion: 'Audífonos in-ear con cancelación activa de ruido, audio espacial y estuche de carga MagSafe.',
    categoria: 'Audio',
    imagenes: ['1572569511254-d8f925fe2cbb', '1600294037681-c80b4cb5b434']
  },
  // Monitores
  {
    nombre: 'Samsung Odyssey G5 32" curvo',
    precio: 1299.0,
    descripcion: 'Monitor gamer curvo QHD de 165 Hz con 1 ms de respuesta. Pensado para partidas rápidas e inmersivas.',
    categoria: 'Monitores',
    imagenes: ['1593640408182-31c70c8268f5', '1600861194942-f883de0dfe96']
  },
  {
    nombre: 'Dell P2422H 24"',
    precio: 749.0,
    descripcion: 'Monitor IPS Full HD con base ajustable en altura y giro. Perfecto para oficina y largas jornadas.',
    categoria: 'Monitores',
    imagenes: ['1547119957-637f8679db1e', '1614624532983-4ce03382d63d']
  },
  {
    nombre: 'LG 27UL500 27" 4K',
    precio: 1099.0,
    descripcion: 'Resolución 4K UHD con HDR10 y cobertura sRGB del 98 %. Excelente para edición de fotos y video.',
    categoria: 'Monitores',
    imagenes: ['1551645120-d70bfe84c826', '1619953942547-233eab5a70d6']
  },
  // Accesorios
  {
    nombre: 'Mouse Logitech MX Master 3S',
    precio: 449.0,
    descripcion: 'Mouse ergonómico con clics silenciosos, sensor de 8000 DPI y scroll electromagnético ultrarrápido.',
    categoria: 'Accesorios',
    imagenes: ['1615663245857-ac93bb7c39e7', '1527864550417-7fd91fc51a46']
  },
  {
    nombre: 'Teclado mecánico Keychron K2',
    precio: 399.0,
    descripcion: 'Teclado mecánico compacto al 75 % con conexión Bluetooth y cable, compatible con Mac y Windows.',
    categoria: 'Accesorios',
    imagenes: ['1618384887929-16ec33fab9ef', '1587829741301-dc798b83add3']
  },
  {
    nombre: 'Mouse inalámbrico Logitech M170',
    precio: 49.9,
    descripcion: 'Mouse sencillo y confiable con receptor USB. Su pila dura hasta 12 meses.',
    categoria: 'Accesorios',
    imagenes: ['1527864550417-7fd91fc51a46', '1615663245857-ac93bb7c39e7']
  },
  // Gaming
  {
    nombre: 'Consola PlayStation 5 Slim',
    precio: 2699.0,
    descripcion: 'Juegos en 4K con SSD ultrarrápido y el control DualSense con respuesta háptica.',
    categoria: 'Gaming',
    imagenes: ['1606144042614-b2417e99c4e3', '1486401899868-0e435ed85128']
  },
  {
    nombre: 'Nintendo Switch OLED',
    precio: 1599.0,
    descripcion: 'Pantalla OLED de 7 pulgadas con colores intensos. Juega en el televisor o en modo portátil.',
    categoria: 'Gaming',
    imagenes: ['1578303512597-81e6cc155b3e']
  },
  {
    nombre: 'Control inalámbrico Xbox',
    precio: 279.0,
    descripcion: 'Control con agarre texturizado y conexión Bluetooth. Funciona con Xbox, PC y dispositivos móviles.',
    categoria: 'Gaming',
    imagenes: ['1600080972464-8e5f35f63d08', '1612287230202-1ff1d85d1bdf']
  }
];

// Verifica que la URL responda 200 con content-type image/*
const isValidImage = async (url) => {
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(15000) });
    const type = res.headers.get('content-type') || '';
    if (res.body) await res.body.cancel();
    return res.status === 200 && type.startsWith('image/');
  } catch {
    return false;
  }
};

const resolveImage = async (product) => {
  for (const id of product.imagenes) {
    const url = unsplash(id);
    if (await isValidImage(url)) return { url, source: 'unsplash' };
  }
  return { url: picsum(product.nombre), source: 'picsum' };
};

const seedProducts = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync();

    // Verificar imágenes antes de tocar la base de datos
    const resolved = [];
    for (const product of products) {
      resolved.push({ ...product, image: await resolveImage(product) });
    }

    await sequelize.transaction(async (transaction) => {
      await Product.destroy({ where: {}, transaction });
      await Category.destroy({ where: {}, transaction });

      const created = await Category.bulkCreate(
        categories.map((nombre) => ({ nombre })),
        { transaction }
      );
      const categoryIds = Object.fromEntries(created.map((c) => [c.nombre, c.id]));

      await Product.bulkCreate(
        resolved.map((p) => ({
          nombre: p.nombre,
          precio: p.precio,
          descripcion: p.descripcion,
          CategoryId: categoryIds[p.categoria],
          ImageUrl: p.image.url
        })),
        { transaction, validate: true }
      );
    });

    const unsplashCount = resolved.filter((p) => p.image.source === 'unsplash').length;
    const picsumCount = resolved.length - unsplashCount;
    console.log(`Categorías creadas: ${categories.length}`);
    console.log(`Productos creados: ${resolved.length}`);
    console.log(`Imágenes Unsplash validadas (200 + image/*): ${unsplashCount}`);
    console.log(`Imágenes de respaldo (picsum): ${picsumCount}`);
  } catch (error) {
    console.error('Error al crear productos de prueba:', error);
    process.exitCode = 1;
  } finally {
    await sequelize.close();
  }
};

seedProducts();
