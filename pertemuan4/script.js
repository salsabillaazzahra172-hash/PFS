// script.js
$(document).ready(function () {

  // Ubah warna kotak elemen
  $("#ubahwarna").click(function () {
    $("#profil").css({
      "background-color": "#ffe4e1",
      "border-color": "#ff7f50",
      "box-shadow": "0 0 20px rgba(255,127,80,0.6)"
    });
    $("#judul").text("Profil Mahasiswa");
  });

  // Sembunyikan elemen
  $("#sembunyikan").click(function () {
    $("#profil").fadeOut(600); // efek halus
  });

  // Tampilkan elemen
  $("#tampilkan").click(function () {
    $("#profil").fadeIn(600);
  });

  // Animasi foto elemen 
  $("#animasi").click(function () {
    $("#foto").animate({ width: "150px" }, 400)
              .animate({ width: "120px" }, 400);
  });

  $("#foto").hover(
    function () { 
      $(this).css({
        "transform": "scale(1.1)",
        "transition": "transform 0.3s"
      });
    },
    function () { 
      $(this).css("transform", "scale(1)");
    }
  );

});
