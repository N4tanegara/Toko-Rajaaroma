lucide.createIcons();

// Data Produk RAJA AROMA
const products = [
    {
        id: 'cendana-oud',
        name: 'Cendana Oud & Vanilla',
        category: 'woody',
        categoryLabel: 'Woody & Oud',
        volume: '50 ml • Extrait de Parfum',
        price: 85000,
        unit: '',
        image: 'asset/kayu_cendana_parfume.jfif',
        tagline: 'Hangat, berwibawa, dan berkarakter aristokrat.',
        topNotes: 'Cendana oud, Vanilla, Bergamot',
        heartNotes: 'Mawar Damaskus, Amber, Kemenyan',
        baseNotes: 'Ambergris, Cendana Mysore, Leather Halus'
    },
    {
        id: 'sutra-melati',
        name: 'Sutra Melati Kraton',
        category: 'floral',
        categoryLabel: 'Floral & Velvet',
        volume: '50 ml • Extrait de Parfum',
        price: 90000,
        unit: '',
        image: 'asset/Melati_parfume.jpg',
        tagline: 'Kelembutan melati malam berbalut teh putih.',
        topNotes: 'Teh Putih, Pir Segar, Neroli',
        heartNotes: 'Melati Sambac, Tuberose, Peony Putih',
        baseNotes: 'White Musk, Kayu Kasmir, Vanila Madagaskar'
    },
    {
        id: 'aqua-kiss',
        name: 'Aquakiss Fresh',
        category: 'fresh',
        categoryLabel: 'Fresh & Citrus',
        volume: '50 ml • Extrait de Parfum',
        price: 55000,
        unit: '',
        image: 'asset/aquakiss_parfume.jpg',
        tagline: 'Kesegaran pagi yang bersih, tajam, dan elegan.',
        topNotes: 'Bergamot Calabria, Jeruk Mandarin, Daun Mint',
        heartNotes: 'Lavender Prancis',
        baseNotes: 'Fresh Flower, Soft Soap'
    },
    {
        id: 'packet-souvenir',
        name: 'Card Souvenir - (BISA PILIH AROMA)',
        category: 'woody',
        categoryLabel: 'Woody & Oud',
        volume: '50 ml • Extrait de Parfum',
        price: 750000,
        unit: ' /packet',
        image: 'asset/souvenir_1.jfif',
        tagline: 'Sensualitas malam dengan sentuhan rempah manis.',
        topNotes: 'Kayu Manis Ceylon, Pala, Lada Merah Muda',
        heartNotes: 'Resin Benzoin, Tembakau Madu, Iris',
        baseNotes: 'Dark Amber, Tonka Bean, Nilam Aceh'
    },
    {
        id: 'hampers-parfume',
        name: 'Box Souvenir - (BISA PILIH AROMA)',
        category: 'floral',
        categoryLabel: 'Floral & Velvet',
        volume: '50 ml • Extrait de Parfum',
        price: 1550000,
        unit: ' /packet',
        image: 'asset/hampers_1.jfif',
        tagline: 'Romantisme mawar merah dengan sentuhan beludru.',
        topNotes: 'Leci Merah, Blackcurrant, Pink Pepper',
        heartNotes: 'Mawar Turki, Magnolia, Raspberry',
        baseNotes: 'Praline Halus, Patchouli, Soft Musk'
    },
    {
        id: 'gift-card',
        name: 'Gift-card',
        category: 'fresh',
        categoryLabel: 'Fresh & Citrus',
        volume: '50 ml • Extrait de Parfum',
        price: 10000,
        unit: ' /pcs',
        image: 'asset/souvenir_2.jpg',
        tagline: 'Ketenangan angin laut berpadu bunga jeruk.',
        topNotes: 'Sea Salt, Lemon Amalfi, Petitgrain',
        heartNotes: 'Bunga Neroli, Rosemary, Sage',
        baseNotes: 'Driftwood, Ambroxan, White Amber'
    }
];

