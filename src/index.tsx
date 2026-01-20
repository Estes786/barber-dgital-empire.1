import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { serveStatic } from 'hono/cloudflare-workers'

// Type definitions for Cloudflare bindings
type Bindings = {
  DB?: D1Database;
  KV?: KVNamespace;
  R2?: R2Bucket;
}

const app = new Hono<{ Bindings: Bindings }>()

// Enable CORS for API routes
app.use('/api/*', cors())

// Serve static files from /static/* path
app.use('/static/*', serveStatic({ root: './public' }))

// ============================================================================
// API ROUTES - Backend Logic
// ============================================================================

// Health check endpoint
app.get('/api/health', (c) => {
  return c.json({ 
    status: 'ok', 
    service: 'Barbershop DNA API',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  })
})

// Get all barbers (sample endpoint)
app.get('/api/barbers', async (c) => {
  // TODO: Implement database query
  return c.json({ 
    success: true,
    data: [
      {
        id: 1,
        name: 'Fadli Barbershop',
        location: 'Jakarta Selatan',
        rating: 4.8,
        price_range: 'Rp 20.000 - Rp 50.000'
      }
    ]
  })
})

// Get barber by ID
app.get('/api/barbers/:id', async (c) => {
  const id = c.req.param('id')
  // TODO: Implement database query
  return c.json({ 
    success: true,
    data: {
      id,
      name: 'Fadli Barbershop',
      description: 'Professional barbershop with modern style',
      location: 'Jakarta Selatan',
      rating: 4.8,
      services: [
        { name: 'Haircut', price: 30000, duration: 30 },
        { name: 'Beard Trim', price: 20000, duration: 15 }
      ]
    }
  })
})

// ============================================================================
// FRONTEND ROUTES - HTML Pages
// ============================================================================

