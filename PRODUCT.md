# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: Next.js / React (static export, user chose Next.js React via interview 2026-08-28)

## Users

Primary: pengunjung museum digital umum yang ingin menjelajahi sejarah mainan dari prasejarah hingga era digital sekarang. Konteks penggunaan: eksplorasi edukatif santai di desktop dan mobile, scrolling kronologis, membuka detail tiap mainan. Audien sekunder: pelajar, kolektor, dan pendidik yang butuh referensi visual kuratorial.

## Product Purpose

Museum digital Toyline Archive yang memetakan perkembangan mainan sejak diciptakan hingga masa kini. Memungkinkan pengunjung memahami evolusi mainan melalui timeline kronologis, galeri kuratorial, dan video embed per era. Sukses berarti pengunjung dapat menelusuri 20 artefak ikonik lintas 4 era dengan cepat, switching bahasa ID EN, dan membuka detail modal tanpa friction.

## Positioning

Arsip mainan kronologis dengan pendekatan pop memphis yang sama persis dengan referensi MasterGo: 5 blok warna tegas biru kuning pink hijau, tipografi blocky playful, ilustrasi flat dan ornamen mata awan tabung. Tidak ada efek glow atau dark mode. Berbeda dari ensiklopedia generik karena kurasi 20 item ikonik bilingual plus video embed per item dalam sistem visual yang konsisten dan berani.

## Operating Context

Alur: Hero biru perkenalan → Intro kuning tentang museum → Koleksi Unggulan pink 4 kategori → Timeline hijau kronologis 4 era → Evolusi Material blok 5 → Footer minimal. Pengunjung scroll vertikal, filter implisit via blok warna, klik kartu untuk modal detail dengan foto dan video. Bahasa switch ID EN di header mempengaruhi seluruh konten. Deploy sebagai static Next.js.

## Capabilities and Constraints

Capable: bilingual toggle ID EN, galeri 20 item (5 per era), modal detail dengan foto dan video embed, timeline kronologis prasejarah sampai 2026, layout 5 blok warna sesuai referensi, responsive mobile desktop, tanpa glow dark, tanpa simbol strip emote AI slop dalam copy.
Constraints: palet harus persis biru kuning pink hijau referensi, desain sama persis struktur pita marquee dan ornamen, foto menggunakan placeholder dan embed video youtube, footer minimal copyright saja, tidak ada CMS dinamis di v1.
Undecided: sumber video final dan domain deploy.

## Brand Commitments

Nama: Toyline Archive. Visual: wajib sama persis seperti referensi MasterGo ZCOOL, pop art memphis, flat color, border hitam tebal, marquee kuning, ornamen bintang mata awan tabung. Palet: biru #2B7FFF, kuning #FFDE59, pink #FF8FA3, hijau #3BB273 sesuai referensi. Tipografi bold blocky playful sans, tanpa glow, tanpa dark mode, tanpa simbol AI. Bahasa: Indonesia dan Inggris via toggle.

## Evidence on Hand

Tidak ada aset foto asli. Semua konten akan diriset dan ditulis. Tidak ada testimoni atau bukti eksternal yang boleh difabrikasi. Placeholder foto mainan dan embed video youtube akan disiapkan.

## Product Principles

1. Kronologi yang jelas: tiap artefak punya tahun, material, dan konteks budaya yang akurat.
2. Visual berani tapi rapi: warna pop tegas dengan border hitam dan grid konsisten, bukan dekorasi acak.
3. Kurasi bukan katalog: 20 item ikonik lebih berarti daripada daftar panjang tanpa cerita.
4. Bilingual yang setara: ID dan EN sama lengkap, switch tanpa kehilangan konteks.
5. Tanpa slop: copy manusiawi, tanpa simbol strip menyamar dan tanpa glow dark.

## Accessibility & Inclusion

Kontras tinggi border hitam membantu keterbacaan, target klik besar untuk modal, video dengan caption, navigasi keyboard untuk modal dan toggle bahasa, teks alternatif untuk tiap foto mainan.
