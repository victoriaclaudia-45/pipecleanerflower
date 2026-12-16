/**
 * PipeCleanerFlower Studio - Shared Shopping Cart Logic (LocalStorage)
 */

const WHATSAPP_PHONE = "6283821738777"; // Ganti dengan nomor WhatsApp Anda

// Ambil data keranjang dari LocalStorage
function getCart() {
    try {
        const cart = localStorage.getItem('pcf_cart');
        return cart ? JSON.parse(cart) : [];
    } catch (e) {
        console.error("Gagal membaca keranjang:", e);
        return [];
    }
}

// Simpan data keranjang ke LocalStorage
function saveCart(cart) {
    try {
        localStorage.setItem('pcf_cart', JSON.stringify(cart));
        updateCartBadge();
    } catch (e) {
        console.error("Gagal menyimpan keranjang:", e);
    }
}

// Tambah item ke keranjang
function addToCart(product) {
    const cart = getCart();
    const existingIndex = cart.findIndex(item => item.id === product.id);

    if (existingIndex > -1) {
        cart[existingIndex].quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            priceNum: product.priceNum,
            image: product.image,
            quantity: 1
        });
    }

    saveCart(cart);
    showCartToast(product.name);
}

// Ubah jumlah item
function updateCartQuantity(id, delta) {
    let cart = getCart();
    const item = cart.find(i => i.id === id);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
        cart = cart.filter(i => i.id !== id);
    }

    saveCart(cart);
    if (typeof renderCartTable === 'function') {
        renderCartTable();
    }
}

// Hapus item dari keranjang
function removeCartItem(id) {
    let cart = getCart();
    cart = cart.filter(i => i.id !== id);
    saveCart(cart);
    if (typeof renderCartTable === 'function') {
        renderCartTable();
    }
}

// Hitung total harga
function getCartTotal() {
    const cart = getCart();
    return cart.reduce((total, item) => total + (item.priceNum * item.quantity), 0);
}

// Format Rupiah
function formatRupiah(number) {
    return 'Rp ' + number.toLocaleString('id-ID');
}

// Update angka badge keranjang di navbar
function updateCartBadge() {
    const cart = getCart();
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const badges = document.querySelectorAll('.cart-badge');
    
    badges.forEach(badge => {
        badge.textContent = totalCount;
        if (totalCount > 0) {
            badge.classList.remove('hidden');
        } else {
            badge.classList.add('hidden');
        }
    });
}

// Notifikasi Toast ketika produk berhasil ditambahkan
function showCartToast(productName) {
    let toast = document.getElementById('cart-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'cart-toast';
        toast.className = 'fixed bottom-24 right-6 z-50 bg-gray-900 text-white px-5 py-3.5 rounded-2xl shadow-2xl flex items-center space-x-3 transition-all duration-300 transform translate-y-10 opacity-0 pointer-events-none';
        toast.innerHTML = `
            <div class="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <i data-lucide="check" class="w-4 h-4"></i>
            </div>
            <div>
                <p class="text-xs font-semibold" id="cart-toast-title">Buket Ditambahkan!</p>
                <p class="text-[11px] text-gray-300" id="cart-toast-desc"></p>
            </div>
            <a href="cart.html" class="ml-2 text-xs text-primary font-bold hover:underline">Lihat Keranjang &rarr;</a>
        `;
        document.body.appendChild(toast);
        if (window.lucide) lucide.createIcons();
    }

    document.getElementById('cart-toast-desc').textContent = productName;
    toast.classList.remove('translate-y-10', 'opacity-0', 'pointer-events-none');
    toast.classList.add('translate-y-0', 'opacity-100');

    setTimeout(() => {
        toast.classList.add('translate-y-10', 'opacity-0', 'pointer-events-none');
        toast.classList.remove('translate-y-0', 'opacity-100');
    }, 3500);
}

// Inisialisasi saat DOM ready
document.addEventListener('DOMContentLoaded', () => {
    updateCartBadge();
});