let cart = [];

function formatRupiah(num) {
    return 'Rp ' + Number(num).toLocaleString('id-ID');
}

// Smooth Scroll Navigation Tanpa Hash (#)
document.querySelectorAll('.nav-scroll').forEach(btn => {
    btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-scroll');
        const el = document.getElementById(targetId);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        const mobileMenu = document.getElementById('mobile-menu');
        if (mobileMenu) mobileMenu.classList.add('hidden');
    });
});

const mobileMenuBtn = document.getElementById('mobile-menu-btn');
if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        document.getElementById('mobile-menu').classList.toggle('hidden');
    });
}

// Render Produk
const productGrid = document.getElementById('product-grid');

function renderProducts(filter = 'all') {
    if (!productGrid) return;
    const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);
    productGrid.innerHTML = filtered.map(product => `
        <article class="product-card bg-alabaster border border-stone-200/90 flex flex-col justify-between group">
            <div>
                <div class="relative aspect-[4/4.5] overflow-hidden bg-sand">
                    <img src="${product.image}" alt="${product.name}" class="product-card-img w-full h-full object-cover">
                    <span class="absolute top-3.5 left-3.5 px-3 py-1 bg-alabaster/95 text-obsidian text-[10px] font-semibold uppercase tracking-[0.15em]">
                        ${product.categoryLabel}
                    </span>
                </div>
                <div class="p-6">
                    <p class="text-[11px] text-stone-500 uppercase tracking-wider">${product.volume}</p>
                    <h3 class="font-serif text-2xl font-bold text-obsidian mt-1">${product.name}</h3>
                    <p class="text-xs text-stone-600 mt-1.5 leading-relaxed">${product.tagline}</p>
                </div>
            </div>
            <div class="px-6 pb-6 pt-2 flex items-center justify-between gap-3 border-t border-stone-100">
                <span class="font-serif text-xl font-bold text-obsidian">${formatRupiah(product.price)}${product.unit}</span>
                <div class="flex items-center gap-2">
                    <button type="button" onclick="openNotesModal('${product.id}')" class="px-3 py-2 text-[11px] font-semibold uppercase tracking-wider border border-stone-300 hover:border-obsidian text-obsidian transition-colors cursor-pointer">
                        Notes
                    </button>
                    <button type="button" onclick="addToCart('${product.id}')" class="px-4 py-2 text-[11px] font-semibold uppercase tracking-wider bg-obsidian hover:bg-stone-800 text-alabaster transition-colors cursor-pointer">
                        + Keranjang
                    </button>
                </div>
            </div>
        </article>
    `).join('');
}
renderProducts();

// Filter Kategori
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => {
            b.classList.remove('active', 'bg-obsidian', 'text-alabaster', 'border-obsidian');
            b.classList.add('border-stone-300', 'text-stone-700');
        });
        btn.classList.add('active', 'bg-obsidian', 'text-alabaster', 'border-obsidian');
        btn.classList.remove('border-stone-300', 'text-stone-700');
        renderProducts(btn.getAttribute('data-filter'));
    });
});

// Modal Piramida Aroma
const notesModal = document.getElementById('notes-modal');
const notesModalContent = document.getElementById('notes-modal-content');

