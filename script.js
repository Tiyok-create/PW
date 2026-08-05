// Membuat Variabel untuk menyimpan nama travel
let namaTravel = "Bright Travel";

// Memunculkan Pop-up Alert di layar
alert("Selamat Datang di web resmi " + namaTravel + "!");

// 1. Capit elemen tombol pesannya
const tombolPesan = document.getElementById('tombol-pesan');

// 2. Beri perintah apa yang terjadi saat tombol diklik
tombolPesan.addEventListener('click', function() {
alert('Terima kasih! Pesanan tiket Anda sedang diproses sistem.');
});

/* 1. Capit elemen tombol tema dan body */
const tombolTema = document.getElementById('tombol-tema');
const bodyHalaman = document.getElementById('halaman-utama');

/* 2. Beri aksi saat tombol diklik */
tombolTema.addEventListener('click', function() {

/*Fitur toggle: Menambah class jika belum ada, menghapus jika sudah ada */
bodyHalaman.classList.toggle('dark-mode');
});

