PANDUAN MENGGANTI FOTO (ARSIP GRUNGE EDITION)
==============================================
Saat ini tiap folder berisi gambar contoh berformat .svg bergaya contact-sheet
agar tampilan langsung terlihat rapi saat pertama kali dibuka di VS Code.

Cara mengganti dengan foto aslimu:
1. Salin file fotomu (.jpg / .png / .webp) ke subfolder yang sesuai:
   - profil/       -> foto profil atau logo kabinet pohon
   - kominfo/      -> foto kementerian Kominfo (1 periode)
   - event-bem-1/  -> Event BEM 01
   - event-bem-2/  -> Event BEM 02
   - event-bem-3/  -> Event BEM 03
   - event-bem-4/  -> Event BEM 04
   - event-bem-5/  -> Event BEM 05
   - event-luar/   -> Event Luar / Delegasi

2. Kompres foto dulu agar cepat dibuka di HP saat di-scan dari QR Instagram
   (ideal: lebar 1200px - 1600px, ukuran 150 KB - 350 KB per foto).

3. Buka js/data.js di VS Code lalu sesuaikan path pada:
   - avatar: "assets/img/profil/..."
   - cover: "assets/img/..."
   - collage: [ ... ] (khusus 4 pratinjau folder besar Kominfo)
   - photos: [ { src: "assets/img/...", title: "...", desc: "...", tag: "...", date: "..." } ]