// Home Page - Customer Landing
app.get('/', (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="id">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Barbershop DNA - Platform Booking Barbershop #1 di Indonesia</title>
        <meta name="description" content="Temukan barbershop terbaik dan booking online dengan mudah. Platform digital marketplace untuk barber dan customer di Indonesia.">
        
        <!-- Tailwind CSS -->
        <script src="https://cdn.tailwindcss.com"></script>
        
        <!-- Font Awesome Icons -->
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
        
        <!-- Custom Styles -->
        <link href="/static/styles.css" rel="stylesheet">
        
        <!-- Tailwind Custom Config -->
        <script>
          tailwind.config = {
            theme: {
              extend: {
                colors: {
                  'barber-gold': '#FFD700',
                  'barber-black': '#1a1a1a',
                  'barber-red': '#DC2626'
                }
              }
            }
          }
        </script>
    </head>
    <body class="bg-gray-50">
        
        <!-- Navigation -->
        <nav class="bg-barber-black text-white shadow-lg fixed w-full z-50">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex justify-between items-center h-16">
                    <div class="flex items-center">
                        <i class="fas fa-cut text-barber-gold text-2xl mr-3"></i>
                        <span class="text-xl font-bold">Barbershop DNA</span>
                    </div>
                    <div class="hidden md:flex space-x-6">
                        <a href="/" class="hover:text-barber-gold transition">Beranda</a>
                        <a href="/explore" class="hover:text-barber-gold transition">Cari Barber</a>
                        <a href="/how-it-works" class="hover:text-barber-gold transition">Cara Kerja</a>
                        <a href="/for-barbers" class="hover:text-barber-gold transition">Untuk Barber</a>
                    </div>
                    <div class="flex space-x-3">
                        <button onclick="location.href='/login'" class="px-4 py-2 border border-barber-gold text-barber-gold rounded-lg hover:bg-barber-gold hover:text-barber-black transition">
                            Masuk
                        </button>
                        <button onclick="location.href='/register'" class="px-4 py-2 bg-barber-gold text-barber-black rounded-lg hover:bg-yellow-500 transition font-semibold">
                            Daftar
                        </button>
                    </div>
                </div>
            </div>
        </nav>

        <!-- Hero Section -->
        <section class="pt-24 pb-16 bg-gradient-to-br from-barber-black via-gray-900 to-barber-black text-white">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h1 class="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                            Temukan Barber <span class="text-barber-gold">Terbaik</span> di Sekitarmu
                        </h1>
                        <p class="text-xl text-gray-300 mb-8">
                            Platform marketplace #1 yang menghubungkan customer dengan barbershop profesional. 
                            Booking online, pembayaran digital, dan dapatkan loyalty rewards!
                        </p>
                        <div class="flex flex-col sm:flex-row gap-4">
                            <button onclick="location.href='/explore'" class="px-8 py-4 bg-barber-gold text-barber-black rounded-lg font-bold text-lg hover:bg-yellow-500 transition flex items-center justify-center">
                                <i class="fas fa-search mr-2"></i>
                                Cari Barber Sekarang
                            </button>
                            <button onclick="location.href='/for-barbers'" class="px-8 py-4 border-2 border-barber-gold text-barber-gold rounded-lg font-bold text-lg hover:bg-barber-gold hover:text-barber-black transition flex items-center justify-center">
                                <i class="fas fa-store mr-2"></i>
                                Daftar Sebagai Barber
                            </button>
                        </div>
                        
                        <!-- Stats -->
                        <div class="grid grid-cols-3 gap-6 mt-12">
                            <div class="text-center">
                                <div class="text-3xl font-bold text-barber-gold">500+</div>
                                <div class="text-sm text-gray-400">Barbershop</div>
                            </div>
                            <div class="text-center">
                                <div class="text-3xl font-bold text-barber-gold">10K+</div>
                                <div class="text-sm text-gray-400">Customers</div>
                            </div>
                            <div class="text-center">
                                <div class="text-3xl font-bold text-barber-gold">50K+</div>
                                <div class="text-sm text-gray-400">Bookings</div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="hidden md:block">
                        <div class="bg-gray-800 rounded-2xl p-8 shadow-2xl">
                            <div class="flex items-center justify-between mb-6">
                                <h3 class="text-2xl font-bold">Quick Booking</h3>
                                <i class="fas fa-calendar-check text-barber-gold text-3xl"></i>
                            </div>
                            <div class="space-y-4">
                                <input type="text" placeholder="Cari barbershop..." class="w-full px-4 py-3 bg-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-barber-gold">
                                <input type="date" class="w-full px-4 py-3 bg-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-barber-gold">
                                <select class="w-full px-4 py-3 bg-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-barber-gold">
                                    <option>Pilih Layanan</option>
                                    <option>Haircut</option>
                                    <option>Beard Trim</option>
                                    <option>Hair Coloring</option>
                                </select>
                                <button class="w-full px-4 py-3 bg-barber-gold text-barber-black rounded-lg font-bold hover:bg-yellow-500 transition">
                                    Booking Sekarang
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Features Section -->
        <section class="py-16 bg-white">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="text-center mb-12">
                    <h2 class="text-4xl font-bold text-gray-900 mb-4">Kenapa Barbershop DNA?</h2>
                    <p class="text-xl text-gray-600">Platform paling lengkap untuk kebutuhan grooming Anda</p>
                </div>
                
                <div class="grid md:grid-cols-3 gap-8">
                    <!-- Feature 1 -->
                    <div class="bg-gray-50 rounded-xl p-8 hover:shadow-xl transition">
                        <div class="w-16 h-16 bg-barber-gold rounded-full flex items-center justify-center mb-6">
                            <i class="fas fa-clock text-3xl text-barber-black"></i>
                        </div>
                        <h3 class="text-2xl font-bold mb-4">Booking 24/7</h3>
                        <p class="text-gray-600">
                            Booking kapan saja, di mana saja. Tidak perlu antri atau telepon. 
                            Sistem otomatis konfirmasi langsung!
                        </p>
                    </div>
                    
                    <!-- Feature 2 -->
                    <div class="bg-gray-50 rounded-xl p-8 hover:shadow-xl transition">
                        <div class="w-16 h-16 bg-barber-gold rounded-full flex items-center justify-center mb-6">
                            <i class="fas fa-credit-card text-3xl text-barber-black"></i>
                        </div>
                        <h3 class="text-2xl font-bold mb-4">Pembayaran Digital</h3>
                        <p class="text-gray-600">
                            Bayar dengan mudah via transfer bank, e-wallet, atau kartu kredit. 
                            Aman dan terpercaya!
                        </p>
                    </div>
                    
                    <!-- Feature 3 -->
                    <div class="bg-gray-50 rounded-xl p-8 hover:shadow-xl transition">
                        <div class="w-16 h-16 bg-barber-gold rounded-full flex items-center justify-center mb-6">
                            <i class="fas fa-gift text-3xl text-barber-black"></i>
                        </div>
                        <h3 class="text-2xl font-bold mb-4">Loyalty Rewards</h3>
                        <p class="text-gray-600">
                            Dapatkan poin setiap booking dan tukar dengan diskon atau layanan gratis. 
                            Makin sering, makin untung!
                        </p>
                    </div>
                </div>
            </div>
        </section>

        <!-- CTA Section for Barbers -->
        <section class="py-16 bg-gradient-to-r from-barber-red to-red-600 text-white">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 class="text-4xl font-bold mb-4">Punya Barbershop?</h2>
                <p class="text-xl mb-8 text-gray-100">
                    Tingkatkan omzet hingga 300% dengan sistem booking online, payment automation, dan loyalty program!
                </p>
                <button onclick="location.href='/for-barbers'" class="px-10 py-4 bg-white text-barber-red rounded-lg font-bold text-lg hover:bg-gray-100 transition">
                    Mulai Gratis Sekarang
                </button>
                <p class="mt-4 text-sm text-gray-100">
                    <i class="fas fa-check-circle mr-2"></i>
                    Free Trial 30 Hari • Tanpa Kartu Kredit • Setup 5 Menit
                </p>
            </div>
        </section>

        <!-- Footer -->
        <footer class="bg-barber-black text-white py-12">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="grid md:grid-cols-4 gap-8">
                    <div>
                        <div class="flex items-center mb-4">
                            <i class="fas fa-cut text-barber-gold text-2xl mr-3"></i>
                            <span class="text-xl font-bold">Barbershop DNA</span>
                        </div>
                        <p class="text-gray-400">
                            Platform marketplace #1 untuk barbershop di Indonesia
                        </p>
                    </div>
                    
                    <div>
                        <h4 class="font-bold mb-4">Customer</h4>
                        <ul class="space-y-2 text-gray-400">
                            <li><a href="/explore" class="hover:text-barber-gold transition">Cari Barber</a></li>
                            <li><a href="/how-it-works" class="hover:text-barber-gold transition">Cara Kerja</a></li>
                            <li><a href="/loyalty" class="hover:text-barber-gold transition">Program Loyalty</a></li>
                        </ul>
                    </div>
                    
                    <div>
                        <h4 class="font-bold mb-4">Barber</h4>
                        <ul class="space-y-2 text-gray-400">
                            <li><a href="/for-barbers" class="hover:text-barber-gold transition">Daftar Sebagai Barber</a></li>
                            <li><a href="/pricing" class="hover:text-barber-gold transition">Pricing</a></li>
                            <li><a href="/features" class="hover:text-barber-gold transition">Features</a></li>
                        </ul>
                    </div>
                    
                    <div>
                        <h4 class="font-bold mb-4">Perusahaan</h4>
                        <ul class="space-y-2 text-gray-400">
                            <li><a href="/about" class="hover:text-barber-gold transition">Tentang Kami</a></li>
                            <li><a href="/contact" class="hover:text-barber-gold transition">Kontak</a></li>
                            <li><a href="/privacy" class="hover:text-barber-gold transition">Privacy Policy</a></li>
                        </ul>
                    </div>
                </div>
                
                <div class="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
                    <p>&copy; 2026 Barbershop DNA. All rights reserved.</p>
                </div>
            </div>
        </footer>

        <!-- Custom JavaScript -->
        <script src="/static/app.js"></script>
    </body>
    </html>
  `)
})

// Explore Barbers Page
app.get('/explore', (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="id">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Cari Barbershop - Barbershop DNA</title>
        <script src="https://cdn.tailwindcss.com"></script>
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
        <script src="https://cdn.jsdelivr.net/npm/axios@1.6.0/dist/axios.min.js"></script>
    </head>
    <body class="bg-gray-50">
        <div class="max-w-7xl mx-auto px-4 py-8">
            <h1 class="text-4xl font-bold mb-8">
                <i class="fas fa-search text-yellow-500 mr-3"></i>
                Cari Barbershop
            </h1>
            
            <!-- Search & Filter -->
            <div class="bg-white rounded-lg shadow-md p-6 mb-8">
                <div class="grid md:grid-cols-3 gap-4">
                    <input type="text" placeholder="Cari nama atau lokasi..." class="px-4 py-2 border rounded-lg">
                    <select class="px-4 py-2 border rounded-lg">
                        <option>Semua Area</option>
                        <option>Jakarta Selatan</option>
                        <option>Jakarta Pusat</option>
                        <option>Jakarta Barat</option>
                    </select>
                    <button class="bg-yellow-500 text-black px-6 py-2 rounded-lg font-bold hover:bg-yellow-600">
                        Cari
                    </button>
                </div>
            </div>
            
            <!-- Barbers List -->
            <div id="barbers-list" class="grid md:grid-cols-3 gap-6">
                <!-- Will be loaded via JavaScript -->
                <div class="text-center py-12 col-span-3">
                    <i class="fas fa-spinner fa-spin text-4xl text-gray-400 mb-4"></i>
                    <p class="text-gray-600">Loading barbershops...</p>
                </div>
            </div>
        </div>
        
        <script>
            // Load barbers on page load
            async function loadBarbers() {
                try {
                    const response = await axios.get('/api/barbers');
                    const barbers = response.data.data;
                    
                    const html = barbers.map(barber => \`
                        <div class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
                            <div class="h-48 bg-gradient-to-br from-yellow-500 to-yellow-600 flex items-center justify-center">
                                <i class="fas fa-store text-6xl text-white"></i>
                            </div>
                            <div class="p-6">
                                <h3 class="text-xl font-bold mb-2">\${barber.name}</h3>
                                <p class="text-gray-600 mb-2">
                                    <i class="fas fa-map-marker-alt mr-2"></i>
                                    \${barber.location}
                                </p>
                                <div class="flex items-center justify-between mb-4">
                                    <div class="flex items-center">
                                        <i class="fas fa-star text-yellow-500 mr-1"></i>
                                        <span class="font-bold">\${barber.rating}</span>
                                    </div>
                                    <span class="text-sm text-gray-600">\${barber.price_range}</span>
                                </div>
                                <button onclick="location.href='/barbers/\${barber.id}'" class="w-full bg-yellow-500 text-black px-4 py-2 rounded-lg font-bold hover:bg-yellow-600 transition">
                                    Lihat Detail
                                </button>
                            </div>
                        </div>
                    \`).join('');
                    
                    document.getElementById('barbers-list').innerHTML = html;
                } catch (error) {
                    console.error('Error loading barbers:', error);
                    document.getElementById('barbers-list').innerHTML = '<p class="text-red-500 text-center col-span-3">Gagal memuat data barbershop</p>';
                }
            }
            
            loadBarbers();
        </script>
    </body>
    </html>
  `)
})

