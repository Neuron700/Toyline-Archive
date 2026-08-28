"use client";
import { useState } from "react";

type Lang = "id" | "en";
type Toy = {
  id: string;
  year: string;
  nameId: string;
  nameEn: string;
  material: string;
  descId: string;
  descEn: string;
  videoId: string;
  image: string;
};

const toys: Toy[] = [
  { id: "clay", year: "3000 SM", nameId: "Boneka Tanah Liat", nameEn: "Clay Doll", material: "Tanah Clay", descId: "Ditemukan di Mesopotamia. Dibentuk tangan dari tanah liat, awal mula boneka sebagai cerminan manusia.", descEn: "Found in Mesopotamia. Hand formed from clay, the first doll as a reflection of humans.", videoId: "1rn8Sassc0o", image: "https://images.unsplash.com/photo-1515405295579-ba7b45403062?w=600&q=80" },
  { id: "spinning", year: "2000 SM", nameId: "Gasing Kayu Mesir", nameEn: "Wooden Top Egypt", material: "Kayu Wood", descId: "Mainan putar dari kayu akasia. Dimainkan firaun dan rakyat untuk latihan ketangkasan.", descEn: "Spinning toy from acacia wood. Played by pharaohs and people to train dexterity.", videoId: "ZJ_V4hA1ZPM", image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600&q=80" },
  { id: "kite", year: "500 SM", nameId: "Layangan Cina Kun", nameEn: "Chinese Kite", material: "Bambu Bamboo", descId: "Awalnya alat militer dan ritual. Bambu dan kertas tipis membawa doa ke langit.", descEn: "First a military and ritual tool. Bamboo and thin paper carried prayers to sky.", videoId: "1rn8Sassc0o", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=80" },
  { id: "marble", year: "100 M", nameId: "Kelereng Kaca Roma", nameEn: "Roman Glass Marble", material: "Kaca Glass", descId: "Kelereng dari kaca tiup Romawi. Permainan jalanan yang mengajarkan presisi.", descEn: "Blown glass marbles from Rome. Street game teaching precision.", videoId: "1rn8Sassc0o", image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&q=80" },
  { id: "daruma", year: "1400", nameId: "Daruma Kayu Jepang", nameEn: "Japanese Wood Daruma", material: "Kayu Wood", descId: "Boneka tanpa mata untuk harapan. Satu mata diisi saat berdoa, satu lagi saat terkabul.", descEn: "Eyeless doll for wishes. One eye filled when praying, the other when fulfilled.", videoId: "1rn8Sassc0o", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&q=80" },
  { id: "teddy", year: "1903", nameId: "Teddy Bear Steiff", nameEn: "Steiff Teddy Bear", material: "Kain Mohair", descId: "Terinspirasi Theodore Roosevelt. Boneka beruang pertama dengan sendi yang bisa digerakkan.", descEn: "Inspired by Theodore Roosevelt. First bear doll with movable joints.", videoId: "ZJ_V4hA1ZPM", image: "https://images.unsplash.com/photo-1556012018-50c5c0da73bf?w=600&q=80" },
  { id: "meccano", year: "1901", nameId: "Meccano Konstruksi", nameEn: "Meccano Set", material: "Logam Metal", descId: "Baja berlubang dengan mur baut. Anak belajar teknik mesin sebelum ada Lego.", descEn: "Perforated steel with nuts and bolts. Kids learned mechanical engineering before Lego.", videoId: "ZJ_V4hA1ZPM", image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=600&q=80" },
  { id: "yoyo", year: "1928", nameId: "Yoyo Flores Filipina", nameEn: "Filipino Yoyo", material: "Kayu Logam", descId: "Populer oleh Pedro Flores di Amerika. Dari senjata pemburu menjadi trik ketangkasan dunia.", descEn: "Popularized by Pedro Flores in America. From hunting weapon to world skill toy.", videoId: "ZJ_V4hA1ZPM", image: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=600&q=80" },
  { id: "monopoly", year: "1935", nameId: "Monopoli Parker", nameEn: "Monopoly Parker", material: "Karton Cardboard", descId: "Lahir di masa Depresi Besar. Papan properti yang mengajarkan ekonomi lewat permainan.", descEn: "Born in Great Depression. Property board teaching economy through play.", videoId: "ZJ_V4hA1ZPM", image: "https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?w=600&q=80" },
  { id: "slinky", year: "1943", nameId: "Slinky Pegas", nameEn: "Slinky Spring", material: "Baja Steel", descId: "Kecelakaan insinyur kapal. Pegas yang menuruni tangga dan memukau satu generasi.", descEn: "A naval engineer accident. A spring walking down stairs captivating a generation.", videoId: "ZJ_V4hA1ZPM", image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600&q=80" },
  { id: "lego", year: "1958", nameId: "Lego Brick System", nameEn: "Lego Brick", material: "Plastik ABS", descId: "Bata interlocking Denmark. Sistem paling presisi dengan toleransi 0,005 mm.", descEn: "Danish interlocking brick. Most precise system with 0.005 mm tolerance.", videoId: "rQcOwNQN7Xw", image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600&q=80" },
  { id: "barbie", year: "1959", nameId: "Barbie Mattel", nameEn: "Barbie Mattel", material: "Vinil Vinyl", descId: "Boneka dewasa pertama. Ruth Handler membuka dunia profesi tanpa batas untuk anak perempuan.", descEn: "First adult doll. Ruth Handler opened limitless professions for girls.", videoId: "bpPTJwvKidw", image: "https://images.unsplash.com/photo-1602734846297-9299b2402ad8?w=600&q=80" },
  { id: "hotwheels", year: "1968", nameId: "Hot Wheels", nameEn: "Hot Wheels", material: "Diecast Plastik", descId: "Mobil kecil tercepat. Trek oranye dan desain California yang mengubah diecast selamanya.", descEn: "Fastest small cars. Orange track and California design changing diecast forever.", videoId: "3zhM6zlYTEk", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80" },
  { id: "rubik", year: "1974", nameId: "Rubik Cube", nameEn: "Rubik Cube", material: "Plastik Plastic", descId: "Kubus Erno Rubik. 43 quintillion kombinasi. Mainan yang menjadi olahraga pikiran global.", descEn: "Erno Rubik cube. 43 quintillion combos. Toy turned into global mind sport.", videoId: "ZJ_V4hA1ZPM", image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=600&q=80" },
  { id: "transformers", year: "1984", nameId: "Transformers Takara", nameEn: "Transformers", material: "Plastik Logam", descId: "Robot yang berubah menjadi kendaraan. Cerita dan mainan menyatu lewat kartun.", descEn: "Robot changing into vehicles. Story and toy merged through cartoon.", videoId: "ZJ_V4hA1ZPM", image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=600&q=80" },
  { id: "playstation", year: "1994", nameId: "PlayStation Sony", nameEn: "Sony PlayStation", material: "Elektronik Electronic", descId: "Konsol CD yang membawa game 3D ke ruang keluarga. Mainan menjadi dunia virtual.", descEn: "CD console bringing 3D games to living room. Toy became virtual world.", videoId: "1rn8Sassc0o", image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=600&q=80" },
  { id: "mindstorms", year: "1998", nameId: "Lego Mindstorms", nameEn: "Lego Mindstorms", material: "Plastik Sensor", descId: "Lego yang bisa berpikir. Bata yang diprogram anak untuk robot pertama mereka.", descEn: "Lego that can think. Bricks kids program for their first robot.", videoId: "rQcOwNQN7Xw", image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600&q=80" },
  { id: "beyblade", year: "1999", nameId: "Beyblade Takara", nameEn: "Beyblade", material: "Plastik Logam", descId: "Gasing modern dengan arena. Putaran, strategi, dan kompetisi yang mendunia.", descEn: "Modern top with stadium. Spin, strategy, and worldwide competition.", videoId: "ZJ_V4hA1ZPM", image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=600&q=80" },
  { id: "roblox", year: "2006", nameId: "Roblox Platform", nameEn: "Roblox", material: "Kode Code", descId: "Mainan bukan lagi benda. Platform tempat anak membuat dan memainkan jutaan dunia.", descEn: "Toy no longer object. Platform where kids make and play millions of worlds.", videoId: "1rn8Sassc0o", image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=600&q=80" },
  { id: "labubu", year: "2015", nameId: "Labubu Pop Mart", nameEn: "Labubu Pop Mart", material: "Vinil Designer", descId: "Art toy blind box. Koleksi, kejutan, dan budaya unboxing era media sosial.", descEn: "Art toy blind box. Collection, surprise, and unboxing culture of social era.", videoId: "1rn8Sassc0o", image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&q=80" },
];

const eras = [
  { key: "klasik", labelId: "Prasejarah Klasik", labelEn: "Ancient Classic", range: "3000 SM sampai 1800", color: "#FFD600", items: toys.slice(0, 5) },
  { key: "industri", labelId: "Revolusi Industri", labelEn: "Industrial Age", range: "1800 sampai 1950", color: "#2B7FFF", items: toys.slice(5, 10) },
  { key: "plastik", labelId: "Era Plastik", labelEn: "Plastic Era", range: "1950 sampai 1990", color: "#FF8FA3", items: toys.slice(10, 15) },
  { key: "digital", labelId: "Era Digital", labelEn: "Digital Era", range: "1990 sampai 2026", color: "#2ECC71", items: toys.slice(15, 20) },
];

export default function Page() {
  const [lang, setLang] = useState<Lang>("id");
  const [selected, setSelected] = useState<Toy | null>(null);
  const [filter, setFilter] = useState<string>("all");
  const t = (id: string, en: string) => (lang === "id" ? id : en);
  const filtered = filter === "all" ? toys : toys.filter(m => {
    if (filter === "klasik") return eras[0].items.includes(m);
    if (filter === "industri") return eras[1].items.includes(m);
    if (filter === "plastik") return eras[2].items.includes(m);
    if (filter === "digital") return eras[3].items.includes(m);
    return true;
  });

  return (
    <main style={{ background: "#F8F8F8" }}>
      <div style={{ background: "#2B7FFF", borderBottom: "3px solid #111", height: 18, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 12px", fontSize: 10, fontWeight: 800, color: "#fff" }}>
        <span>TOYLINE ARCHIVE 3000 SM sampai 2026</span>
        <span style={{ background: "#FFD600", color: "#111", padding: "2px 8px", border: "2px solid #111", borderRadius: 999 }}>{t("MUSEUM DIGITAL", "DIGITAL MUSEUM")}</span>
      </div>

      <section style={{ background: "#2B7FFF", position: "relative", overflow: "hidden", borderBottom: "4px solid #111" }}>
        <div style={{ position: "absolute", inset: 0, opacity: 0.08, backgroundImage: "radial-gradient(#111 2px, transparent 2px)", backgroundSize: "18px 18px" }} />
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "14px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", position: "relative", zIndex: 2 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ background: "#FFD600", border: "3px solid #111", padding: "6px 14px", transform: "rotate(-1deg)", boxShadow: "4px 4px 0 #111" }}>
              <div style={{ fontFamily: "Bowlby One SC", fontSize: 18, lineHeight: 1 }}>TOYLINE</div>
              <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.14em", marginTop: -2 }}>ARCHIVE</div>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <nav style={{ display: "flex", gap: 8, fontSize: 11, fontWeight: 800 }} className="navhide">
              <button onClick={() => document.getElementById("intro")?.scrollIntoView({ behavior: "smooth" })} style={{ background: "#fff", border: "2px solid #111", padding: "6px 12px", borderRadius: 999, fontWeight: 800 }}>{t("TENTANG", "ABOUT")}</button>
              <button onClick={() => document.getElementById("koleksi")?.scrollIntoView({ behavior: "smooth" })} style={{ background: "#FFD600", border: "2px solid #111", padding: "6px 12px", borderRadius: 999, fontWeight: 800 }}>{t("KOLEKSI", "COLLECTION")}</button>
              <button onClick={() => document.getElementById("timeline")?.scrollIntoView({ behavior: "smooth" })} style={{ background: "#FF8FA3", border: "2px solid #111", padding: "6px 12px", borderRadius: 999, fontWeight: 800 }}>{t("LINI MASA", "TIMELINE")}</button>
              <button onClick={() => document.getElementById("evolusi")?.scrollIntoView({ behavior: "smooth" })} style={{ background: "#2ECC71", border: "2px solid #111", padding: "6px 12px", borderRadius: 999, fontWeight: 800 }}>{t("EVOLUSI", "EVOLUTION")}</button>
            </nav>
            <div style={{ background: "#111", borderRadius: 999, padding: 3, display: "flex", gap: 2 }}>
              <button onClick={() => setLang("id")} style={{ background: lang === "id" ? "#FFD600" : "transparent", color: lang === "id" ? "#111" : "#fff", border: "none", padding: "5px 12px", borderRadius: 999, fontWeight: 900, fontSize: 12 }}>ID</button>
              <button onClick={() => setLang("en")} style={{ background: lang === "en" ? "#FFD600" : "transparent", color: lang === "en" ? "#111" : "#fff", border: "none", padding: "5px 12px", borderRadius: 999, fontWeight: 900, fontSize: 12 }}>EN</button>
            </div>
          </div>
        </div>

        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "10px 20px 0", position: "relative", zIndex: 2, display: "grid", gridTemplateColumns: "1.05fr 0.95fr", gap: 20 }}>
          <div style={{ paddingBottom: 24 }}>
            <div style={{ background: "#111", color: "#fff", display: "inline-block", padding: "6px 12px", fontWeight: 800, fontSize: 11, letterSpacing: "0.08em", border: "2px solid #111", transform: "rotate(-0.6deg)" }}>
              {t("EDISI KURATORIAL 01 20 ARTEFAK IKONIK", "CURATORIAL EDITION 01 20 ICONIC ARTIFACTS")}
            </div>
            <h1 style={{ fontFamily: "Bowlby One SC", fontSize: "clamp(36px, 6vw, 68px)", lineHeight: 0.9, color: "#fff", WebkitTextStroke: "3px #111", textShadow: "6px 6px 0 #111", marginTop: 12 }}>
              <span style={{ display: "block", background: "#FFD600", color: "#111", WebkitTextStroke: "0", textShadow: "none", padding: "4px 12px", border: "4px solid #111", transform: "rotate(0.6deg)", width: "fit-content" }}>{t("PERKEMBANGAN", "EVOLUTION")}</span>
              <span style={{ display: "block", marginTop: 6 }}>{t("MAINAN", "OF TOYS")}</span>
            </h1>
            <p style={{ marginTop: 14, background: "#fff", border: "3px solid #111", padding: "12px 14px", boxShadow: "6px 6px 0 #111", fontWeight: 700, fontSize: 14, lineHeight: 1.45, maxWidth: 520 }}>
              {t("Dari tanah liat yang dibakar matahari hingga kode yang hidup di layar. Jelajahi bagaimana mainan mencerminkan teknologi, budaya, dan imajinasi manusia selama lima ribu tahun.", "From sun baked clay to code that lives on screens. Explore how toys mirror human technology, culture, and imagination across five thousand years.")}
            </p>
            <div style={{ display: "flex", gap: 12, marginTop: 16, flexWrap: "wrap" }}>
              <button onClick={() => document.getElementById("timeline")?.scrollIntoView({ behavior: "smooth" })} style={{ background: "#FFD600", border: "3px solid #111", padding: "12px 18px", fontWeight: 900, fontSize: 14, boxShadow: "4px 4px 0 #111", display: "flex", alignItems: "center", gap: 8 }}>
                {t("MULAI JELAJAH", "START EXPLORING")} <span style={{ background: "#111", color: "#fff", borderRadius: 999, width: 22, height: 22, display: "grid", placeItems: "center", fontSize: 12 }}>►</span>
              </button>
              <div style={{ background: "#fff", border: "3px solid #111", padding: "10px 14px", display: "flex", alignItems: "center", gap: 12, boxShadow: "4px 4px 0 #111" }}>
                <div style={{ textAlign: "center" }}><div style={{ fontWeight: 900, fontSize: 20, lineHeight: 1 }}>5000+</div><div style={{ fontSize: 10, fontWeight: 800 }}>{t("TAHUN SEJARAH", "YEARS")}</div></div>
                <div style={{ width: 2, height: 34, background: "#111" }} />
                <div style={{ textAlign: "center" }}><div style={{ fontWeight: 900, fontSize: 20, lineHeight: 1 }}>20</div><div style={{ fontSize: 10, fontWeight: 800 }}>{t("ARTEFAK", "ARTIFACTS")}</div></div>
                <div style={{ width: 2, height: 34, background: "#111" }} />
                <div style={{ textAlign: "center" }}><div style={{ fontWeight: 900, fontSize: 20, lineHeight: 1 }}>4</div><div style={{ fontSize: 10, fontWeight: 800 }}>{t("ERA", "ERAS")}</div></div>
              </div>
            </div>
            <div style={{ marginTop: 14, display: "flex", gap: 8, fontSize: 11, fontWeight: 800, flexWrap: "wrap" }}>
              <span style={{ background: "#111", color: "#FFD600", padding: "6px 10px", border: "2px solid #111" }}>3000 SM sampai 2026</span>
              <span style={{ background: "#fff", padding: "6px 10px", border: "2px solid #111" }}>{t("KURASI MANUAL TANPA GENERATIF", "HAND CURATED NO GENERATIVE")}</span>
            </div>
          </div>

          <div style={{ position: "relative", minHeight: 420, display: "flex", alignItems: "end", justifyContent: "center" }}>
            <div style={{ width: "100%", maxWidth: 520, background: "#FFD600", border: "4px solid #111", borderRadius: 18, boxShadow: "8px 8px 0 #111", padding: 16, position: "relative" }}>
              <div style={{ position: "absolute", top: -18, left: 18, right: 18, height: 22, background: "#FF8FA3", border: "3px solid #111", borderRadius: 999, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
                <span style={{ width: 10, height: 10, background: "#fff", border: "2px solid #111", borderRadius: 999 }} />
                <span style={{ fontWeight: 900, fontSize: 11 }}>TOY FACTORY ARCHIVE</span>
                <span style={{ width: 10, height: 10, background: "#fff", border: "2px solid #111", borderRadius: 999 }} />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 12, marginTop: 8 }}>
                <div style={{ background: "#fff", border: "3px solid #111", borderRadius: 12, padding: 10, display: "grid", gap: 8 }}>
                  <div style={{ background: "#2B7FFF", border: "2px solid #111", borderRadius: 8, height: 84, display: "grid", placeItems: "center", color: "#fff", fontWeight: 900, fontSize: 11, letterSpacing: "0.06em" }}><span style={{ background: "#fff", color: "#111", padding: "4px 8px", border: "2px solid #111", borderRadius: 999 }}>BEAR 1903</span></div>
                  <div style={{ background: "#2ECC71", border: "2px solid #111", borderRadius: 8, height: 64, display: "grid", placeItems: "center", color: "#fff", fontWeight: 900, fontSize: 12, letterSpacing: "0.08em" }}>BRICK 1958</div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                    <div style={{ background: "#FF8FA3", border: "2px solid #111", borderRadius: 8, height: 52, display: "grid", placeItems: "center", fontWeight: 900, fontSize: 11 }}>CUBE 74</div>
                    <div style={{ background: "#111", borderRadius: 8, height: 52, display: "grid", placeItems: "center", color: "#FFD600", fontWeight: 900, fontSize: 12 }}>YO 28</div>
                  </div>
                </div>
                <div style={{ display: "grid", gap: 12 }}>
                  <div style={{ background: "#fff", border: "3px solid #111", borderRadius: 12, padding: 12 }}>
                    <div style={{ width: 52, height: 52, borderRadius: 999, background: "#2B7FFF", border: "3px solid #111", margin: "0 auto", display: "grid", placeItems: "center", color: "#fff", fontWeight: 900, fontSize: 22 }}>▶</div>
                    <div style={{ textAlign: "center", marginTop: 8, fontWeight: 900, fontSize: 12 }}>{t("LIHAT MESIN WAKTU MAINAN", "SEE TOY TIME MACHINE")}</div>
                    <div style={{ marginTop: 8, background: "#111", color: "#fff", textAlign: "center", padding: "8px 0", fontWeight: 900, fontSize: 12, borderRadius: 999 }}>{t("PUTAR 5000 TAHUN", "SPIN 5000 YEARS")}</div>
                    <div style={{ display: "flex", justifyContent: "center", gap: 6, marginTop: 8 }}>
                      <span style={{ width: 22, height: 22, borderRadius: 999, background: "#FFD600", border: "2px solid #111" }} />
                      <span style={{ width: 22, height: 22, borderRadius: 999, background: "#FF8FA3", border: "2px solid #111" }} />
                      <span style={{ width: 22, height: 22, borderRadius: 999, background: "#2ECC71", border: "2px solid #111" }} />
                      <span style={{ width: 22, height: 22, borderRadius: 999, background: "#2B7FFF", border: "2px solid #111" }} />
                    </div>
                  </div>
                  <div style={{ background: "#111", borderRadius: 12, padding: 10, display: "flex", alignItems: "center", gap: 10, color: "#fff" }}>
                    <div style={{ width: 36, height: 36, borderRadius: 999, background: "#FFD600", border: "2px solid #fff", display: "grid", placeItems: "center", color: "#111", fontWeight: 900 }}>!</div>
                    <div style={{ fontSize: 11, fontWeight: 800, lineHeight: 1.3 }}>{t("KLIK KARTU UNTUK VIDEO DAN CERITA", "CLICK CARD FOR VIDEO AND STORY")}</div>
                  </div>
                </div>
              </div>
              <div style={{ marginTop: 12, background: "#fff", border: "3px solid #111", borderRadius: 999, height: 28, display: "flex", alignItems: "center", padding: "0 6px", gap: 6, overflow: "hidden" }}>
                <span style={{ background: "#2B7FFF", color: "#fff", fontWeight: 900, fontSize: 10, padding: "4px 8px", borderRadius: 999, border: "2px solid #111", whiteSpace: "nowrap" }}>CONVEYOR 3000 SM 2026</span>
                <span style={{ fontWeight: 800, fontSize: 10, whiteSpace: "nowrap" }}>{t("KAYU LOGAM PLASTIK KODE", "WOOD METAL PLASTIC CODE")}</span>
              </div>
            </div>
            <div style={{ position: "absolute", top: 14, right: -6, background: "#FF8FA3", border: "3px solid #111", borderRadius: 999, width: 54, height: 54, display: "grid", placeItems: "center", boxShadow: "4px 4px 0 #111", transform: "rotate(8deg)" }}><div style={{ width: 22, height: 22, background: "#111", borderRadius: 4 }} /><div style={{ position: "absolute", width: 10, height: 10, background: "#fff", borderRadius: 999, top: 12, left: 16 }} /><div style={{ position: "absolute", width: 10, height: 10, background: "#fff", borderRadius: 999, top: 12, right: 16 }} /></div>
            <div style={{ position: "absolute", bottom: 54, left: -10, background: "#2ECC71", border: "3px solid #111", borderRadius: 8, width: 44, height: 44, display: "grid", placeItems: "center", boxShadow: "4px 4px 0 #111", transform: "rotate(-8deg)" }}><div style={{ width: 20, height: 20, border: "3px solid #111", background: "#fff", borderRadius: 4, display: "grid", placeItems: "center" }}><div style={{ width: 6, height: 6, background: "#111", borderRadius: 999 }} /></div></div>
          </div>
        </div>
      </section>

      <div className="marquee">
        <div className="marquee-track">
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i} className="marquee-item"><span>Toyline Archive</span> <span className="marquee-dot" /> <span>{t("Museum Digital Mainan", "Digital Toy Museum")}</span> <span className="marquee-dot" /> <span>3000 SM sampai 2026</span> <span className="marquee-dot" /></span>
          ))}
        </div>
      </div>

      <section id="intro" style={{ background: "#FFD600", padding: "28px 20px 36px", borderBottom: "4px solid #111", position: "relative", overflow: "hidden" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "80px 1fr 80px", gap: 12, alignItems: "center" }}>
          <div style={{ display: "grid", placeItems: "center" }}>
            <div style={{ width: 72, height: 72, background: "#fff", border: "3px solid #111", borderRadius: 999, display: "grid", placeItems: "center", boxShadow: "4px 4px 0 #111", transform: "rotate(-6deg)", gap: 4, gridTemplateColumns: "1fr 1fr", padding: 12 }}><div style={{ width: 18, height: 18, background: "#111", borderRadius: 999, position: "relative" }}><div style={{ width: 6, height: 6, background: "#fff", borderRadius: 999, position: "absolute", top: 3, left: 3 }} /></div><div style={{ width: 18, height: 18, background: "#111", borderRadius: 999, position: "relative" }}><div style={{ width: 6, height: 6, background: "#fff", borderRadius: 999, position: "absolute", top: 3, left: 3 }} /></div></div>
            <div style={{ marginTop: 8, width: 54, height: 18, background: "#fff", border: "2px solid #111", borderRadius: 999 }} />
          </div>
          <div style={{ background: "#fff", border: "4px solid #111", borderRadius: 22, boxShadow: "8px 8px 0 #111", overflow: "hidden" }}>
            <div style={{ background: "#2B7FFF", borderBottom: "4px solid #111", padding: "10px 16px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ background: "#fff", border: "2px solid #111", padding: "4px 10px", borderRadius: 999, fontWeight: 900, fontSize: 11 }}>{t("TENTANG MUSEUM", "ABOUT MUSEUM")}</span>
              <span style={{ display: "flex", gap: 6 }}><span style={{ width: 14, height: 14, borderRadius: 999, background: "#FFD600", border: "2px solid #111" }} /><span style={{ width: 14, height: 14, borderRadius: 999, background: "#FF8FA3", border: "2px solid #111" }} /><span style={{ width: 14, height: 14, borderRadius: 999, background: "#2ECC71", border: "2px solid #111" }} /></span>
            </div>
            <div style={{ padding: "18px 20px", display: "grid", gap: 12 }}>
              <div style={{ fontFamily: "Bowlby One SC", fontSize: 22, lineHeight: 1, textAlign: "center" }}>{t("MAINAN ADALAH CERMIN ZAMAN", "TOYS ARE MIRRORS OF TIME")}</div>
              <p style={{ fontSize: 13.5, lineHeight: 1.6, fontWeight: 600, textAlign: "center", maxWidth: 720, margin: "0 auto" }}>
                {t("Setiap mainan menyimpan jejak zamannya. Tanah liat meniru ritual, kayu melatih ketangkasan, plastik membuka produksi massal, dan kode menciptakan dunia tanpa batas. Toyline Archive merangkai 20 artefak kunci untuk melihat bagaimana manusia bermain, belajar, dan bermimpi.", "Every toy holds a trace of its time. Clay mimicked ritual, wood trained dexterity, plastic unlocked mass production, and code created boundless worlds. Toyline Archive strings 20 key artifacts to see how humans play, learn, and dream.")}
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, marginTop: 4 }}>
                <div style={{ background: "#FFD600", border: "3px solid #111", borderRadius: 14, padding: "12px 10px", textAlign: "center", boxShadow: "4px 4px 0 #111" }}><div style={{ fontWeight: 900, fontSize: 18 }}>01</div><div style={{ fontWeight: 800, fontSize: 10 }}>{t("RITUAL DAN ALAM", "RITUAL AND NATURE")}</div><div style={{ fontSize: 11, marginTop: 4, fontWeight: 600 }}>{t("Kayu batu tanah", "Wood stone clay")}</div></div>
                <div style={{ background: "#FF8FA3", border: "3px solid #111", borderRadius: 14, padding: "12px 10px", textAlign: "center", boxShadow: "4px 4px 0 #111" }}><div style={{ fontWeight: 900, fontSize: 18 }}>02</div><div style={{ fontWeight: 800, fontSize: 10 }}>{t("INDUSTRI DAN MASSAL", "INDUSTRY AND MASS")}</div><div style={{ fontSize: 11, marginTop: 4, fontWeight: 600 }}>{t("Logam plastik", "Metal plastic")}</div></div>
                <div style={{ background: "#2ECC71", border: "3px solid #111", borderRadius: 14, padding: "12px 10px", textAlign: "center", boxShadow: "4px 4px 0 #111" }}><div style={{ fontWeight: 900, fontSize: 18 }}>03</div><div style={{ fontWeight: 800, fontSize: 10 }}>{t("DIGITAL DAN KODE", "DIGITAL AND CODE")}</div><div style={{ fontSize: 11, marginTop: 4, fontWeight: 600 }}>{t("Layar cloud", "Screen cloud")}</div></div>
              </div>
              <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap" }}>
                <span style={{ background: "#111", color: "#fff", padding: "6px 12px", borderRadius: 999, fontWeight: 800, fontSize: 11 }}>{t("KURASI BERBASIS RISET", "RESEARCH BASED CURATION")}</span>
                <span style={{ background: "#fff", border: "2px solid #111", padding: "6px 12px", borderRadius: 999, fontWeight: 800, fontSize: 11 }}>{t("20 ARTEFAK 4 ERA VIDEO TIAP ITEM", "20 ARTIFACTS 4 ERAS VIDEO PER ITEM")}</span>
              </div>
            </div>
            <div style={{ background: "#111", display: "flex", gap: 8, padding: "10px 12px", justifyContent: "center" }}>
              <span style={{ background: "#FFD600", border: "2px solid #111", padding: "6px 12px", borderRadius: 999, fontWeight: 900, fontSize: 11 }}>▶ {t("JELAJAH KOLEKSI", "EXPLORE COLLECTION")}</span>
              <span style={{ background: "#fff", border: "2px solid #111", padding: "6px 12px", borderRadius: 999, fontWeight: 900, fontSize: 11 }}>● {t("LIHAT LINI MASA", "VIEW TIMELINE")}</span>
              <span style={{ background: "#FF8FA3", border: "2px solid #111", padding: "6px 12px", borderRadius: 999, fontWeight: 900, fontSize: 11 }}>■ {t("EVOLUSI MATERIAL", "MATERIAL EVOLUTION")}</span>
            </div>
          </div>
          <div style={{ display: "grid", placeItems: "center" }}><div style={{ background: "#fff", border: "3px solid #111", borderRadius: 24, padding: "14px 12px", boxShadow: "4px 4px 0 #111", textAlign: "center", fontWeight: 900, fontSize: 12 }}><div style={{ width: 36, height: 18, background: "#111", borderRadius: 999, margin: "0 auto 6px", position: "relative" }}><div style={{ position: "absolute", width: 18, height: 18, background: "#fff", border: "2px solid #111", borderRadius: 999, left: -6, top: -4 }} /><div style={{ position: "absolute", width: 14, height: 14, background: "#fff", border: "2px solid #111", borderRadius: 999, right: -4, top: -2 }} /></div>{t("5000 TAHUN", "5000 YEARS")}</div></div>
        </div>
      </section>

      <div className="marquee" style={{ background: "#fff" }}>
        <div className="marquee-track">
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i} className="marquee-item"><span>{t("Koleksi Unggulan", "Featured Collection")}</span> <span className="marquee-dot" /> <span>Toyline Archive</span> <span className="marquee-dot" /></span>
          ))}
        </div>
      </div>

      <section id="koleksi" style={{ background: "#FF8FA3", padding: "22px 20px 30px", borderBottom: "4px solid #111", position: "relative" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div style={{ background: "#FFD600", border: "3px solid #111", borderRadius: 999, padding: "8px 18px", boxShadow: "4px 4px 0 #111", display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ background: "#111", color: "#fff", padding: "4px 8px", borderRadius: 999, fontWeight: 900, fontSize: 10 }}>{t("KOLEKSI", "COLLECTION")}</span>
              <span style={{ fontFamily: "Bowlby One SC", fontSize: 16 }}>{t("KOLEKSI UNGGULAN", "FEATURED COLLECTION")}</span>
              <span style={{ background: "#fff", border: "2px solid #111", padding: "4px 8px", borderRadius: 999, fontWeight: 800, fontSize: 10 }}>20 ITEMS</span>
            </div>
          </div>
          <div style={{ textAlign: "center", marginTop: 10, fontWeight: 800, fontSize: 12 }}>{t("EMPAT KAPSUL WAKTU SATU CERITA BESAR", "FOUR TIME CAPSULES ONE BIG STORY")}</div>
          <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap", marginTop: 14 }}>
            {[
              { k: "all", l: t("SEMUA", "ALL") },
              { k: "klasik", l: t("KLASIK", "CLASSIC") },
              { k: "industri", l: t("INDUSTRI", "INDUSTRY") },
              { k: "plastik", l: t("PLASTIK", "PLASTIC") },
              { k: "digital", l: t("DIGITAL", "DIGITAL") },
            ].map(p => (
              <button key={p.k} onClick={() => setFilter(p.k)} style={{ background: filter === p.k ? "#111" : "#fff", color: filter === p.k ? "#fff" : "#111", border: "3px solid #111", padding: "7px 14px", borderRadius: 999, fontWeight: 900, fontSize: 11, boxShadow: "3px 3px 0 #111" }}>{p.l}</button>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16, marginTop: 20 }}>
            {eras.map((era) => (
              <div key={era.key} style={{ background: "#fff", border: "4px solid #111", borderRadius: 22, boxShadow: "6px 6px 0 #111", overflow: "hidden", opacity: filter !== "all" && filter !== era.key ? 0.5 : 1 }}>
                <div style={{ height: 14, background: era.color, borderBottom: "3px solid #111", display: "flex", alignItems: "center", justifyContent: "center", gap: 4 }}>
                  <span style={{ width: 8, height: 8, borderRadius: 999, background: "#111" }} /> <span style={{ width: 8, height: 8, borderRadius: 999, background: "#fff", border: "2px solid #111" }} />
                </div>
                <div style={{ padding: "14px 14px 12px", textAlign: "center" }}>
                  <div style={{ width: 86, height: 86, margin: "0 auto", background: era.color, border: "3px solid #111", borderRadius: 999, display: "grid", placeItems: "center", boxShadow: "4px 4px 0 #111", position: "relative", overflow: "hidden" }}>
                    <div style={{ position: "absolute", top: 6, left: "50%", transform: "translateX(-50%)", width: 44, height: 18, background: "#fff", border: "2px solid #111", borderRadius: 999, opacity: 0.9 }} />
                    <span style={{ marginTop: 8, width: 28, height: 28, background: "#111", borderRadius: 4, display: "block", position: "relative" }}><span style={{ position: "absolute", width: 6, height: 18, background: "#fff", left: 4, top: -8, borderRadius: 999 }} /><span style={{ position: "absolute", width: 6, height: 18, background: "#fff", left: 11, top: -10, borderRadius: 999 }} /><span style={{ position: "absolute", width: 6, height: 18, background: "#fff", left: 18, top: -8, borderRadius: 999 }} /></span>
                    <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 18, background: "#111", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 8, fontWeight: 900 }}>{era.range}</div>
                  </div>
                  <div style={{ marginTop: 10, fontFamily: "Bowlby One SC", fontSize: 13 }}>{era.labelId}</div>
                  <div style={{ fontSize: 10, fontWeight: 800, opacity: 0.7 }}>{era.labelEn.toUpperCase()}</div>
                  <div style={{ marginTop: 8, display: "flex", gap: 6, justifyContent: "center", flexWrap: "wrap" }}>
                    {era.items.slice(0, 3).map(it => (<span key={it.id} style={{ background: "#111", color: "#fff", padding: "3px 7px", borderRadius: 999, fontSize: 9, fontWeight: 800 }}>{it.year}</span>))}
                  </div>
                  <button onClick={() => setFilter(era.key)} style={{ marginTop: 10, width: "100%", background: "#FFD600", border: "2px solid #111", borderRadius: 999, padding: "6px 0", fontWeight: 900, fontSize: 11 }}>{t("LIHAT 5 ARTEFAK", "VIEW 5 ARTIFACTS")} →</button>
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 22, background: "#fff", border: "4px solid #111", borderRadius: 18, boxShadow: "6px 6px 0 #111", padding: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
              <div style={{ fontWeight: 900, fontSize: 12 }}>{t("GALERI CEPAT", "QUICK GALLERY")} {filtered.length} ITEMS</div>
              <div style={{ fontSize: 11, fontWeight: 700, opacity: 0.7 }}>{t("KLIK UNTUK DETAIL DAN VIDEO", "CLICK FOR DETAIL AND VIDEO")}</div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 12, marginTop: 12 }}>
              {filtered.map(item => (
                <button key={item.id} onClick={() => setSelected(item)} style={{ textAlign: "left", background: "#fff", border: "3px solid #111", borderRadius: 14, overflow: "hidden", boxShadow: "4px 4px 0 #111", padding: 0 }}>
                  <div style={{ height: 110, background: "#eee", position: "relative", overflow: "hidden" }}>
                    <img src={item.image} alt={item.nameId} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    <span style={{ position: "absolute", top: 8, left: 8, background: "#FFD600", border: "2px solid #111", padding: "3px 7px", borderRadius: 999, fontWeight: 900, fontSize: 10 }}>{item.year}</span>
                    <span style={{ position: "absolute", bottom: 8, right: 8, background: "#111", color: "#fff", width: 28, height: 28, borderRadius: 999, display: "grid", placeItems: "center", fontSize: 12 }}>▶</span>
                  </div>
                  <div style={{ padding: "10px 10px 12px" }}>
                    <div style={{ fontWeight: 900, fontSize: 12 }}>{t(item.nameId, item.nameEn)}</div>
                    <div style={{ fontSize: 10, fontWeight: 700, opacity: 0.6, marginTop: 2 }}>{item.material}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
        <div style={{ position: "absolute", left: 12, top: 80, width: 46, height: 46, background: "#2ECC71", border: "3px solid #111", borderRadius: 8, transform: "rotate(12deg)", display: "grid", placeItems: "center", boxShadow: "4px 4px 0 #111" }}>
          <div style={{ width: 22, height: 22, border: "3px solid #111", borderRadius: 999, display: "grid", placeItems: "center", background: "#fff" }}>◎</div>
        </div>
        <div style={{ position: "absolute", right: 18, top: 100, background: "#fff", border: "3px solid #111", borderRadius: 999, padding: "8px 12px", fontWeight: 900, fontSize: 11, transform: "rotate(6deg)", boxShadow: "4px 4px 0 #111", display: "flex", alignItems: "center", gap: 6 }}><span style={{ width: 0, height: 0, borderLeft: "8px solid #111", borderTop: "6px solid transparent", borderBottom: "6px solid transparent" }} /> {t("KOLEKSI", "COLLECTION")}</div>
      </section>

      <div className="marquee" style={{ background: "#2B7FFF", color: "#fff" }}>
        <div className="marquee-track">
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i} className="marquee-item" style={{ color: "#fff" }}><span>{t("Lini Masa", "Timeline")}</span> <span className="marquee-dot" style={{ background: "#fff" }} /> <span>3000 SM sampai 2026</span> <span className="marquee-dot" style={{ background: "#fff" }} /></span>
          ))}
        </div>
      </div>

      <section id="timeline" style={{ background: "#2ECC71", padding: "24px 20px 32px", borderBottom: "4px solid #111", position: "relative" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div style={{ background: "#fff", border: "3px solid #111", borderRadius: 999, padding: "8px 18px", boxShadow: "4px 4px 0 #111", display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ background: "#111", color: "#fff", padding: "4px 8px", borderRadius: 999, fontWeight: 900, fontSize: 10 }}>{t("KRONOLOGI", "CHRONOLOGY")}</span>
              <span style={{ fontFamily: "Bowlby One SC", fontSize: 16 }}>{t("LINI MASA LENGKAP", "FULL TIMELINE")}</span>
              <span style={{ background: "#FFD600", border: "2px solid #111", padding: "4px 8px", borderRadius: 999, fontWeight: 800, fontSize: 10 }}>5000 {t("TAHUN", "YEARS")}</span>
            </div>
          </div>
          <div style={{ position: "relative", marginTop: 24 }}>
            <div style={{ position: "absolute", top: 54, left: 0, right: 0, height: 10, background: "#fff", border: "3px solid #111", borderRadius: 999, display: "flex", alignItems: "center", padding: "0 20px", justifyContent: "space-between" }}>
              <span style={{ width: 16, height: 16, background: "#FFD600", border: "3px solid #111", borderRadius: 999 }} />
              <span style={{ flex: 1, height: 3, background: "#111", margin: "0 8px" }} />
              <span style={{ width: 16, height: 16, background: "#FF8FA3", border: "3px solid #111", borderRadius: 999 }} />
              <span style={{ flex: 1, height: 3, background: "#111", margin: "0 8px" }} />
              <span style={{ width: 16, height: 16, background: "#2B7FFF", border: "3px solid #111", borderRadius: 999 }} />
              <span style={{ flex: 1, height: 3, background: "#111", margin: "0 8px" }} />
              <span style={{ width: 16, height: 16, background: "#111", border: "2px solid #fff", borderRadius: 999 }} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16, position: "relative", zIndex: 1 }}>
              {eras.map((era) => (
                <div key={era.key} style={{ background: "#fff", border: "4px solid #111", borderRadius: 18, boxShadow: "6px 6px 0 #111", overflow: "hidden" }}>
                  <div style={{ background: era.color, borderBottom: "3px solid #111", padding: "10px 12px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ background: "#111", color: "#fff", padding: "4px 8px", borderRadius: 999, fontWeight: 900, fontSize: 10 }}>{era.range}</span>
                    <span style={{ fontWeight: 900, fontSize: 11 }}>{t("ERA", "ERA")} {era.key.toUpperCase()}</span>
                  </div>
                  <div style={{ padding: 12, display: "grid", gap: 10 }}>
                    <div style={{ fontFamily: "Bowlby One SC", fontSize: 14 }}>{era.labelId}</div>
                    <div style={{ fontSize: 10, fontWeight: 800, opacity: 0.6 }}>{era.labelEn.toUpperCase()}</div>
                    {era.items.map(item => (
                      <button key={item.id} onClick={() => setSelected(item)} style={{ display: "flex", gap: 10, background: "#F8F8F8", border: "2px solid #111", borderRadius: 12, padding: 8, textAlign: "left", alignItems: "center" }}>
                        <img src={item.image} alt="" style={{ width: 56, height: 56, borderRadius: 10, objectFit: "cover", border: "2px solid #111", flexShrink: 0 }} />
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontWeight: 900, fontSize: 11 }}>{t(item.nameId, item.nameEn)}</div>
                          <div style={{ fontSize: 10, fontWeight: 700, opacity: 0.6 }}>{item.year} {item.material}</div>
                        </div>
                        <span style={{ width: 28, height: 28, borderRadius: 999, background: "#111", color: "#fff", display: "grid", placeItems: "center", fontSize: 10, flexShrink: 0 }}>▶</span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ marginTop: 18, display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center" }}>
            <span style={{ background: "#fff", border: "2px solid #111", padding: "7px 12px", borderRadius: 999, fontWeight: 800, fontSize: 11 }}>{t("KLIK KARTU UNTUK MEMBUKA VIDEO", "CLICK CARD TO OPEN VIDEO")}</span>
            <span style={{ background: "#FFD600", border: "2px solid #111", padding: "7px 12px", borderRadius: 999, fontWeight: 800, fontSize: 11 }}>{t("20 CERITA LENGKAP TERKURASI", "20 FULL CURATED STORIES")}</span>
            <span style={{ background: "#111", color: "#fff", padding: "7px 12px", borderRadius: 999, fontWeight: 800, fontSize: 11 }}>{t("BAHASA BISA DIGANTI ID EN", "SWITCH ID EN ANYTIME")}</span>
          </div>
        </div>
        <div style={{ position: "absolute", right: 12, bottom: 14, background: "#FFD600", border: "3px solid #111", borderRadius: 999, padding: "8px 12px", fontWeight: 900, fontSize: 12, boxShadow: "4px 4px 0 #111", display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ background: "#111", color: "#fff", borderRadius: 2, width: 22, height: 22, display: "grid", placeItems: "center", transform: "rotate(12deg)" }}><span style={{ width: 10, height: 3, background: "#FFD600" }} /></span> {t("SOROT ERA", "HIGHLIGHT ERA")}
        </div>
        <div style={{ position: "absolute", left: 14, top: 40, background: "#fff", border: "3px solid #111", width: 44, height: 44, borderRadius: 999, display: "grid", placeItems: "center", boxShadow: "4px 4px 0 #111" }}><div style={{ width: 22, height: 22, border: "3px solid #111", borderRadius: 999, position: "relative" }}><div style={{ position: "absolute", width: 4, height: 4, background: "#111", borderRadius: 999, left: 4, top: 5 }} /><div style={{ position: "absolute", width: 4, height: 4, background: "#111", borderRadius: 999, right: 4, top: 5 }} /><div style={{ position: "absolute", width: 10, height: 4, borderBottom: "3px solid #111", borderRadius: "0 0 999px 999px", bottom: 3, left: 4 }} /></div></div>
      </section>

      <div className="marquee" style={{ background: "#FFD600" }}>
        <div className="marquee-track">
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i} className="marquee-item"><span>{t("Evolusi Material", "Material Evolution")}</span> <span className="marquee-dot" /> <span>{t("Kayu Logam Plastik Kode", "Wood Metal Plastic Code")}</span> <span className="marquee-dot" /></span>
          ))}
        </div>
      </div>

      <section id="evolusi" style={{ background: "#FFF4BD", padding: "26px 20px 30px", borderBottom: "4px solid #111" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div style={{ background: "#FF8FA3", border: "3px solid #111", borderRadius: 999, padding: "8px 18px", boxShadow: "4px 4px 0 #111", display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ background: "#111", color: "#fff", padding: "4px 8px", borderRadius: 999, fontWeight: 900, fontSize: 10 }}>{t("MATERIAL", "MATERIAL")}</span>
              <span style={{ fontFamily: "Bowlby One SC", fontSize: 16 }}>{t("EVOLUSI MATERIAL", "MATERIAL EVOLUTION")}</span>
              <span style={{ background: "#fff", border: "2px solid #111", padding: "4px 8px", borderRadius: 999, fontWeight: 800, fontSize: 10 }}>4 {t("FASE", "STAGES")}</span>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16, marginTop: 20 }}>
            {[
              { titleId: "Alam", titleEn: "Nature", mat: "Kayu Tulang Tanah", descId: "Tangan dan alam. Setiap mainan unik, dibuat satu per satu dengan ritual.", descEn: "Hands and nature. Each toy unique, made one by one with ritual.", shape: "circle", col: "#FFD600" },
              { titleId: "Logam", titleEn: "Metal", mat: "Baja Timah Seng", descId: "Mesin dan presisi. Era Meccano dan Slinky ketika mainan mengajarkan teknik.", descEn: "Machine and precision. Era of Meccano and Slinky when toys taught engineering.", shape: "square", col: "#2B7FFF" },
              { titleId: "Plastik", titleEn: "Plastic", mat: "ABS Vinil Diecast", descId: "Warna tanpa batas dan produksi massal. Lego Barbie Hot Wheels lahir.", descEn: "Limitless color and mass production. Lego Barbie Hot Wheels were born.", shape: "triangle", col: "#FF8FA3" },
              { titleId: "Kode", titleEn: "Code", mat: "Sensor Cloud AI", descId: "Mainan menjadi platform. Anak bukan hanya bermain tapi menciptakan dunia.", descEn: "Toy became platform. Kids not only play but create worlds.", shape: "diamond", col: "#2ECC71" },
            ].map(s => (
              <div key={s.titleId} style={{ background: "#fff", border: "4px solid #111", borderRadius: 18, boxShadow: "6px 6px 0 #111", overflow: "hidden", textAlign: "center" }}>
                <div style={{ height: 84, background: s.col, borderBottom: "3px solid #111", display: "grid", placeItems: "center" }}>
                  {s.shape === "circle" && <div style={{ width: 36, height: 36, background: "#111", borderRadius: 999, border: "3px solid #fff" }} />}
                  {s.shape === "square" && <div style={{ width: 32, height: 32, background: "#fff", border: "4px solid #111", borderRadius: 4 }} />}
                  {s.shape === "triangle" && <div style={{ width: 0, height: 0, borderLeft: "18px solid transparent", borderRight: "18px solid transparent", borderBottom: "32px solid #111" }} />}
                  {s.shape === "diamond" && <div style={{ width: 28, height: 28, background: "#111", transform: "rotate(45deg)", border: "3px solid #fff" }} />}
                </div>
                <div style={{ padding: "12px 14px" }}>
                  <div style={{ fontFamily: "Bowlby One SC", fontSize: 14 }}>{t(s.titleId, s.titleEn)}</div>
                  <div style={{ background: "#111", color: "#fff", display: "inline-block", padding: "3px 8px", borderRadius: 999, fontSize: 9, fontWeight: 800, marginTop: 4 }}>{s.mat}</div>
                  <div style={{ fontSize: 12, fontWeight: 600, lineHeight: 1.5, marginTop: 8 }}>{t(s.descId, s.descEn)}</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 20, background: "#111", borderRadius: 18, padding: 16, display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 16, alignItems: "center", border: "4px solid #111", boxShadow: "6px 6px 0 #111" }}>
            <div>
              <div style={{ color: "#FFD600", fontFamily: "Bowlby One SC", fontSize: 18 }}>{t("DARI BENDA KE DUNIA", "FROM OBJECT TO WORLD")}</div>
              <p style={{ color: "#fff", fontSize: 13, lineHeight: 1.6, marginTop: 8, fontWeight: 600 }}>{t("Perjalanan material adalah perjalanan imajinasi. Dulu mainan meniru dunia. Kini mainan menciptakan dunia baru yang bisa dimasuki bersama.", "Material journey is imagination journey. Once toys imitated the world. Now toys create new worlds to enter together.")}</p>
              <div style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" }}>
                <span style={{ background: "#FFD600", color: "#111", padding: "6px 12px", borderRadius: 999, fontWeight: 900, fontSize: 11, border: "2px solid #fff" }}>{t("LIHAT SEMUA 20 DI ATAS", "SEE ALL 20 ABOVE")}</span>
                <span style={{ background: "#fff", padding: "6px 12px", borderRadius: 999, fontWeight: 900, fontSize: 11 }}>{t("KLIK UNTUK VIDEO", "CLICK FOR VIDEO")}</span>
              </div>
            </div>
            <div style={{ background: "#fff", borderRadius: 14, padding: 10, border: "3px solid #fff" }}>
              <div style={{ background: "#2B7FFF", border: "3px solid #111", borderRadius: 12, height: 140, display: "grid", placeItems: "center", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", inset: 0, opacity: 0.15, backgroundImage: "linear-gradient(#fff 2px, transparent 2px), linear-gradient(90deg, #fff 2px, transparent 2px)", backgroundSize: "20px 20px" }} />
                <div style={{ background: "#FFD600", border: "3px solid #111", borderRadius: 999, width: 64, height: 64, display: "grid", placeItems: "center", fontSize: 28, boxShadow: "4px 4px 0 #111", zIndex: 1 }}>▶</div>
                <div style={{ position: "absolute", bottom: 8, left: 8, right: 8, background: "#111", color: "#fff", padding: "6px 10px", borderRadius: 999, fontWeight: 800, fontSize: 10, textAlign: "center", zIndex: 1 }}>{t("VIDEO KOMPILASI 5000 TAHUN", "5000 YEARS COMPILATION")}</div>
              </div>
              <div style={{ display: "flex", gap: 6, marginTop: 8, justifyContent: "center" }}>
                <span style={{ width: 10, height: 10, borderRadius: 999, background: "#FFD600", border: "2px solid #111" }} />
                <span style={{ width: 10, height: 10, borderRadius: 999, background: "#FF8FA3", border: "2px solid #111" }} />
                <span style={{ width: 10, height: 10, borderRadius: 999, background: "#2ECC71", border: "2px solid #111" }} />
                <span style={{ width: 10, height: 10, borderRadius: 999, background: "#2B7FFF", border: "2px solid #111" }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer style={{ background: "#111", color: "#fff", padding: "18px 20px", borderTop: "4px solid #111" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ background: "#FFD600", color: "#111", border: "2px solid #fff", padding: "6px 10px", fontFamily: "Bowlby One SC", fontSize: 12 }}>TOYLINE<br />ARCHIVE</div>
            <div style={{ fontSize: 11, lineHeight: 1.5, opacity: 0.8 }}><div style={{ fontWeight: 800 }}>© 2026 Toyline Archive</div><div>{t("Museum digital kuratorial. Dibuat dengan riset manual.", "Curatorial digital museum. Made with manual research.")}</div></div>
          </div>
          <div style={{ display: "flex", gap: 8, fontSize: 11, fontWeight: 800, flexWrap: "wrap" }}>
            <span style={{ background: "#fff", color: "#111", padding: "7px 12px", borderRadius: 999 }}>toyline@archive.id</span>
            <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} style={{ background: "#FFD600", color: "#111", padding: "7px 12px", borderRadius: 999, fontWeight: 900, border: "2px solid #111" }}>{t("KEMBALI KE ATAS", "BACK TO TOP")}</button>
          </div>
        </div>
      </footer>

      {selected && (
        <div onClick={() => setSelected(null)} className="backdrop" style={{ position: "fixed", inset: 0, zIndex: 50, display: "grid", placeItems: "center", padding: 16 }}>
          <div onClick={e => e.stopPropagation()} style={{ width: "100%", maxWidth: 760, background: "#fff", border: "4px solid #111", borderRadius: 20, boxShadow: "10px 10px 0 #111", overflow: "hidden", maxHeight: "90vh", overflowY: "auto" }}>
            <div style={{ height: 300, position: "relative", background: "#eee" }}>
              <img src={selected.image} alt={selected.nameId} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              <button onClick={() => setSelected(null)} style={{ position: "absolute", top: 12, right: 12, background: "#111", color: "#fff", border: "3px solid #fff", width: 36, height: 36, borderRadius: 999, display: "grid", placeItems: "center", fontWeight: 900 }}>✕</button>
              <div style={{ position: "absolute", bottom: 12, left: 12, display: "flex", gap: 8 }}>
                <span style={{ background: "#FFD600", border: "3px solid #111", padding: "6px 10px", borderRadius: 999, fontWeight: 900, fontSize: 12 }}>{selected.year}</span>
                <span style={{ background: "#fff", border: "3px solid #111", padding: "6px 10px", borderRadius: 999, fontWeight: 800, fontSize: 11 }}>{selected.material}</span>
              </div>
            </div>
            <div style={{ padding: "16px 18px" }}>
              <div style={{ fontFamily: "Bowlby One SC", fontSize: 22 }}>{t(selected.nameId, selected.nameEn)}</div>
              <div style={{ fontSize: 11, fontWeight: 800, opacity: 0.6, marginTop: 2 }}>{selected.nameEn} {selected.year}</div>
              <p style={{ marginTop: 10, fontSize: 14, lineHeight: 1.6, fontWeight: 600 }}>{t(selected.descId, selected.descEn)}</p>
              <div style={{ marginTop: 16, background: "#111", borderRadius: 14, padding: 10, border: "3px solid #111" }}>
                <div style={{ color: "#FFD600", fontWeight: 900, fontSize: 11, marginBottom: 8 }}>▶ {t("VIDEO CERITA", "STORY VIDEO")}</div>
                <div style={{ position: "relative", paddingBottom: "56.25%", height: 0, overflow: "hidden", borderRadius: 12, border: "3px solid #fff", background: "#000" }}>
                  <iframe src={`https://www.youtube.com/embed/${selected.videoId}?rel=0`} title={selected.nameId} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: "none" }} />
                </div>
                <div style={{ marginTop: 8, display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <span style={{ background: "#FFD600", color: "#111", padding: "6px 10px", borderRadius: 999, fontWeight: 800, fontSize: 11 }}>{t("SUMBER YOUTUBE", "YOUTUBE SOURCE")}</span>
                  <span style={{ background: "#fff", padding: "6px 10px", borderRadius: 999, fontWeight: 800, fontSize: 11 }}>{t("PUTAR UNTUK DETAIL", "PLAY FOR DETAIL")}</span>
                </div>
              </div>
              <button onClick={() => setSelected(null)} style={{ marginTop: 14, width: "100%", background: "#FFD600", border: "3px solid #111", padding: "12px 0", borderRadius: 999, fontWeight: 900, fontSize: 13, boxShadow: "4px 4px 0 #111" }}>{t("TUTUP", "CLOSE")}</button>
            </div>
          </div>
        </div>
      )}

      <style>{`@media (max-width: 860px) {.navhide { display: none !important; } div[style*="grid-template-columns: 1.05fr 0.95fr"] { grid-template-columns: 1fr !important; } div[style*="grid-template-columns: 80px 1fr 80px"] { grid-template-columns: 1fr !important; } div[style*="grid-template-columns: 80px 1fr 80px"] > div:first-child, div[style*="grid-template-columns: 80px 1fr 80px"] > div:last-child { display: none !important; } div[style*="grid-template-columns: 1.1fr 0.9fr"] { grid-template-columns: 1fr !important; } }`}</style>
    </main>
  );
}
