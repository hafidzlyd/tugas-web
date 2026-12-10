
// Menu navigasi
function toggleMenu() {
    document.getElementById("navMenu").classList.toggle("active");
}

// Detail destinasi
function lihatDetail(nama) {
    alert("Anda memilih destinasi: " + nama);
}

// Form kontak
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const nama = document.getElementById("nama").value;

    alert("Terima kasih " + nama + "! Pesan berhasil diterima.");

    this.reset();
});
