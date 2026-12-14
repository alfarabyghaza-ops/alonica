// KONFIGURASI WHATSAPP ALONICA DIY
// GANTI dengan nomor WhatsApp bisnis kamu
const nomorWhatsApp = "6283899502562";

// Fungsi membuka WhatsApp
function bukaWhatsApp(pesan) {
    const nomor = nomorWhatsApp;
    const teks = encodeURIComponent(pesan);
    const link = `https://wa.me/${nomor}?text=${teks}`;
    window.open(link, "_blank");
}

// ====================================
// TOMBOL PESAN PRODUK
// ====================================

const tombolPesan = document.querySelectorAll(".order-link");

tombolPesan.forEach((tombol) => {

    tombol.addEventListener("click", function () {

        const namaProduk = this.dataset.product;

        const pesan =
            `Halo Kak! \n\n` +
            `Saya tertarik untuk memesan produk: ${namaProduk}.\n\n` +
            `Boleh minta informasi harga dan ketersediaannya?\n\n` +
            `Terima kasih!`;

        bukaWhatsApp(pesan);

    });

});


// TOMBOL CHAT VIA WHATSAPP

const tombolContact = document.getElementById("contactWhatsapp");

if (tombolContact) {

    tombolContact.addEventListener("click", function (event) {

        event.preventDefault();

        const pesan =
            "Halo Kak! \n\n" +
            "Saya ingin informasi mengenai produk yang ada disini.";

        bukaWhatsApp(pesan);

    });

}


// ====================================
// FILTER KATEGORI PRODUK
// ====================================

const filterButtons = document.querySelectorAll(".filter-chip");
const productCards = document.querySelectorAll(".product-card");

filterButtons.forEach((button) => {

    button.addEventListener("click", function () {

        const kategori = this.dataset.filter;

        filterButtons.forEach((btn) => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        productCards.forEach((card) => {

            if (
                kategori === "all" ||
                card.dataset.category === kategori
            ) {
                card.style.display = "";
            } else {
                card.style.display = "none";
            }

        });

    });

});


// ====================================
// MENU NAVIGASI MOBILE
// ====================================

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", function () {

        const isOpen = mainNav.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

    });

    mainNav.querySelectorAll("a").forEach((link) => {

        link.addEventListener("click", function () {

            mainNav.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}


// ====================================
// TAHUN OTOMATIS DI FOOTER
// ====================================

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}
