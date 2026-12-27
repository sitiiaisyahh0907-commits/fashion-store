
// DAFTAR PRODUK FASHION STORE
const produk = [
    {
        nama: "Kaos Casual",
        harga: 75000,
        gambar: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"
    },
    {
        nama: "Kemeja Pria",
        harga: 120000,
        gambar: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600"
    },
    {
        nama: "Dress Wanita",
        harga: 150000,
        gambar: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600"
    },
    {
        nama: "Jaket Fashion",
        harga: 175000,
        gambar: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600"
    },
    {
        nama: "Hoodie",
        harga: 135000,
        gambar: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600"
    },
    {
        nama: "Celana Jeans",
        harga: 145000,
        gambar: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600"
    },
    {
        nama: "Sweater",
        harga: 110000,
        gambar: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600"
    },
    {
        nama: "Blouse Wanita",
        harga: 95000,
        gambar: "https://images.unsplash.com/photo-1566206091558-7f218b696731?w=600"
    }
];

let keranjang = [];

// FORMAT HARGA
function rupiah(angka) {
    return "Rp" + angka.toLocaleString("id-ID");
}

// MENAMPILKAN PRODUK
function tampilkanProduk() {
    const tempat = document.getElementById("daftar-produk");

    tempat.innerHTML = "";

    produk.forEach((item, index) => {
        tempat.innerHTML += `
            <div class="produk">

                <img src="${item.gambar}" alt="${item.nama}">

                <h3>${item.nama}</h3>

                <p>${rupiah(item.harga)}</p>

                <select id="ukuran-${index}">
                    <option value="S">Size S</option>
                    <option value="M">Size M</option>
                    <option value="L">Size L</option>
                    <option value="XL">Size XL</option>
                </select>

                <button onclick="tambahKeranjang(${index})">
                    Add to Cart
                </button>

            </div>
        `;
    });
}

// MENAMBAHKAN PRODUK KE KERANJANG
function tambahKeranjang(index) {
    const ukuran = document.getElementById(
        "ukuran-" + index
    ).value;

    keranjang.push({
        nama: produk[index].nama,
        harga: produk[index].harga,
        ukuran: ukuran
    });

    updateJumlah();

    alert("Product successfully added to cart!");
}

// MENGHITUNG JUMLAH PRODUK
function updateJumlah() {
    document.getElementById("jumlah").textContent =
        keranjang.length;
}

// MEMBUAT TAMPILAN KERANJANG
function lihatKeranjang() {
    let modal = document.getElementById("modal-keranjang");

    if (!modal) {
        modal = document.createElement("div");
        modal.id = "modal-keranjang";
        modal.className = "cart-modal";

        document.body.appendChild(modal);
    }

    tampilkanKeranjang();

    modal.style.display = "flex";
}

// MENAMPILKAN ISI KERANJANG
function tampilkanKeranjang() {
    const modal = document.getElementById("modal-keranjang");

    let total = 0;
    let daftar = "";

    if (keranjang.length === 0) {
        daftar = "<p>Your shopping cart is empty.</p>";
    }

    keranjang.forEach((item, index) => {
        total += item.harga;

        daftar += `
            <div class="cart-item">

                <div>
                    <h4>${item.nama}</h4>
                    <p>Size: ${item.ukuran}</p>
                    <p>${rupiah(item.harga)}</p>
                </div>

                <button onclick="hapusProduk(${index})">
                    Remove
                </button>

            </div>
        `;
    });

    modal.innerHTML = `
        <div class="cart-content">

            <button class="cart-close"
                onclick="tutupKeranjang()">✕</button>

            <h2>Shopping Cart</h2>

            <div class="cart-list">
                ${daftar}
            </div>

            <div class="cart-total">
                <h3>Total: ${rupiah(total)}</h3>
            </div>

            <button class="checkout-button"
                onclick="checkout()">
                Checkout
            </button>

        </div>
    `;
}

// MENGHAPUS PRODUK
function hapusProduk(index) {
    keranjang.splice(index, 1);

    updateJumlah();
    tampilkanKeranjang();
}

// MENUTUP KERANJANG
function tutupKeranjang() {
    document.getElementById("modal-keranjang").style.display = "none";
}

// CHECKOUT
function checkout() {

    if (keranjang.length === 0) {
        alert("Your shopping cart is empty!");
        return;
    }

    const modal = document.getElementById("modal-keranjang");

    const total = keranjang.reduce(
        (jumlah, item) => jumlah + item.harga,
        0
    );

    const daftarProduk = keranjang.map(item => `
        <p>${item.nama} - Size ${item.ukuran}
        - ${rupiah(item.harga)}</p>
    `).join("");

    modal.innerHTML = `
        <div class="cart-content">

            <button onclick="lihatKeranjang()">
                Back
            </button>

            <h2>Checkout</h2>

            <h3>Order Summary</h3>

            ${daftarProduk}

            <h3>Total: ${rupiah(total)}</h3>

            <hr>

            <form onsubmit="kirimPesanan(event)">

                <!-- DATA DIRI TETAP BAHASA INDONESIA -->

                <label>Nama Lengkap</label>
                <input type="text"
                    id="nama-pembeli"
                    placeholder="Masukkan nama lengkap"
                    required>

                <label>Nomor WhatsApp</label>
                <input type="tel"
                    id="nomor-pembeli"
                    placeholder="08123456789"
                    required>

                <label>Alamat Lengkap</label>
                <textarea id="alamat-pembeli"
                    placeholder="Masukkan alamat lengkap"
                    required></textarea>

                <label>Metode Pembayaran</label>
                <select id="metode-pembayaran" required>
                    <option value="">Pilih Metode Pembayaran</option>
                    <option value="COD (Bayar di Tempat)">COD (Bayar di Tempat)</option>
                    <option value="Transfer Bank">Transfer Bank</option>
                    <option value="E-Wallet (DANA/OVO)">E-Wallet (DANA/OVO)</option>
                </select>

                <label>Catatan Pesanan</label>
                <textarea id="catatan-pembeli"
                    placeholder="Catatan tambahan"></textarea>

                <button type="submit" class="checkout-button">
                    Send Order via WhatsApp
                </button>

            </form>

        </div>
    `;
}

// MENGIRIM PESANAN KE WHATSAPP
function kirimPesanan(event) {

    event.preventDefault();

    const nama = document.getElementById("nama-pembeli").value;
    const nomor = document.getElementById("nomor-pembeli").value;
    const alamat = document.getElementById("alamat-pembeli").value;
    const catatan = document.getElementById("catatan-pembeli").value;
    const metode = document.getElementById("metode-pembayaran").value;

    const total = keranjang.reduce(
        (jumlah, item) => jumlah + item.harga,
        0
    );

    const daftar = keranjang.map(item =>
        `- ${item.nama}, ukuran ${item.ukuran}: ${rupiah(item.harga)}`
    ).join("\n");

    const pesan = `
PESANAN FASHION STORE

Nama: ${nama}
Nomor WhatsApp: ${nomor}
Alamat: ${alamat}

Produk:
${daftar}

Total: ${rupiah(total)}
Metode Pembayaran: ${metode}

Catatan: ${catatan}
`;

    // NOMOR WHATSAPP TOKO
    const nomorToko = "6289643559478";

    const link = "https://wa.me/" + nomorToko +
        "?text=" + encodeURIComponent(pesan);

    window.open(link, "_blank");
}

// MENJALANKAN WEBSITE
tampilkanProduk();
