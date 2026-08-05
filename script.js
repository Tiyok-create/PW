let namaTravel = "Bright Travel";

alert("Selamat Datang di web resmi " + namaTravel + "!");

const tombolPesan = document.getElementById('tombol-pesan');
tombolPesan.addEventListener('click', function() {
    const nama = document.getElementById('nama').value.trim();
    const jumlahTiket = document.getElementById('jumlah').value;
    
    if (nama === "") {
        alert("Mohon isi Nama Lengkap Penumpang terlebih dahulu!");
        return;
    } 
    
    if (jumlahTiket === "" || jumlahTiket <= 0) {
        alert("Jumlah tiket tidak valid! Minimal pemesanan adalah 1 tiket.");
        return;
    }
    
    alert('Terima kasih ' + nama + '! Pesanan ' + jumlahTiket + ' tiket Anda sedang diproses sistem.');
});

const tombolTema = document.getElementById('tombol-tema');
const bodyHalaman = document.getElementById('halaman-utama');

tombolTema.addEventListener('click', function() {
    bodyHalaman.classList.toggle('dark-mode');
    
    if (bodyHalaman.classList.contains('dark-mode')) {
        tombolTema.innerHTML = '☀️ Mode Terang';
    } else {
        tombolTema.innerHTML = '🌙 Mode Malam';
    }
});