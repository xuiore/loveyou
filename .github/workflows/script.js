// ปุ่มกดแล้วขึ้น alert
function showMessage() {
  alert("ยินดีต้อนรับสู่เว็บไซต์ของคุณ 🚗🔥");
}

// scroll แล้ว navbar เปลี่ยนสี
window.addEventListener("scroll", function () {
  const nav = document.querySelector("nav");
  if (window.scrollY > 50) {
    nav.style.background = "#000";
  } else {
    nav.style.background = "#111";
  }
});

// เอฟเฟกต์ fade-in ตอนโหลด
window.onload = () => {
  document.body.style.opacity = 0;
  setTimeout(() => {
    document.body.style.transition = "1s";
    document.body.style.opacity = 1;
  }, 100);
};