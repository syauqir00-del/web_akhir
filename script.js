$(document).ready(function () {
  // SOAL 1: IF ELSE - CEK KELULUSAN

  $("#cekNilai").click(function () {
    // Mengambil nilai dari input
    let inputNilai = $("#nilai").val();

    // Mengubah nilai menjadi angka
    let nilai = Number(inputNilai);

    // Percabangan IF ELSE
    if (inputNilai.trim() === "" || nilai < 0 || nilai > 100) {
      $("#hasilNilai")
        .text("Input tidak valid! Masukkan nilai 0-100.")
        .css("color", "red");
    } else if (nilai >= 60) {
      $("#hasilNilai").text("Selamat, Anda LULUS!").css("color", "green");
    } else {
      $("#hasilNilai").text("Maaf, Anda TIDAK LULUS!").css("color", "red");
    }
  });

  // SOAL 2: EACH - MENGUBAH WARNA KOTAK

  $("#ubahWarna").click(function () {
    // Memilih semua elemen dengan class kotak
    $(".kotak").each(function () {
      // Mengubah warna setiap kotak menjadi kuning
      $(this).css("background-color", "yellow");
    });
  });

  // SOAL 3: EACH DAN IF ELSE - CEK STOK

  $("#cekStok").click(function () {
    // Memeriksa seluruh barang
    $(".barang").each(function () {
      // Menghapus status sebelumnya
      $(this).find(".status").remove();

      // Mengambil jumlah stok barang
      let stok = Number($(this).data("stok"));

      // Menentukan status berdasarkan jumlah stok
      if (stok === 0) {
        $(this).css("background-color", "#f8caca");

        $(this).append('<span class="status"> - Habis</span>');
      } else if (stok < 5) {
        $(this).css("background-color", "yellow");

        $(this).append('<span class="status"> - Stok Menipis</span>');
      } else {
        $(this).css("background-color", "#c9f7d5");

        $(this).append('<span class="status"> - Tersedia</span>');
      }
    });

    // Menampilkan pesan setelah pemeriksaan selesai
    $("#hasilStok").text("Pemeriksaan stok selesai!");
  });
});
