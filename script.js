document.addEventListener('DOMContentLoaded', () => {

  let emojiTerpilih = "";
  let dataRefleksi = [];

  const emojiElements = document.querySelectorAll('.emoji');
  const tombolSimpan = document.getElementById('simpan');
  const tombolSelesai = document.getElementById('selesai');
  const overlay = document.getElementById('overlay');
  const tbody = document.getElementById('tabelRefleksi');
  const bgMusic = document.getElementById('bgMusic');

  /* ===== MUSIK LATAR ===== */
  document.body.addEventListener('click', () => {
    if (bgMusic && bgMusic.paused) {
      bgMusic.volume = 0.3;
      bgMusic.play();
    }
  }, { once: true });

  /* ===== PILIH EMOJI ===== */
  emojiElements.forEach(emoji => {
    emoji.addEventListener('click', () => {
      emojiElements.forEach(e => e.classList.remove('selected'));
      emoji.classList.add('selected');
      emojiTerpilih = emoji.dataset.emoji;
    });
  });

  /* ===== SIMPAN REFLEKSI ===== */
  tombolSimpan.addEventListener('click', () => {
    const nama = document.getElementById('nama').value.trim();

    if (nama === "" || emojiTerpilih === "") {
      alert("Nama dan emoji wajib diisi!");
      return;
    }

    dataRefleksi.push({ nama, emoji: emojiTerpilih });
    tampilkanTabel();

    document.getElementById('nama').value = "";
    emojiTerpilih = "";
    emojiElements.forEach(e => e.classList.remove('selected'));
  });

  /* ===== SELESAI (MODE GURU) ===== */
  tombolSelesai.addEventListener('click', () => {
    overlay.style.display = "none";
    tombolSelesai.style.display = "none";

    if (bgMusic) {
      bgMusic.volume = 0.15;
    }
  });

  /* ===== TAMPILKAN TABEL ===== */
  function tampilkanTabel() {
    tbody.innerHTML = "";

    dataRefleksi.forEach((item, index) => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${index + 1}</td>
        <td>${item.nama}</td>
        <td style="font-size:26px;">${item.emoji}</td>
      `;
      tbody.appendChild(row);
    });
  }

});
