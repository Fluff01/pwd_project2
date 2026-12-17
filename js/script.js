// Data keranjang belanja sederhana
let cart = [];

// Format angka ke Rupiah
function formatRupiah(angka) {
  return "Rp " + angka.toLocaleString("id-ID");
}

// Tampilkan notifikasi toast Bootstrap
function showToast(pesan) {
  const toastEl = document.getElementById("cartToast");
  const toastMsg = document.getElementById("toast-message");
  toastMsg.textContent = pesan;
  const toast = bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 2000 });
  toast.show();
}

// 1. Filter Kategori Produk
const filterButtons = document.querySelectorAll(".filter-btn");
const productItems = document.querySelectorAll(".product-item");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    // Atur tombol aktif
    filterButtons.forEach((b) => {
      b.classList.remove("btn-dark", "active");
      b.classList.add("btn-outline-dark");
    });
    btn.classList.remove("btn-outline-dark");
    btn.classList.add("btn-dark", "active");

    const kategori = btn.dataset.filter;

    productItems.forEach((item) => {
      if (kategori === "all" || item.dataset.category === kategori) {
        item.classList.remove("d-none");
      } else {
        item.classList.add("d-none");
      }
    });
  });
});

// 2. Toggle Foto Depan / Belakang Baju
const toggleViewButtons = document.querySelectorAll(".toggle-view-btn");

toggleViewButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const img = btn.closest(".product-img-wrap").querySelector(".product-img");
    const isFront = img.getAttribute("src") === img.dataset.front;

    img.setAttribute("src", isFront ? img.dataset.back : img.dataset.front);
    btn.innerHTML = isFront
      ? '<i class="bi bi-arrow-repeat"></i> Depan'
      : '<i class="bi bi-arrow-repeat"></i> Belakang';
  });
});

// 3. Tambah ke Keranjang & Render Keranjang
const cartCountEl = document.getElementById("cart-count");
const cartItemsEl = document.getElementById("cart-items");
const cartTotalEl = document.getElementById("cart-total");
const checkoutBtn = document.getElementById("checkout-btn");

function renderCart() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartCountEl.textContent = totalQty;
  cartTotalEl.textContent = formatRupiah(totalPrice);
  checkoutBtn.disabled = cart.length === 0;

  if (cart.length === 0) {
    cartItemsEl.innerHTML = '<p class="text-muted text-center my-5">Keranjang Anda masih kosong.</p>';
    return;
  }

  cartItemsEl.innerHTML = cart
    .map(
      (item, index) => `
      <div class="d-flex align-items-center gap-3 border-bottom py-3">
        <img src="${item.image}" alt="${item.name}" width="56" height="56" class="rounded object-fit-cover bg-light" />
        <div class="flex-grow-1">
          <div class="fw-semibold small">${item.name}</div>
          <div class="text-muted small">Ukuran: ${item.size} &bull; Qty: ${item.qty}</div>
          <div class="fw-bold small">${formatRupiah(item.price * item.qty)}</div>
        </div>
        <button type="button" class="btn btn-sm btn-outline-danger remove-item-btn" data-index="${index}" aria-label="Hapus item">
          <i class="bi bi-trash"></i>
        </button>
      </div>
    `
    )
    .join("");
}

// Klik tombol "+ Keranjang"
document.querySelectorAll(".add-to-cart-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".card");
    const size = card.querySelector(".size-select").value;
    const name = btn.dataset.name;
    const price = Number(btn.dataset.price);
    const image = btn.dataset.image;

    const existingItem = cart.find((item) => item.name === name && item.size === size);
    if (existingItem) {
      existingItem.qty += 1;
    } else {
      cart.push({ name, price, size, image, qty: 1 });
    }

    renderCart();
    showToast(`${name} (${size}) ditambahkan ke keranjang.`);
  });
});

// Hapus item dari keranjang (Event Delegation)
cartItemsEl.addEventListener("click", (e) => {
  const removeBtn = e.target.closest(".remove-item-btn");
  if (!removeBtn) return;

  const index = Number(removeBtn.dataset.index);
  cart.splice(index, 1);
  renderCart();
});

// Checkout sederhana
checkoutBtn.addEventListener("click", () => {
  const total = cartTotalEl.textContent;
  alert(`Terima kasih telah berbelanja di APOLLO Clothing Co.!\nTotal pesanan: ${total}`);
  cart = [];
  renderCart();
});

// 4. Ubah Satuan Size Chart (CM / IN)
const unitButtons = document.querySelectorAll(".unit-btn");
const unitLabels = document.querySelectorAll(".unit-label");
const sizeValues = document.querySelectorAll(".size-val");

unitButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    unitButtons.forEach((b) => {
      b.classList.remove("btn-dark", "active");
      b.classList.add("btn-outline-dark");
    });
    btn.classList.remove("btn-outline-dark");
    btn.classList.add("btn-dark", "active");

    const unit = btn.dataset.unit;
    unitLabels.forEach((label) => {
      label.textContent = unit.toUpperCase();
    });

    sizeValues.forEach((cell) => {
      const cm = Number(cell.dataset.cm);
      cell.textContent = unit === "in" ? parseFloat((cm / 2.54).toFixed(1)) : cell.dataset.cm;
    });
  });
});