// For Barbers Page
app.get('/for-barbers', (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="id">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Untuk Barber - Barbershop DNA</title>
        <script src="https://cdn.tailwindcss.com"></script>
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
    </head>
    <body class="bg-gray-50">
        <div class="max-w-7xl mx-auto px-4 py-16">
            <div class="text-center mb-16">
                <h1 class="text-5xl font-bold mb-4">
                    Tingkatkan Omzet Barbershop Anda
                    <span class="text-yellow-500">Hingga 300%</span>
                </h1>
                <p class="text-xl text-gray-600 mb-8">
                    Join 500+ barbershop yang sudah meningkatkan revenue dengan Barbershop DNA
                </p>
                <button class="px-10 py-4 bg-yellow-500 text-black rounded-lg font-bold text-lg hover:bg-yellow-600 transition">
                    Mulai Free Trial 30 Hari
                </button>
            </div>
            
            <!-- Pricing Plans -->
            <div class="grid md:grid-cols-4 gap-6 mb-16">
                <div class="bg-white rounded-lg shadow-md p-6">
                    <h3 class="text-2xl font-bold mb-2">Free</h3>
                    <div class="text-4xl font-bold mb-4">Rp 0<span class="text-lg text-gray-600">/bulan</span></div>
                    <ul class="space-y-3 text-gray-600 mb-6">
                        <li><i class="fas fa-check text-green-500 mr-2"></i>10 Booking/bulan</li>
                        <li><i class="fas fa-check text-green-500 mr-2"></i>Basic Analytics</li>
                        <li><i class="fas fa-check text-green-500 mr-2"></i>Customer Database</li>
                    </ul>
                    <button class="w-full border-2 border-yellow-500 text-yellow-600 px-4 py-2 rounded-lg font-bold hover:bg-yellow-50 transition">
                        Mulai Gratis
                    </button>
                </div>
                
                <div class="bg-white rounded-lg shadow-md p-6 border-2 border-yellow-500 relative">
                    <div class="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-yellow-500 text-black px-4 py-1 rounded-full text-sm font-bold">
                        POPULER
                    </div>
                    <h3 class="text-2xl font-bold mb-2">Starter</h3>
                    <div class="text-4xl font-bold mb-4">Rp 199K<span class="text-lg text-gray-600">/bulan</span></div>
                    <ul class="space-y-3 text-gray-600 mb-6">
                        <li><i class="fas fa-check text-green-500 mr-2"></i>100 Booking/bulan</li>
                        <li><i class="fas fa-check text-green-500 mr-2"></i>Advanced Analytics</li>
                        <li><i class="fas fa-check text-green-500 mr-2"></i>WhatsApp Notification</li>
                        <li><i class="fas fa-check text-green-500 mr-2"></i>Loyalty Program</li>
                    </ul>
                    <button class="w-full bg-yellow-500 text-black px-4 py-2 rounded-lg font-bold hover:bg-yellow-600 transition">
                        Pilih Paket
                    </button>
                </div>
                
                <div class="bg-white rounded-lg shadow-md p-6">
                    <h3 class="text-2xl font-bold mb-2">Professional</h3>
                    <div class="text-4xl font-bold mb-4">Rp 499K<span class="text-lg text-gray-600">/bulan</span></div>
                    <ul class="space-y-3 text-gray-600 mb-6">
                        <li><i class="fas fa-check text-green-500 mr-2"></i>Unlimited Booking</li>
                        <li><i class="fas fa-check text-green-500 mr-2"></i>Multi-branch Support</li>
                        <li><i class="fas fa-check text-green-500 mr-2"></i>AI Virtual Try-On</li>
                        <li><i class="fas fa-check text-green-500 mr-2"></i>Priority Support</li>
                    </ul>
                    <button class="w-full border-2 border-yellow-500 text-yellow-600 px-4 py-2 rounded-lg font-bold hover:bg-yellow-50 transition">
                        Pilih Paket
                    </button>
                </div>
                
                <div class="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-lg shadow-md p-6 text-black">
                    <h3 class="text-2xl font-bold mb-2">Enterprise</h3>
                    <div class="text-4xl font-bold mb-4">Custom</div>
                    <ul class="space-y-3 mb-6">
                        <li><i class="fas fa-check mr-2"></i>Everything in Pro</li>
                        <li><i class="fas fa-check mr-2"></i>Custom Branding</li>
                        <li><i class="fas fa-check mr-2"></i>API Access</li>
                        <li><i class="fas fa-check mr-2"></i>Dedicated Support</li>
                    </ul>
                    <button class="w-full bg-black text-white px-4 py-2 rounded-lg font-bold hover:bg-gray-800 transition">
                        Hubungi Sales
                    </button>
                </div>
            </div>
        </div>
    </body>
    </html>
  `)
})

// 404 Handler
app.notFound((c) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="id">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>404 - Page Not Found</title>
        <script src="https://cdn.tailwindcss.com"></script>
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
    </head>
    <body class="bg-gray-50 flex items-center justify-center min-h-screen">
        <div class="text-center">
            <i class="fas fa-exclamation-triangle text-8xl text-yellow-500 mb-6"></i>
            <h1 class="text-6xl font-bold text-gray-900 mb-4">404</h1>
            <p class="text-xl text-gray-600 mb-8">Halaman yang Anda cari tidak ditemukan</p>
            <button onclick="location.href='/'" class="px-8 py-3 bg-yellow-500 text-black rounded-lg font-bold hover:bg-yellow-600 transition">
                <i class="fas fa-home mr-2"></i>
                Kembali ke Beranda
            </button>
        </div>
    </body>
    </html>
  `, 404)
})

// Error Handler
app.onError((err, c) => {
  console.error('Error:', err)
  return c.json({ 
    success: false, 
    error: err.message 
  }, 500)
})

export default app
