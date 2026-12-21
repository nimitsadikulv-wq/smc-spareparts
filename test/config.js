// ค่าเชื่อมต่อ Firebase (ไม่ใช่ความลับ ความปลอดภัยมาจากการล็อกอินและ firestore.rules)
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyCHprpGnTKR0RUlmgNu9HVNMyX9qT29534",
  authDomain: "smc-spareparts.firebaseapp.com",
  projectId: "smc-spareparts",
  storageBucket: "smc-spareparts.firebasestorage.app",
  messagingSenderId: "964765379720",
  appId: "1:964765379720:web:5bace903e3ddabd8c0833d"
};
// แอดมินกำหนดใน firestore.rules เท่านั้น (ไม่ใส่อีเมลในหน้าเว็บ)
window.ADMIN_EMAILS = [];
window.LOGIN_DOMAIN = "smc-spareparts.app";

// หน้าทดสอบ: เก็บข้อมูลแยกไว้ใต้ test/root (ไม่ปนกับข้อมูลจริง)
window.DB_PREFIX = "test/root/";