function openNotesModal(productId) {
    const p = products.find(item => item.id === productId);
    if (!p || !notesModal) return;

    notesModalContent.innerHTML = `
        <p class="text-xs font-semibold uppercase tracking-[0.2em] text-gold">${p.categoryLabel}</p>
        <h3 class="font-serif text-3xl font-bold text-obsidian mt-1">${p.name}</h3>
        <p class="text-xs text-stone-500 mt-1">${p.volume} — ${formatRupiah(p.price)}${p.unit}</p>
        <p class="text-sm text-stone-600 mt-4 leading-relaxed">${p.tagline}</p>

        <div class="mt-6 space-y-4 border-t border-stone-200 pt-5">
            <div>
                <span class="text-[11px] font-bold uppercase tracking-widest text-gold block">Top Notes (Kesan Awal 0–30 Menit)</span>
                <p class="text-sm text-obsidian mt-0.5">${p.topNotes}</p>
            </div>
            <div>
                <span class="text-[11px] font-bold uppercase tracking-widest text-gold block">Heart Notes (Karakter Inti 1–5 Jam)</span>
                <p class="text-sm text-obsidian mt-0.5">${p.heartNotes}</p>
            </div>
            <div>
                <span class="text-[11px] font-bold uppercase tracking-widest text-gold block">Base Notes (Jejak Akhir 6–14 Jam)</span>
                <p class="text-sm text-obsidian mt-0.5">${p.baseNotes}</p>
            </div>
        </div>

        <button type="button" onclick="addToCart('${p.id}'); closeNotesModal();" class="mt-7 w-full py-3.5 bg-obsidian hover:bg-stone-800 text-alabaster text-xs font-semibold uppercase tracking-[0.18em] transition-colors cursor-pointer">
            Tambahkan ke Keranjang Belanja
        </button>
    `;
    notesModal.classList.remove('hidden');
}

function closeNotesModal() {
    if (notesModal) notesModal.classList.add('hidden');
}

const closeNotesBtn = document.getElementById('close-notes-modal');
if (closeNotesBtn) closeNotesBtn.addEventListener('click', closeNotesModal);
if (notesModal) {
    notesModal.addEventListener('click', (e) => {
        if (e.target === notesModal) closeNotesModal();
    });
}

// Konsultasi Aroma Quiz (Disesuaikan dengan ID Produk Baru)
let selectedOccasion = 'day';
let selectedVibe = 'fresh';

function updateQuizRecommendation() {
    const quizResult = document.getElementById('quiz-result');
    if (!quizResult) return;

    let recId = 'aqua-kiss';
    if (selectedVibe === 'bold') {
        recId = 'cendana-oud';
    } else if (selectedVibe === 'soft') {
        recId = 'sutra-melati';
    } else if (selectedOccasion === 'evening') {
        recId = 'cendana-oud';
    }

    const p = products.find(item => item.id === recId) || products[0];
    quizResult.innerHTML = `
        <div>
            <span class="text-[10px] font-bold uppercase tracking-[0.2em] text-gold">Rekomendasi Untuk Anda</span>
            <h4 class="font-serif text-2xl font-bold text-obsidian mt-1">${p.name}</h4>
            <p class="text-xs text-stone-600 mt-1">${p.tagline} (${p.topNotes})</p>
        </div>
        <button type="button" onclick="addToCart('${p.id}')" class="px-6 py-3 bg-obsidian hover:bg-stone-800 text-alabaster text-xs font-semibold uppercase tracking-wider shrink-0 transition-colors cursor-pointer">
            Tambah (${formatRupiah(p.price)}${p.unit})
        </button>
    `;
}

document.querySelectorAll('.quiz-opt').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.quiz-opt').forEach(b => {
            b.classList.remove('active', 'bg-obsidian', 'text-alabaster', 'border-obsidian');
            b.classList.add('bg-alabaster', 'text-obsidian', 'border-stone-300');
        });
        btn.classList.add('active', 'bg-obsidian', 'text-alabaster', 'border-obsidian');
        btn.classList.remove('bg-alabaster', 'text-obsidian', 'border-stone-300');
        selectedOccasion = btn.getAttribute('data-val');
        updateQuizRecommendation();
    });
});

document.querySelectorAll('.quiz-vibe-opt').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.quiz-vibe-opt').forEach(b => {
            b.classList.remove('active', 'bg-obsidian', 'text-alabaster', 'border-obsidian');
            b.classList.add('bg-alabaster', 'text-obsidian', 'border-stone-300');
        });
        btn.classList.add('active', 'bg-obsidian', 'text-alabaster', 'border-obsidian');
        btn.classList.remove('bg-alabaster', 'text-obsidian', 'border-stone-300');
        selectedVibe = btn.getAttribute('data-val');
        updateQuizRecommendation();
    });
});
updateQuizRecommendation();

