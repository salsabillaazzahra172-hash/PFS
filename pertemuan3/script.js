// === 1. Ubah Warna Judul (getElementById) ===
const btnWarna = document.getElementById("btnWarna");
btnWarna.addEventListener("click", function() {
  const judul = document.getElementById("judul");
  judul.style.color = "crimson"; // ubah warna judul
  judul.textContent = "Biodata Mahasiswa (Warna Diubah)";
  alert("Judul berhasil diubah warnanya menjadi merah!");
});


// === 2. Tampilkan Pesan Baru (getElementsByClassName) ===
const btnPesan = document.getElementsByClassName("pesan")[0];
btnPesan.addEventListener("click", function() {
  const teks = document.getElementsByClassName("teks");
  teks[0].innerHTML = "Halo, <b>Salsabilla Az-Zahra!</b> Selamat datang di praktikum JavaScript ";
});


// === 3. Ubah Elemen Tag <p> (getElementsByTagName) ===
const btnTag = document.getElementById("btnTag");
btnTag.addEventListener("click", function() {
  const paragraf = document.getElementsByTagName("p");
  paragraf[1].textContent = "NIM: 2411501015 (Telah diperbarui oleh JavaScript)";
  paragraf[2].textContent = "Prodi: Teknologi Informasi";
});


// === 4. Ubah Nilai Input (getElementsByName) ===
const btnInput = document.getElementById("btnInput");
btnInput.addEventListener("click", function() {
  const inputNama = document.getElementsByName("inputNama")[0];
  inputNama.value = "Salsabilla";
  alert("Nilai input nama berhasil diubah menjadi 'Salsabilla'");
});


// === 5. Ubah Semua Elemen Sekaligus (querySelectorAll) ===
const btnSemua = document.getElementById("btnSemua");
btnSemua.addEventListener("click", function() {
  const semuaElemen = document.querySelectorAll(".teks, h1");
  semuaElemen.forEach(el => {
    el.style.backgroundColor = "#dbeafe"; // biru muda
    el.style.color = "black";
    el.style.padding = "5px";
    el.style.borderRadius = "6px";
  });

  const namaTampil = document.getElementById("namaTampil");
  namaTampil.textContent = "Salsabilla Az-Zahra (Data Diupdate)";
  
  alert("Semua elemen telah diubah tampilannya dan datanya!");
});
