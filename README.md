# ฟอร์มข้อมูลเครื่องจักรและอะไหล่ SMC

หน้าเว็บสำหรับกรอกข้อมูลเครื่องจักรและอะไหล่ ใช้ Firebase (Firestore + Authentication)

- `index.html`, `config.js`, `vendor/` = หน้าเว็บ (เปิดผ่าน GitHub Pages)
- `admin/firestore.rules` = แม่แบบกฎความปลอดภัย (ใส่อีเมลแอดมินแทน ADMIN_EMAIL_HERE ใน Firebase console)

ข้อมูลเครื่องจักรและอะไหล่ไม่ได้อยู่ใน repository นี้ แต่อยู่ใน Firestore และอ่านได้เฉพาะผู้ที่ล็อกอิน
