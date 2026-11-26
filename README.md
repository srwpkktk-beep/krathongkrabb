# กระทงคร้าบ

โครงสร้างโปรเจกต์ (แยกจากไฟล์ HTML ไฟล์เดียว)

- `index.html` – โครงหน้าเว็บ (HTML)
- `css/style.css` – สไตล์ทั้งหมด
- `js/01..13-*.js` – สคริปต์ โหลดตามลำดับเลขในไฟล์ (ห้ามสลับลำดับ)
- `kart.html` – เกมแข่งกระทง (โหลดเข้า iframe ผ่าน fetch)
- `assets/home-music.mp3`, `assets/home.mp4` – เพลงและวิดีโอหน้าแรก

## การเปิดใช้งาน
ต้องเปิดผ่านเว็บเซิร์ฟเวอร์ (ดับเบิลคลิก index.html ตรง ๆ จะเปิดเกมแข่งกระทงไม่ได้)
- GitHub Pages: Settings → Pages → เลือก branch
- เครื่องตัวเอง: `python3 -m http.server` แล้วเปิด http://localhost:8000
