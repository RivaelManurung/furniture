import "dotenv/config";
import { PrismaClient, ProductStatus } from '@prisma/client'
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';
import bcrypt from 'bcryptjs'

const url = process.env.DATABASE_URL;
if (!url) {
  throw new Error("DATABASE_URL is missing");
}

const pool = new Pool({ connectionString: url });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('🚀 Seeding database with premium Mebelin furniture data...')

  // 1. Clean existing data
  console.log('🧹 Cleaning old data...')
  await prisma.review.deleteMany()
  await prisma.productImage.deleteMany()
  await prisma.orderItem.deleteMany()
  await prisma.order.deleteMany()
  await prisma.product.deleteMany()
  await prisma.category.deleteMany()
  await prisma.user.deleteMany()

  // 2. Create Admin & Demo Users
  console.log('👤 Creating users...')
  const hashedPassword = await bcrypt.hash('admin123', 10)
  
  await prisma.user.create({
    data: {
      name: 'Admin Mebelin',
      email: 'admin@mebelin.com',
      password: hashedPassword,
      role: 'ADMIN',
    }
  })

  // 3. Create Categories
  console.log('📂 Creating categories...')
  const categoriesData = [
    { name: 'Living Room', slug: 'living-room', isActive: true },
    { name: 'Bedroom', slug: 'bedroom', isActive: true },
    { name: 'Dining Room', slug: 'dining-room', isActive: true },
    { name: 'Workspace', slug: 'workspace', isActive: true },
    { name: 'Decor', slug: 'decor', isActive: true },
  ]

  const categories: any[] = []
  for (const cat of categoriesData) {
    const created = await prisma.category.create({ data: cat })
    categories.push(created)
  }

  const getCat = (slug: string) => categories.find(c => c.slug === slug)?.id!

  // 4. Create Products with Rich HTML Content
  console.log('📦 Creating premium products with rich descriptions...')
  const products = [
    {
      name: 'Sofa L-Shape Modern Royale',
      slug: 'sofa-l-shape-modern-royale',
      description: `<h3>Kenyamanan Maksimal di Ruang Tamu</h3><p>Sofa L-Shape Royale dirancang untuk memberikan pengalaman bersantai yang belum pernah ada sebelumnya. Dengan bahan <b>High-Density Foam</b> dan velvet premium.</p><ul><li><b>Material:</b> Rangka Kayu Mahogani Solid</li><li><b>Kapasitas:</b> 5-6 Orang</li><li><b>Warna:</b> Charcoal Grey</li></ul><p>Cocok untuk menemani waktu berkumpul keluarga Anda.</p>`,
      sku: 'SOF-LSHP-001',
      price: 12500000,
      comparePrice: 15000000,
      stock: 3,
      weight: 85000,
      categoryId: getCat('living-room'),
      status: "ACTIVE" as ProductStatus,
      isFeatured: true,
      material: "Kayu Mahogani & Velvet",
      dimensions: "280 x 180 x 85 cm",
      images: [
        { url: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=1200&auto=format&fit=crop', isPrimary: true },
        { url: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=1200&auto=format&fit=crop', isPrimary: false }
      ]
    },
    {
      name: 'Meja Kopi Carrara Marble',
      slug: 'coffee-table-carrara-marble',
      description: `<h3>Sentuhan Mewah Marmer Carrara</h3><p>Meja kopi eksklusif dengan permukaan marmer asli dari Italia. Kaki meja berbahan besi dengan finishing gold electroplate.</p><ul><li>Anti Gores & Tahan Panas</li><li>Desain Bundar Minimalis</li><li>Mudah Dibersihkan</li></ul>`,
      sku: 'TBL-CF-002',
      price: 3800000,
      comparePrice: 4500000,
      stock: 8,
      weight: 25000,
      categoryId: getCat('living-room'),
      status: "ACTIVE" as ProductStatus,
      isFeatured: true,
      material: "Marmer Carrara & Besi Gold",
      dimensions: "80 x 80 x 45 cm",
      images: [
        { url: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?q=80&w=1200&auto=format&fit=crop', isPrimary: true }
      ]
    },
    {
      name: 'Tempat Tidur Velvet Empress Gold',
      slug: 'bed-velvet-empress-gold',
      description: `<h3>Tidur Nyenyak Layaknya Ratu</h3><p>Tempat tidur berukuran King dengan headboard tinggi yang dilapisi kain velvet lembut dan aksen kancing kristal.</p><ul><li>Ukuran King (180x200 cm)</li><li>Rangka Besi Baja Kuat</li><li>Headboard Empuk</li></ul>`,
      sku: 'BED-VLV-003',
      price: 8900000,
      comparePrice: 10500000,
      stock: 5,
      weight: 95000,
      categoryId: getCat('bedroom'),
      status: "ACTIVE" as ProductStatus,
      isFeatured: true,
      material: "Baja & Velvet Premium",
      dimensions: "190 x 215 x 120 cm",
      images: [
        { url: 'https://images.unsplash.com/photo-1505693414956-4f40f3f24bf7?q=80&w=1200&auto=format&fit=crop', isPrimary: true }
      ]
    },
    {
      name: 'Standing Desk Walnut Pro',
      slug: 'standing-desk-walnut-pro',
      description: `<h3>Tingkatkan Produktivitas Anda</h3><p>Meja kerja dengan sistem elektrik untuk mengatur ketinggian. Cocok untuk Anda yang mengutamakan kesehatan tulang punggung.</p><ul><li>Dual Motor (Smooth & Quiet)</li><li>Memory Preset (4 Ketinggian)</li><li>Bahan Kayu Walnut Solid</li></ul>`,
      sku: 'WSP-DK-004',
      price: 6500000,
      comparePrice: 7200000,
      stock: 12,
      weight: 40000,
      categoryId: getCat('workspace'),
      status: "ACTIVE" as ProductStatus,
      isFeatured: true,
      material: "Solid Walnut & Carbon Steel",
      dimensions: "140 x 70 x 70-120 cm",
      images: [
        { url: 'https://images.unsplash.com/photo-1624916823530-57778da12344?q=80&w=1200&auto=format&fit=crop', isPrimary: true }
      ]
    },
    {
      name: 'Kursi Makan Velvet Emerald',
      slug: 'dining-chair-velvet-emerald',
      description: `<h3>Elegan di Setiap Jamuan</h3><p>Kursi makan dengan warna hijau emerald yang elegan. Memberikan suasana mewah pada ruang makan Anda.</p><ul><li>Kaki Kayu Dicat Hitam</li><li>Padded Seat yang Nyaman</li><li>Mudah Dirawat</li></ul>`,
      sku: 'DNR-CHR-005',
      price: 1200000,
      comparePrice: 0,
      stock: 24,
      weight: 8000,
      categoryId: getCat('dining-room'),
      status: "ACTIVE" as ProductStatus,
      isFeatured: false,
      material: "Velvet & Kayu Solid",
      dimensions: "50 x 55 x 90 cm",
      images: [
        { url: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?q=80&w=1200&auto=format&fit=crop', isPrimary: true }
      ]
    },
    {
      name: 'Lampu Gantung Nordic Sphere',
      slug: 'pendant-nordic-sphere',
      description: `<h3>Cahaya Hangat untuk Hunian Anda</h3><p>Lampu gantung dengan desain bola kaca buram. Memberikan efek cahaya yang lembut dan menenangkan.</p><ul><li>Fitting E27</li><li>Diameter Bola 30 cm</li><li>Panjang Kabel 1.2 Meter (Adjustable)</li></ul>`,
      sku: 'DEC-LGT-006',
      price: 850000,
      comparePrice: 1200000,
      stock: 15,
      weight: 3000,
      categoryId: getCat('decor'),
      status: "ACTIVE" as ProductStatus,
      isFeatured: true,
      material: "Glass & Brass",
      dimensions: "30 x 30 x 30 cm",
      images: [
        { url: 'https://images.unsplash.com/photo-1513506496266-aa6d3b7384b5?q=80&w=1200&auto=format&fit=crop', isPrimary: true }
      ]
    },
    {
      name: 'Lemari Baju Scandinavian Oak',
      slug: 'wardrobe-scandinavian-oak',
      description: `<h3>Organisasi Baju yang Sempurna</h3><p>Lemari 3 pintu dengan desain skandinavia. Dilengkapi dengan cermin panjang di bagian tengah.</p><ul><li>Bahan MDF High Quality</li><li>Warna Light Oak</li><li>Hanger Rail & 4 Rak</li></ul>`,
      sku: 'BED-WRD-007',
      price: 4500000,
      comparePrice: 5000000,
      stock: 4,
      weight: 120000,
      categoryId: getCat('bedroom'),
      status: "ACTIVE" as ProductStatus,
      isFeatured: false,
      material: "MDF & Kayu Oak",
      dimensions: "120 x 55 x 200 cm",
      images: [
        { url: 'https://images.unsplash.com/photo-1558997519-83ea9252edf8?q=80&w=1200&auto=format&fit=crop', isPrimary: true }
      ]
    },
    {
      name: 'Kursi Kerja Executive Leather',
      slug: 'office-chair-executive-leather',
      description: `<h3>Kemewahan untuk Ruang Kerja</h3><p>Kursi executive dengan pelapis kulit asli (Genuine Leather). Memberikan prestise dan kenyamanan ekstra.</p><ul><li>Full Recliner</li><li>Hydraulic Height Adjustment</li><li>Sangat Empuk</li></ul>`,
      sku: 'WSP-CHR-008',
      price: 3900000,
      comparePrice: 4800000,
      stock: 6,
      weight: 18000,
      categoryId: getCat('workspace'),
      status: "ACTIVE" as ProductStatus,
      isFeatured: true,
      material: "Genuine Leather & Besi Chrome",
      dimensions: "70 x 70 x 120-130 cm",
      images: [
        { url: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?q=80&w=1200&auto=format&fit=crop', isPrimary: true }
      ]
    }
  ]

  for (const item of products) {
    const { images, ...prodData } = item
    await prisma.product.create({
      data: {
        ...prodData,
        images: {
          create: images
        }
      }
    })
  }

  console.log('✅ Seeding completed successfully!')
  console.log('🔑 Admin login: admin@mebelin.com / admin123')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