// Keranjang Belanja
function showToast(msg) {
    const toast = document.getElementById('toast');
    const toastText = document.getElementById('toast-text');
    if (!toast || !toastText) return;
    toastText.textContent = msg;
    toast.classList.remove('translate-y-20', 'opacity-0');
    setTimeout(() => {
        toast.classList.add('translate-y-20', 'opacity-0');
    }, 2400);
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }
    updateCartUI();
    showToast(`${product.name} ditambahkan ke keranjang`);
}

function updateQty(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
        cart = cart.filter(i => i.id !== productId);
    }
    updateCartUI();
}

function updateCartUI() {
    const totalCount = cart.reduce((acc, item) => acc + item.qty, 0);
    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);

    const badgeEl = document.getElementById('cart-badge');
    const subtotalEl = document.getElementById('cart-subtotal');
    const container = document.getElementById('cart-items-container');

    if (badgeEl) badgeEl.textContent = totalCount;
    if (subtotalEl) subtotalEl.textContent = formatRupiah(subtotal);
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="h-full flex flex-col items-center justify-center text-center py-12">
                <i data-lucide="shopping-bag" class="w-8 h-8 text-stone-400 mb-3"></i>
                <p class="font-serif text-xl text-obsidian">Keranjang belanja Anda masih kosong</p>
                <p class="text-xs text-stone-500 mt-1">Pilih koleksi parfum RAJA AROMA untuk memulai.</p>
            </div>
        `;
    } else {
        container.innerHTML = cart.map(item => `
            <div class="flex gap-4 pb-4 border-b border-stone-200">
                <img src="${item.image}" alt="${item.name}" class="w-16 h-20 object-cover bg-sand shrink-0">
                <div class="flex-1">
                    <h4 class="font-serif text-lg font-bold text-obsidian leading-tight">${item.name}</h4>
                    <p class="text-xs text-stone-500 mt-0.5">${formatRupiah(item.price)}${item.unit}</p>
                    <div class="flex items-center gap-3 mt-2.5">
                        <button type="button" onclick="updateQty('${item.id}', -1)" class="w-6 h-6 border border-stone-300 text-xs font-bold cursor-pointer">-</button>
                        <span class="text-xs font-semibold">${item.qty}</span>
                        <button type="button" onclick="updateQty('${item.id}', 1)" class="w-6 h-6 border border-stone-300 text-xs font-bold cursor-pointer">+</button>
                    </div>
                </div>
            </div>
        `).join('');
    }
    lucide.createIcons();
}
updateCartUI();

const cartDrawer = document.getElementById('cart-drawer');
const cartOpenBtn = document.getElementById('cart-open-btn');
const cartCloseBtn = document.getElementById('cart-close-btn');

if (cartOpenBtn && cartDrawer) {
    cartOpenBtn.addEventListener('click', () => cartDrawer.classList.remove('hidden'));
}
if (cartCloseBtn && cartDrawer) {
    cartCloseBtn.addEventListener('click', () => cartDrawer.classList.add('hidden'));
}
if (cartDrawer) {
    cartDrawer.addEventListener('click', (e) => {
        if (e.target === cartDrawer) cartDrawer.classList.add('hidden');
    });
}

const checkoutBtn = document.getElementById('checkout-btn');
if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            showToast('Pilih produk terlebih dahulu');
            return;
        }
        const lines = cart.map(i => `- ${i.name} (${i.qty}x) : ${formatRupiah(i.price * i.qty)}`).join('%0A');
        const total = formatRupiah(cart.reduce((acc, i) => acc + i.price * i.qty, 0));
        const text = `Halo RAJA AROMA, saya ingin memesan koleksi berikut:%0A%0A${lines}%0A%0ATotal: ${total}`;
        window.open(`https://wa.me/6282338219607?text=${text}`, '_blank');
    });
}